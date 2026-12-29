// Cloud saving (docs/tasks/2026-12-28-cloud-save.md): the local sync record, uploads, and which save to use.
// Loaded only by builds with VITE_CLOUD_SAVE=1. src/main.ts owns the world, the save queue and the status pages.
import type {
  CloudFailureCode, CloudHistoryItem, CloudIndicatorEvent, CloudResult, CloudSaveSide, CloudSaveState, CloudSaveView,
} from './cloud-save-types.ts';
import {
  CloudError, createCloudRequest, encodeFrame, online, packWorld, randomId, readSummary, summarize, unpackWorld,
  type CloudMeta, type CloudSummary,
} from './cloud-transport.ts';
import { normalizeSyncCode } from './sync-code.ts';
import {
  filterCloudReplaced, readCloudRecord, saveBuild, updateCloudRecord, type CloudCommit,
} from './world-save.ts';

// Stored under the `cloud` key. `ops` counts the player's actions; `ops > baseOps` means this device has
// actions the cloud save lacks.
type CloudRecord = {
  device: string;
  ops: number;
  lastOpAt?: number;
  // The browser tab that saved last. Another tab must not write this record any more.
  session?: string;
  // The world revision this record was written with. A different one means a build without cloud saving played on.
  revision?: number;
  code?: string;
  baseVersion?: number;
  baseOps?: number;
  // The upload the cloud save held at `baseVersion`: its content, whoever has claimed it since.
  baseUpload?: string;
  lastSyncedAt?: number;
  failure?: { code: CloudFailureCode; since: number };
  // Uploads sent since the last answer from the cloud. Any of them may have arrived.
  pending?: { uploadId: string; ops: number; at?: number }[];
  // Set to `ops` when the player replaced the save; the next upload keeps the cloud save in history.
  keep?: number;
  // Each device's last upload contained in this save.
  seen?: Record<string, string>;
  // The cloud save used before cloud saving was switched off on this device.
  previous?: Link;
};
type Link = Pick<CloudRecord, 'code' | 'baseVersion' | 'baseOps' | 'baseUpload' | 'lastSyncedAt' | 'pending' | 'seen'>;
type Change = (record: CloudRecord) => CloudRecord;

export type CloudOperation = {
  kind?: 'action' | 'sale' | 'replace';
  // Rewards, building and upgrades: uploaded after a short quiet time, whatever the gap to the last upload.
  // Without a `kind` the player did nothing: the save is uploaded, but never counts as newer than the cloud's.
  soon?: boolean;
  // Moves this device onto another base: adopted, kept or restored saves.
  change?: Change;
  // The next upload overwrites the cloud whatever its version is by then.
  force?: boolean;
  // A local save to store until it reaches the cloud history.
  replaced?: unknown;
};

type LocalArrival = { use: 'local' };
// `prepare` returns the operation to commit together with `world`.
type CloudArrival = { use: 'cloud'; world: any; prepare(local: any): Promise<CloudOperation> };
type ChoiceArrival = { use: 'choice'; world: any; prepare(local: any): Promise<CloudOperation>;
  localOperation: CloudOperation; localAt?: number; cloud: CloudSaveSide };
export type LoadedArrival = CloudArrival | ChoiceArrival;
export type Arrival = LocalArrival | LoadedArrival;

export type CloudHost = {
  environment: string;
  api?: string;
  // The save queue: no save transaction is in flight while the work runs.
  enqueue<T>(work: () => T | Promise<T>): Promise<T>;
  // The last committed world while the player is in the game, otherwise undefined.
  world(): any;
  visible(): boolean;
  // Another tab of this browser saved: this tab must stop.
  stale(): void;
  // Another device continued: stop saving and show the status page while `valid` still holds.
  takenOver(valid: () => boolean): void;
  // Leaves the current world for the one from the cloud, or for the page to choose.
  enter(arrival: () => LoadedArrival): Promise<boolean>;
  restore(world: any, prepare: (local: any) => Promise<CloudOperation>): Promise<boolean>;
  updateGame(): void;
};

type Snapshot = { uploadId: string; ops: number; at?: number; force: boolean; seen: Record<string, string>;
  frame: Uint8Array<ArrayBuffer> };
type Claimed = { before: CloudMeta; meta: CloudMeta };

const idleMs = 3_000;
// The longest wait for that quiet time while operations keep coming.
const quietLimitMs = 10_000;
const uploadGapMs = 30_000;
const heartbeatMs = 5 * 60_000;
const silentRetryMs = 2_000;
const retryDelaysMs = [30_000, 60_000, 120_000, 300_000];
const arrivalLimitMs = 3_000;
const awayCheckMs = 60_000;
const keepaliveBytes = 64 * 1024;
const pendingLimit = 8;
const uploadRounds = 4;
// These wait for the player instead of retrying on their own.
const permanentFailures = new Set<CloudFailureCode>(['APP-OUTDATED', 'SAVE-NOT-FOUND', 'SAVE-BROKEN', 'SAVE-TOO-LARGE']);

const late = Symbol('late');
const delay = (ms: number) => new Promise<void>((resolve) => { setTimeout(resolve, ms); });
const within = <T>(promise: Promise<T>, deadline: number): Promise<T | typeof late> =>
  Promise.race([promise, delay(Math.max(0, deadline - performance.now())).then((): typeof late => late)]);

// Resolves in a task after the next drawn frame. Hiding the page ends the wait: the upload must start before
// the page may be frozen. The time limit covers a visible page whose frames are held back by the browser.
const afterFrame = () => new Promise<void>((resolve) => {
  const done = () => {
    clearTimeout(limit);
    document.removeEventListener('visibilitychange', done);
    resolve();
  };
  const limit = setTimeout(done, 100);
  document.addEventListener('visibilitychange', done);
  requestAnimationFrame(() => setTimeout(done));
});

const isRecord = (value): value is CloudRecord => Boolean(value) && typeof value === 'object' &&
  typeof value.device === 'string' && Number.isSafeInteger(value.ops);

export function createCloudSave(host: CloudHost) {
  const request = createCloudRequest(host.api);
  const env = host.environment;
  const session = randomId();
  let db;
  let record: CloudRecord | undefined;
  let initial: CloudRecord | undefined;
  // Changes not stored yet: before this tab's first save, or after a failed write. The next save applies them.
  let queued: Change[] = [];
  let owned = false;
  let stopped = false;
  // Raised whenever this device moves to another save or code; answers to older requests are then ignored.
  let turn = 0;

  // An upload without a definite answer. A retry sends the same bytes under the same ID.
  let snapshot: Snapshot | undefined;
  let running: Promise<CloudResult> | undefined;
  // The request of `running`, settled either way.
  let sending: Promise<unknown> | undefined;
  let busy = false;
  let exclusive = false;
  let arriving = false;
  // No uploads until a world is entered: at startup, after a takeover and while another save is loaded.
  let suspended = true;
  // No world was available, or only an unregistered one; the next save or entry clears it.
  let idle = false;
  let blocked = false;
  // The cloud is known to have moved on, so the next return checks it even after a short absence.
  let recheck = false;
  // The cloud answered during this arrival.
  let confirmed = false;
  // This device has opened the save but no claim was answered yet, so the cloud may still name an earlier device.
  let unclaimed = true;
  // The claim started together with reading the local save.
  let early: ReturnType<typeof startClaim> | undefined;
  let forceOps: number | undefined;

  // performance.now() times of the upload schedule.
  let timer: ReturnType<typeof setTimeout> | undefined;
  let urgentAt: number | undefined;
  let firstActionAt: number | undefined;
  let lastActionAt = 0;
  // The due time of a `soon` upload, and when the first operation waiting for it was made.
  let soonAt: number | undefined;
  let soonSince: number | undefined;
  let lastStartAt = -Infinity;
  let enteredAt = 0;
  let retryAt: number | undefined;
  let retryWallAt: number | undefined;
  let retryStep = 0;
  // The indicator already shows the coming upload.
  let announced = false;

  let outbox = true;
  let flushing = false;
  let flushAfter = 0;

  const listeners = new Set<() => void>();
  const indicatorListeners = new Set<(event: CloudIndicatorEvent) => void>();
  let state: CloudSaveState = { linked: false, busy: false };

  function changed() {
    const failure = record?.failure;
    state = {
      linked: Boolean(record?.code), code: record?.code ?? record?.previous?.code, busy, lastSyncedAt: record?.lastSyncedAt,
      failure: failure && { ...failure, retryAt: retryAt === undefined ? undefined : retryWallAt },
    };
    for (const listener of [...listeners]) listener();
  }
  function emit(event: CloudIndicatorEvent) {
    for (const listener of [...indicatorListeners]) listener(event);
  }

  const dirty = () => Boolean(record?.code) && record.ops > (record.baseOps ?? -1);
  const unsent = () => dirty() || soonAt !== undefined;

  // ---- The sync record ----

  const merge = (stored) => queued.reduce((value, change) => change(value), isRecord(stored) ? stored : initial);
  const forget = (applied: Change[]) => { queued = queued.filter((change) => !applied.includes(change)); };

  async function patch(change: Change) {
    if (owned) {
      let mine = true;
      let applied: Change[] = [];
      try {
        const next = await updateCloudRecord(db, (stored) => {
          mine = stored?.session === session;
          if (!mine) return undefined;
          applied = queued;
          return change(merge(stored));
        });
        if (!mine) {
          stop();
          host.stale();
          return;
        }
        forget(applied);
        record = next;
        changed();
        return;
      } catch { /* Stays in memory; the next save stores it. */ }
    }
    queued = [...queued, change];
    record = change(record);
    changed();
  }

  // Forgets everything that belonged to the save or code used so far.
  function moveOn() {
    turn += 1;
    snapshot = undefined;
    forceOps = undefined;
    clearSchedule();
    withdraw();
    retryAt = undefined;
    retryStep = 0;
    blocked = false;
    recheck = false;
    unclaimed = false;
    outbox = true;
  }

  // Runs a save transaction and commits the sync record inside it.
  async function commit<T>(write: (cloud: CloudCommit) => Promise<T>, operation: CloudOperation = {}): Promise<T> {
    const { kind, soon, change, force, replaced } = operation;
    let next: CloudRecord;
    let applied: Change[] = [];
    const result = await write({
      update(stored, revision) {
        applied = queued;
        next = merge(stored);
        if (kind) {
          const ops = next.ops + 1;
          next = { ...next, ops, lastOpAt: Date.now(), ...(kind === 'replace' && (next.code || next.previous) && { keep: ops }) };
        }
        if (change) next = change(next);
        next = { ...next, session, revision };
        return next;
      },
      replaced,
    });
    forget(applied);
    owned = true;
    record = next;
    idle = false;
    if (change) moveOn();
    if (replaced) outbox = true;
    const now = performance.now();
    if (kind) {
      lastActionAt = now;
      firstActionAt ??= now;
    }
    if (soon && record.code) {
      soonSince ??= now;
      soonAt = Math.min(now + idleMs, soonSince + quietLimitMs);
    }
    if (force) forceOps = record.ops;
    if (force || kind === 'sale' || kind === 'replace') urgentAt = now;
    if (kind || change) changed();
    pump();
    return result;
  }

  // Reads the sync record and starts the claim, which then runs while the local save is read.
  async function begin(database) {
    db = database;
    const stored = await readCloudRecord(db);
    if (isRecord(stored.record)) {
      initial = stored.record;
      if (stored.revision !== initial.revision) {
        // The world changed without this record: count that as the player's action, never as an untouched save.
        queued = [...queued, stored.exists ? (value) => ({ ...value, ops: value.ops + 1, lastOpAt: Date.now() })
          : (value) => ({ ...value, ops: 0, baseVersion: undefined, baseOps: undefined, baseUpload: undefined, pending: undefined,
            previous: value.previous && { code: value.previous.code } })];
      }
    } else {
      // A save from before cloud saving counts as played; only a new estate starts at 0.
      initial ??= { device: randomId(), ops: stored.exists ? 1 : 0,
        lastOpAt: Number.isSafeInteger(stored.wallAnchorMs) && stored.wallAnchorMs >= 0 ? stored.wallAnchorMs : Date.now() };
    }
    record = merge(initial);
    blocked = record.failure ? permanentFailures.has(record.failure.code) : false;
    early = record.code && online() ? startClaim(record.code) : undefined;
    changed();
  }

  // ---- Which save to use ----

  function startClaim(code: string) {
    const task = { startedAt: performance.now(), late: false, promise: undefined as Promise<Claimed> };
    const started = turn;
    task.promise = request('save/claim', encodeFrame({ env, device: record.device, build: saveBuild }), { code })
      .then(({ before, meta }) => {
        if (!before || !meta) throw new CloudError('SRV-BUSY', { transient: true });
        if (started === turn) unclaimed = false;
        return { before, meta };
      });
    // An answer after the wait ended: the game already runs on the local save and must not be replaced under the player.
    task.promise.then((claimed) => {
      if (!task.late || started !== turn || stopped || claimed.meta.version <= (record.baseVersion ?? 0)) return;
      if (compare(claimed.before) !== 'local') { takenOver(); return; }
      void rebase(claimed).then(() => {
        if (record.failure && !blocked) scheduleRetry(0);
        pump();
      });
    }, (error) => { if (task.late && started === turn && !stopped) void noteRefusal(error); });
    return task;
  }

  // The action count of the last common save. An unanswered upload that turns up in the cloud is part of it.
  function commonOps(cloud: CloudMeta, local: CloudRecord) {
    const arrived = local.pending?.find(({ ops, at }) => ops === cloud.ops && at === cloud.summary?.at);
    return arrived ? arrived.ops : local.baseOps;
  }

  function compare(cloud: CloudMeta, local = record): 'local' | 'cloud' | 'choice' {
    if (cloud.version === local.baseVersion) return 'local';
    // Claims move the version and the device but not the content: a device that only opened the save changed nothing.
    if (cloud.upload === local.baseUpload || local.pending?.some(({ uploadId }) => uploadId === cloud.upload)) return 'local';
    const base = commonOps(cloud, local);
    const localNew = local.ops > (base ?? 0);
    // The other device only let time pass, while the player acted here.
    if (cloud.ops === base && localNew) return 'local';
    return localNew ? 'choice' : 'cloud';
  }

  // Another device may have continued from an upload whose answer never came: only later local actions are new.
  function settleVerdict(verdict: 'cloud' | 'choice', seen: Record<string, string>, local = record) {
    const arrived = local.pending?.find(({ uploadId }) => uploadId === seen[local.device]);
    return verdict === 'choice' && arrived && local.ops <= arrived.ops ? 'cloud' : verdict;
  }

  // Keeps the local save and continues from the claimed version.
  async function rebase({ before, meta }: Claimed) {
    if (!running) snapshot = undefined;
    recheck = false;
    blocked = false;
    confirmed = true;
    await patch((value) => meta.version <= (value.baseVersion ?? 0) ? value
      : { ...value, baseVersion: meta.version, baseOps: before.ops, baseUpload: before.upload, pending: undefined });
  }

  async function download(code: string) {
    const { meta, data } = await request('save/data', encodeFrame({ env }), { code, binary: true });
    if (!meta) throw new CloudError('SRV-BUSY', { transient: true });
    const { world, seen } = await unpackWorld(data, env);
    world.wallAnchorMs = Math.min(world.wallAnchorMs, meta.serverNow);
    return { meta: meta as CloudMeta, world, seen };
  }

  function arrivalFrom(use: 'cloud' | 'choice', code: string, { before, meta }: Claimed,
    saved: Awaited<ReturnType<typeof download>>): LoadedArrival {
    const { ops, summary } = saved.meta;
    // Later versions belong to a device that continued since, so the claimed version stays the base.
    const operation: CloudOperation = { change: (value) => ({
      ...value, code, ops, baseOps: ops, baseVersion: meta.version, baseUpload: saved.meta.upload, lastOpAt: summary?.at,
      lastSyncedAt: Date.now(),
      seen: saved.seen, failure: undefined, pending: undefined, keep: undefined, previous: undefined,
    }) };
    if (use === 'cloud') return { use, world: saved.world, prepare: async () => operation };
    const cloudOps = Math.max(before.ops, ops);
    return {
      use, world: saved.world, localAt: record.lastOpAt, cloud: readSummary(summary),
      prepare: async (local) => ({ ...operation, replaced: await retire(local, code) }),
      localOperation: { force: true, change: (value) => {
        const next = Math.max(value.ops, cloudOps) + 1;
        return { ...value, code, ops: next, keep: next, baseVersion: meta.version, baseOps: cloudOps, baseUpload: saved.meta.upload,
          pending: undefined, previous: undefined, failure: value.code === code ? value.failure : undefined };
      } },
    };
  }

  // Decides which save to continue. Call in the save queue. It never throws: without an answer the local save goes on.
  async function arrive({ check = 'claim', limitMs = arrivalLimitMs, onDownload }: {
    check?: 'claim' | 'meta', limitMs?: number, onDownload?: () => void } = {}): Promise<Arrival> {
    const local: Arrival = { use: 'local' };
    const waiting = early;
    early = undefined;
    confirmed = false;
    if (!waiting) unclaimed = true;
    if (stopped || !record?.code || !online()) {
      if (waiting) waiting.late = true;
      return local;
    }
    const { code } = record;
    const deadline = (waiting?.startedAt ?? performance.now()) + limitMs;
    arriving = true;
    withdraw();
    try {
      // Not `running`: that may be waiting for the save queue, which this call occupies.
      if (sending && await within(sending, deadline) === late) return local;
      if (check === 'meta') {
        const answer = await within(request('save/meta', encodeFrame({ env }), { code }), deadline);
        if (answer === late || !answer.meta) return local;
        if (answer.meta.version === record.baseVersion) {
          recheck = false;
          confirmed = true;
          unclaimed = false;
          return local;
        }
      }
      const task = waiting ?? startClaim(code);
      const claimed = await within(task.promise, deadline);
      if (claimed === late) {
        task.late = true;
        return local;
      }
      const verdict = compare(claimed.before);
      if (verdict === 'local') {
        await rebase(claimed);
        return local;
      }
      recheck = true;
      suspended = true;
      onDownload?.();
      const saved = await download(code);
      return arrivalFrom(settleVerdict(verdict, saved.seen), code, claimed, saved);
    } catch (error) {
      await noteRefusal(error);
      return local;
    } finally {
      arriving = false;
      pump();
    }
  }

  // Outside uploads only refusals that need the player are shown; an unreachable cloud shows at the next upload.
  async function noteRefusal(error) {
    if (error instanceof CloudError && permanentFailures.has(error.failure)) await fail(error.failure);
  }

  // The status page appears only over a running game. A hidden page checks the cloud when it returns.
  function takenOver() {
    recheck = true;
    suspended = true;
    withdraw();
    const started = turn;
    if (host.visible()) host.takenOver(() => started === turn && recheck && !stopped && host.visible());
  }

  // ---- Replaced local saves ----

  const replacedEntry = async (world, code: string) => ({
    id: randomId(), code, summary: summarize(world, record.lastOpAt), data: await packWorld(world, env, record.seen ?? {}),
  });

  // Sends a losing save to the cloud history. Returns the entry to store locally when that fails.
  async function retire(world, code: string) {
    const entry = await replacedEntry(world, code);
    try {
      await request('history/add', encodeFrame({ env, summary: entry.summary }, entry.data), { code });
      return undefined;
    } catch { return entry; }
  }

  async function flushReplaced() {
    if (!outbox || flushing || performance.now() < flushAfter) return;
    const { code } = record;
    flushing = true;
    outbox = false;
    try {
      for (const entry of await filterCloudReplaced(db)) {
        if (entry.code !== code) continue;
        await request('history/add', encodeFrame({ env, summary: entry.summary }, entry.data), { code });
        await filterCloudReplaced(db, ({ id }) => id !== entry.id);
      }
    } catch {
      outbox = true;
      flushAfter = performance.now() + heartbeatMs;
    } finally { flushing = false; }
  }

  // For an import or a cleared save. The replaced save is stored with it and follows the next upload.
  async function replacing(world): Promise<CloudOperation> {
    return { kind: 'replace', replaced: dirty() ? await replacedEntry(world, record.code) : undefined };
  }

  // ---- Uploads ----

  function dueAt() {
    if (stopped || !record?.code || running || exclusive || arriving || suspended || idle || blocked) return Infinity;
    const { failure } = record;
    // Offline is reported once; the `online` event continues.
    if (failure?.code === 'NET-OFFLINE' && !online()) return Infinity;
    if (!unsent() && !host.visible()) return Infinity;
    if (unsent() && urgentAt !== undefined) return urgentAt;
    // Rewards do not cut the retry wait short: with the quota used up, each one would fail again.
    if (failure) return retryAt ?? performance.now();
    if (!unsent()) return Math.max(lastStartAt, enteredAt) + heartbeatMs;
    const regular = !dirty() ? Infinity : Math.max(lastStartAt + uploadGapMs,
      Math.min(lastActionAt + idleMs, (firstActionAt ?? lastActionAt) + quietLimitMs));
    return Math.min(regular, soonAt ?? Infinity);
  }

  function clearSchedule() {
    urgentAt = undefined;
    firstActionAt = undefined;
    soonAt = undefined;
    soonSince = undefined;
  }

  function pump() {
    clearTimeout(timer);
    // The end of the running upload pumps again.
    if (running) return;
    const due = dueAt();
    const now = performance.now();
    if (due <= now) {
      void upload();
      return;
    }
    // The indicator already turns during the last quiet seconds, so the player knows that a save is coming.
    const announceAt = announceable() ? due - idleMs : Infinity;
    if (announceAt > now) withdraw();
    else if (!announced) {
      announced = true;
      emit('saving');
    }
    const next = announceAt > now ? Math.min(due, announceAt) : due;
    if (next !== Infinity) timer = setTimeout(pump, next - now);
  }

  // Retries, uploads without new progress and estates still waiting for their registration are not announced.
  const announceable = () => unsent() && !record.failure && online() && host.visible() &&
    host.world()?.manorProfile?.completed === true;

  function withdraw() {
    if (!announced || running) return;
    announced = false;
    emit('ended');
  }

  function scheduleRetry(ms: number) {
    retryAt = performance.now() + ms;
    retryWallAt = Date.now() + ms;
  }

  async function fail(code: CloudFailureCode) {
    blocked = permanentFailures.has(code);
    retryAt = undefined;
    if (!blocked && code !== 'NET-OFFLINE') {
      scheduleRetry(retryDelaysMs[Math.min(retryStep, retryDelaysMs.length - 1)]);
      retryStep += 1;
    }
    await patch((value) => ({ ...value, failure: { code, since: value.failure?.since ?? Date.now() } }));
  }

  async function takeSnapshot(): Promise<Snapshot | undefined> {
    // In the save queue the world and the action count always belong to the same save.
    const taken = await host.enqueue(() => {
      const world = host.world();
      // A new estate waits for its registration: until then the player may still take the cloud save back.
      if (!world || !record.code || world.manorProfile?.completed !== true) return undefined;
      clearSchedule();
      return { world, ops: record.ops, at: record.lastOpAt, keep: record.keep !== undefined, force: forceOps !== undefined };
    });
    if (!taken) {
      idle = true;
      return undefined;
    }
    const { world, ops, at, keep, force } = taken;
    const uploadId = randomId();
    const seen = { ...record.seen, [record.device]: uploadId };
    // The save this upload follows was stored and is drawn in the current task; packing takes a task of its own.
    if (host.visible()) await afterFrame();
    const data = await packWorld(world, env, seen);
    const frame = encodeFrame({
      env, device: record.device, base: record.baseVersion, ops, uploadId, build: saveBuild, summary: summarize(world, at),
      ...(force && { force }), ...(keep && { keep }),
    }, data);
    return { uploadId, ops, at, force, seen, frame };
  }

  async function send({ frame }: Snapshot): Promise<CloudMeta> {
    const { code } = record;
    const attempt = async (keepalive: boolean) => {
      const { meta } = await request('save/upload', frame, { code, keepalive });
      if (!meta) throw new CloudError('SRV-BUSY', { transient: true });
      return meta;
    };
    try {
      return await attempt(!host.visible() && frame.length <= keepaliveBytes);
    } catch (error) {
      if (!(error instanceof CloudError) || !error.transient) throw error;
      await delay(silentRetryMs);
      return attempt(false);
    }
  }

  function upload(): Promise<CloudResult> {
    running ??= uploadOnce().finally(() => {
      running = undefined;
      busy = false;
      announced = false;
      // Ignored by the indicator when the upload told its result.
      emit('ended');
      changed();
      pump();
    });
    return running;
  }

  function showSaving() {
    if (busy) return;
    busy = true;
    lastStartAt = performance.now();
    emit('saving');
    changed();
  }

  async function uploadOnce(): Promise<CloudResult> {
    const started = turn;
    const moved = () => started !== turn || stopped;
    urgentAt = undefined;
    // An unanswered upload is settled first, then the actions made since are sent.
    let resending = Boolean(snapshot);
    try {
      for (let round = 0; round < uploadRounds; round += 1) {
        let sent = snapshot;
        if (!sent) {
          sent = await takeSnapshot();
          if (!sent || moved()) return { ok: false };
          const { uploadId, ops, at } = sent;
          snapshot = sent;
          await patch((value) => ({ ...value,
            pending: [...(value.pending ?? []), { uploadId, ops, at }].slice(-pendingLimit) }));
          if (moved()) return { ok: false };
        }
        showSaving();
        let meta: CloudMeta;
        try {
          const answer = send(sent);
          sending = answer.catch(() => {});
          meta = await answer;
        } catch (error) {
          if (moved()) return { ok: false };
          const answered = error instanceof CloudError && error.reply !== undefined && !error.transient;
          if (answered) snapshot = undefined;
          const current = answered && error.reply === 'version-conflict' && error.meta;
          if (!current) throw error;
          if (current.device !== record.device && unclaimed) {
            // Opened offline or without an answer: the claim due then is made now, before calling it a takeover.
            const claimed = await startClaim(record.code).promise;
            if (moved()) return { ok: false };
            if (compare(claimed.before) !== 'local') {
              takenOver();
              return { ok: false };
            }
            await rebase(claimed);
            resending = false;
            continue;
          }
          if (current.device !== record.device || compare(current) !== 'local') {
            takenOver();
            return { ok: false };
          }
          // Only this device's own claim moved the version, for example one whose answer came too late.
          await rebaseOnto(current);
          resending = false;
          continue;
        } finally { sending = undefined; }
        if (moved()) return { ok: false };
        snapshot = undefined;
        await accept(sent, meta);
        if (moved()) return { ok: false };
        if (resending && unsent()) {
          resending = false;
          continue;
        }
        emit('saved');
        void flushReplaced();
        return { ok: true };
      }
      throw new CloudError('SRV-BUSY');
    } catch (error) {
      if (moved()) return { ok: false };
      const failure = error instanceof CloudError ? error.failure : 'SRV-BUSY';
      showSaving();
      await fail(failure);
      emit('failed');
      return { ok: false, failure };
    }
  }

  const rebaseOnto = (meta: CloudMeta) => rebase({ before: meta, meta });

  async function accept({ uploadId, ops, force, seen }: Snapshot, meta: CloudMeta) {
    retryAt = undefined;
    retryStep = 0;
    if (force && forceOps <= ops) forceOps = undefined;
    await patch((value) => ({
      ...value, baseVersion: Math.max(value.baseVersion ?? 0, meta.version), baseOps: ops, baseUpload: uploadId, seen,
      lastSyncedAt: Date.now(), failure: undefined, pending: undefined, keep: value.keep > ops ? value.keep : undefined,
    }));
  }

  // The world is on screen and saving: after startup, a return, a replaced save or a status page.
  function entered() {
    const now = performance.now();
    // A new estate over an unreadable save skips `arrive`; the claim made for the old one must not decide later.
    if (early) {
      early.late = true;
      early = undefined;
    }
    idle = false;
    suspended = false;
    enteredAt = now;
    if (dirty() && firstActionAt === undefined) {
      firstActionAt = now;
      lastActionAt = now;
    }
    // Offline waits for the `online` event instead, so no retry time is shown.
    if (record?.failure && !blocked && (confirmed || retryAt === undefined) &&
        (record.failure.code !== 'NET-OFFLINE' || online())) scheduleRetry(confirmed ? 0 : retryDelaysMs[0]);
    confirmed = false;
    changed();
    pump();
  }

  // Call after the save that follows hiding the page.
  function hidden() {
    if (host.visible()) return;
    if (unsent()) urgentAt = performance.now();
    pump();
  }

  function stop() {
    stopped = true;
    turn += 1;
    clearTimeout(timer);
    withdraw();
  }

  window.addEventListener('online', () => {
    if (record?.failure && !blocked) scheduleRetry(0);
    pump();
  });

  // ---- The settings page ----

  async function exclusively(work: () => Promise<CloudResult>): Promise<CloudResult> {
    if (stopped || exclusive || !record) return { ok: false };
    exclusive = true;
    withdraw();
    try {
      await running;
      return await work();
    } catch (error) {
      return { ok: false, failure: error instanceof CloudError ? error.failure : undefined };
    } finally {
      exclusive = false;
      changed();
      pump();
    }
  }

  // Keeps the action count: it still tells whether this device's save is untouched.
  const unlinked: Change = ({ device, ops, lastOpAt, revision }) => ({ device, ops, lastOpAt, session, revision });

  // Switched off here: the code and the last common state stay, so enabling continues the same cloud save.
  const switchedOff: Change = (value) => {
    const { code, baseVersion, baseOps, baseUpload, lastSyncedAt, pending, seen, keep } = value;
    return code ? { ...unlinked(value), keep,
      previous: { code, baseVersion, baseOps, baseUpload, lastSyncedAt, pending, seen } } : value;
  };

  async function reconnect(previous: Link): Promise<CloudResult> {
    const { code } = previous;
    const resumed: Change = (value) => ({ ...value, ...previous, previous: undefined });
    const { before, meta } = await request('save/claim', encodeFrame({ env, device: record.device, build: saveBuild }), { code });
    if (!before || !meta) throw new CloudError('SRV-BUSY');
    if (compare(before, resumed(record)) === 'local') {
      moveOn();
      await patch((value) => ({ ...resumed(value), baseVersion: meta.version, baseOps: before.ops,
        baseUpload: before.upload, pending: undefined }));
      if (dirty()) urgentAt = performance.now();
      return { ok: true };
    }
    let saved: Awaited<ReturnType<typeof download>>;
    try { saved = await download(code); }
    catch (error) {
      if (!(error instanceof CloudError) || error.failure !== 'SAVE-BROKEN') throw error;
      // Connected all the same: only then can an older save be restored from the history.
      moveOn();
      await patch(resumed);
      await fail('SAVE-BROKEN');
      return { ok: false, failure: 'SAVE-BROKEN' };
    }
    readSummary(saved.meta.summary);
    // Evaluated in the save queue: an action made meanwhile turns an untouched estate into a choice.
    const ok = await host.enter(() => {
      const local = resumed(record);
      const verdict = compare(before, local);
      return arrivalFrom(settleVerdict(verdict === 'local' ? 'choice' : verdict, saved.seen, local),
        code, { before, meta }, saved);
    });
    return { ok };
  }

  const enable = () => exclusively(async () => {
    if (record.code && record.failure?.code !== 'SAVE-NOT-FOUND') return { ok: true };
    if (!record.code && record.previous) {
      try { return await reconnect(record.previous); }
      catch (error) {
        // Deleted from another device: a new cloud save is created below.
        if (!(error instanceof CloudError) || error.reply !== 'not-found') throw error;
      }
    }
    const taken = await host.enqueue(() => {
      const world = host.world();
      return world && { world, ops: record.ops, at: record.lastOpAt };
    });
    if (!taken) return { ok: false };
    const { world, ops, at } = taken;
    const uploadId = randomId();
    const seen = { [record.device]: uploadId };
    const reply = await request('save/create', encodeFrame({
      env, device: record.device, ops, build: saveBuild, uploadId, summary: summarize(world, at),
    }, await packWorld(world, env, seen)));
    const code = normalizeSyncCode(reply.code);
    if (!code || !reply.meta) throw new CloudError('SRV-BUSY');
    moveOn();
    lastStartAt = performance.now();
    await patch((value) => ({ ...unlinked(value), code, baseVersion: reply.meta.version, baseOps: ops, baseUpload: uploadId, seen,
      lastSyncedAt: Date.now() }));
    return { ok: true };
  });

  const link = (text: string, { replace = false }: { replace?: boolean } = {}) => exclusively(async () => {
    const code = normalizeSyncCode(text);
    if (!code) return { ok: false, failure: 'SAVE-NOT-FOUND' };
    const { before, meta } = await request('save/claim', encodeFrame({ env, device: record.device, build: saveBuild }), { code });
    if (!before || !meta) throw new CloudError('SRV-BUSY');
    const saved = await download(code);
    readSummary(saved.meta.summary);
    // Evaluated in the save queue: an action made meanwhile turns an untouched estate into a choice.
    const ok = await host.enter(() => arrivalFrom(!replace && record.ops > 0 ? 'choice' : 'cloud', code, { before, meta }, saved));
    return { ok };
  });

  const syncNow = async (): Promise<CloudResult> => {
    if (stopped || !record?.code || exclusive || arriving || suspended) return { ok: false };
    if (!running) blocked = false;
    return upload();
  };

  const unlink = async (): Promise<CloudResult> => {
    if (stopped || exclusive || !record) return { ok: false };
    moveOn();
    await patch(switchedOff);
    return { ok: true };
  };

  const remove = () => exclusively(async () => {
    const { code } = record;
    if (!code) return { ok: true };
    try { await request('save/delete', encodeFrame({ env }), { code }); }
    catch (error) {
      // Already gone: an earlier request arrived without its answer.
      if (!(error instanceof CloudError) || error.reply !== 'not-found') throw error;
    }
    moveOn();
    await patch(unlinked);
    await filterCloudReplaced(db, (entry) => entry.code !== code).catch(() => {});
    return { ok: true };
  });

  async function history(): Promise<CloudResult & { items?: CloudHistoryItem[] }> {
    const code = record?.code;
    if (!code) return { ok: false };
    try {
      const { items } = await request('history/list', encodeFrame({ env }), { code });
      if (!Array.isArray(items)) throw new CloudError('SRV-BUSY');
      return { ok: true, items: items.map(({ id, kind, summary, createdAt }) => {
        const { coins, runs, unlocked } = readSummary(summary);
        return { id, kind, createdAt, coins, runs, unlocked };
      }) };
    } catch (error) {
      return { ok: false, failure: error instanceof CloudError ? error.failure : 'SRV-BUSY' };
    }
  }

  const restore = (id: string) => exclusively(async () => {
    const { code } = record;
    if (!code) return { ok: false };
    const { data } = await request('history/data', encodeFrame({ env, id }), { code, binary: true });
    const { world } = await unpackWorld(data, env);
    const { before, meta } = await startClaim(code).promise;
    const change: Change = (value) => {
      const ops = Math.max(value.ops, before.ops) + 1;
      return { ...value, ops, keep: ops, lastOpAt: Date.now(), baseVersion: meta.version, baseOps: before.ops,
        baseUpload: before.upload, pending: undefined };
    };
    const ok = await host.restore(world, async (local) => ({
      change, force: true, replaced: dirty() ? await retire(local, code) : undefined,
    }));
    if (!ok && record.code === code && compare(before) === 'local') await rebase({ before, meta });
    return { ok };
  });

  const view: CloudSaveView = {
    get state() { return state; },
    subscribe(listener) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    onIndicator(listener) {
      indicatorListeners.add(listener);
      return () => { indicatorListeners.delete(listener); };
    },
    enable, link, syncNow, unlink, remove, history, restore,
    updateGame: () => host.updateGame(),
  };

  return {
    view, begin, arrive, commit, replacing, entered, hidden, stop,
    needsCheck: (awayMs: number) => !stopped && Boolean(record?.code) && online() && (recheck || awayMs >= awayCheckMs),
  };
}

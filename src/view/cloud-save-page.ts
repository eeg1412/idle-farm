import { getLocale, t } from '../i18n/index.ts';
import type {
  CloudChoice, CloudFailureCode, CloudHistoryItem, CloudResult, CloudSaveState, CloudSaveView,
} from '../platform/cloud-save-types.ts';
import { lastingProgressKeys, progressLeader, recommendSave } from '../game/save-comparison.ts';
import { formatSyncCode, normalizeSyncCode, syncCodeLength, typedLength, typeSyncCode } from '../platform/sync-code.ts';
import { compact } from './numbers.ts';

// Cloud save screens (docs/tasks/2026-12-28-cloud-save.md#界面). Everything shown comes from
// `ui.saveManagement.cloud`; without it none of this module draws anything.

const failureKeys: Record<CloudFailureCode, string> = {
  'NET-OFFLINE': 'offline', 'NET-FAILED': 'unreachable', 'NET-TIMEOUT': 'unreachable', 'SRV-BUSY': 'busy',
  'SRV-DISABLED': 'disabled', 'APP-OUTDATED': 'outdated', 'CREATE-LIMIT': 'createLimit',
  'SAVE-NOT-FOUND': 'notFound', 'SAVE-BROKEN': 'broken', 'SAVE-TOO-LARGE': 'tooLarge',
};
// Requests the player starts are not retried on their own, so their texts must not promise it.
const oneTimeKeys: Partial<Record<CloudFailureCode, string>> = { 'NET-OFFLINE': 'offlineOnce', 'SRV-BUSY': 'busyOnce' };

// The button that settles a failure, by cloudSave.action key. The others are retried.
const failureActions: Partial<Record<CloudFailureCode, 'update' | 'reenable' | 'export'>> = {
  'APP-OUTDATED': 'update', 'SAVE-NOT-FOUND': 'reenable', 'SAVE-TOO-LARGE': 'export',
};

const failureText = (code: CloudFailureCode) => t('cloudSave.failure.' + failureKeys[code]);
const oneTimeFailureText = (code: CloudFailureCode) => t('cloudSave.failure.' + (oneTimeKeys[code] ?? failureKeys[code]));

// What the block itself started: the running step and the failure of the last enable or link.
// `failureSince` ties it to the saved failure it was shown with, so a later one is not hidden by it.
// `restUntil` (performance.now()) ends the pause after a sync the player started.
type BlockState = { step?: 'enable' | 'link' | 'sync'; failure?: CloudFailureCode; failureSince?: number; typedCode?: string;
  restUntil?: number };
const blockStates = new WeakMap<CloudSaveView, BlockState>();

function blockState(cloud: CloudSaveView): BlockState {
  let state = blockStates.get(cloud);
  if (!state) blockStates.set(cloud, state = {});
  return state;
}

// ---- Times. The live rows read these every frame, so formatters are kept per language.

const formatters = new Map<string, Intl.DateTimeFormat>();

function format(time: number, name: string, options: Intl.DateTimeFormatOptions) {
  const key = getLocale() + ':' + name;
  let formatter = formatters.get(key);
  if (!formatter) formatters.set(key, formatter = new Intl.DateTimeFormat(getLocale(), options));
  return formatter.format(time);
}

// Every time shown for cloud saves goes through here and has seconds.
function clockTime(time: number): string {
  const clock: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).getTime();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
  if (time >= yesterday && time < tomorrow) {
    return t(time >= midnight ? 'cloudSave.time.today' : 'cloudSave.time.yesterday', { time: format(time, 'time', clock) });
  }
  const day: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', ...clock };
  return new Date(time).getFullYear() === now.getFullYear() ? format(time, 'day', day)
    : format(time, 'date', { year: 'numeric', ...day });
}

const runCount = (runs: number) => t('management.units.times', { count: compact(runs) });

// ---- The block in 「存档管理」

/** Whether the menu shows the alert: a failed save of a linked estate, until the next saved upload. */
export function cloudSaveAlert(cloud: CloudSaveView | undefined): boolean {
  const state = cloud?.state;
  return Boolean(state?.linked && state.failure && state.failure.code !== 'CREATE-LIMIT');
}

function visibleState({ linked, code, busy, lastSyncedAt, failure }: CloudSaveState): string {
  return [linked, code, busy, lastSyncedAt, failure?.code, failure?.retryAt].join('|');
}

// One listener redraws the page or dialog showing the block when what it shows changes; the first
// change after it was left removes the listener.
let blockWatch: { cloud: CloudSaveView; ui: any; shown: string; stop?: () => void } | undefined;

function watchBlock(ui: any, cloud: CloudSaveView) {
  const shown = visibleState(cloud.state);
  if (blockWatch?.cloud === cloud) {
    blockWatch.ui = ui;
    blockWatch.shown = shown;
    return;
  }
  blockWatch?.stop?.();
  const watch: NonNullable<typeof blockWatch> = { cloud, ui, shown };
  blockWatch = watch;
  watch.stop = cloud.subscribe(() => {
    if (blockWatch !== watch) return;
    const next = visibleState(cloud.state);
    if (next === watch.shown) return;
    if (watch.ui.isActive()) {
      watch.shown = next;
      watch.ui.refresh();
    } else {
      blockWatch = undefined;
      watch.stop?.();
    }
  });
}

/** Runs one cloud operation under the save lock; undefined when another operation holds it. */
async function run(ui: any, operation: () => Promise<CloudResult>): Promise<CloudFailureCode | true | undefined> {
  const result = await ui.cloudAction(operation);
  if (!result) return undefined;
  return result.ok ? true : result.failure ?? 'NET-FAILED';
}

function noteFailure(cloud: CloudSaveView, failure: CloudFailureCode) {
  const state = blockState(cloud);
  state.failure = failure;
  state.failureSince = cloud.state.failure?.since;
}

async function enable(ui: any, cloud: CloudSaveView) {
  const state = blockState(cloud);
  if (state.step) return;
  state.step = 'enable';
  state.failure = undefined;
  const known = cloud.state.code;
  let result: Awaited<ReturnType<typeof run>>;
  try { result = await run(ui, () => cloud.enable()); }
  finally { state.step = undefined; }
  if (typeof result === 'string') noteFailure(cloud, result);
  if (!ui.isActive()) return;
  ui.refresh();
  // A code shown before stays in 「同步码」; only a new one is presented.
  if (result === true && cloud.state.code && cloud.state.code !== known) showSyncCode(ui, cloud);
}

// An upload can end within a few frames: its progress stays long enough to be seen, then the result is told.
const shownSyncMs = 1_000;
const syncRestMs = 10_000;

const restLeft = (state: BlockState) => Math.max(0, (state.restUntil ?? 0) - performance.now());

async function syncNow(ui: any, cloud: CloudSaveView) {
  const state = blockState(cloud);
  if (state.step || cloud.state.busy || restLeft(state)) return;
  state.step = 'sync';
  state.failure = undefined;
  ui.refresh();
  // The upload runs in the background, so the estate stays playable meanwhile. Its failure is in `cloud.state`.
  const shown = new Promise((resolve) => setTimeout(resolve, shownSyncMs));
  let saved = false;
  try { saved = (await cloud.syncNow()).ok; } catch { /* cloud.state holds the failure. */ }
  await shown;
  state.step = undefined;
  state.restUntil = performance.now() + syncRestMs;
  // The section may have been opened again meanwhile: its latest `ui` is the one watched.
  const refresh = () => { if (blockWatch?.cloud === cloud && blockWatch.ui.isActive()) blockWatch.ui.refresh(); };
  setTimeout(refresh, syncRestMs + 50);
  refresh();
  // The drawer covers the capsule at the bottom left, so a sync the player asked for is confirmed here.
  if (saved && ui.isActive()) ui.toast(t('cloudSave.indicator.saved'));
}

/**
 * The sync code input. `connect` resolves to true, to the failure, or to undefined when another operation is running.
 * `known` fills in the code this device used before.
 */
export function syncCodeInput(cloud: CloudSaveView, connect: (code: string) => Promise<CloudFailureCode | true | undefined>,
  known = '') {
  const state = blockState(cloud);
  return {
    title: () => t('cloudSave.link.title'),
    placeholder: () => 'XXXX-XXXX-XXXX-XXXX',
    defaultValue: state.typedCode ?? (known && formatSyncCode(known)),
    format: typeSyncCode,
    maxWeight: syncCodeLength,
    measureWeight: typedLength,
    cancel: () => t('common.cancel'),
    confirm: () => t('common.confirm'),
    validate: (value: string) => normalizeSyncCode(value) ? null : t('cloudSave.link.invalid'),
    async onConfirm(value: string) {
      const code = normalizeSyncCode(value);
      if (!code) return 'retry' as const;
      const result = await connect(code);
      if (result === undefined) return 'retry' as const;
      // Kept for the next try, so one wrong character does not mean typing all 16 again.
      state.typedCode = result === true ? undefined : value;
      return undefined;
    },
  };
}

function showLinkInput(ui: any, cloud: CloudSaveView) {
  const state = blockState(cloud);
  if (state.step) return;
  ui.centerInput(syncCodeInput(cloud, async (code) => {
    state.step = 'link';
    state.failure = undefined;
    let result: Awaited<ReturnType<typeof run>>;
    // Taking the cloud save or choosing between two saves replaces the page and this input.
    try { result = await run(ui, () => cloud.link(code)); }
    finally { state.step = undefined; }
    if (typeof result === 'string') noteFailure(cloud, result);
    if (result !== undefined && ui.isActive()) ui.refresh();
    return result;
  }));
}

/** The 「云存档」 section, above the one for this device's save. */
export function renderCloudSave(ui: any, exportSave: () => void) {
  const cloud: CloudSaveView | undefined = ui.saveManagement?.cloud;
  if (!cloud) return;
  watchBlock(ui, cloud);
  const own = blockState(cloud);
  ui.section(t('cloudSave.title'), 'cloud', (section: any) => {
    if (cloud.state.linked) renderLinked(section, cloud, own, exportSave);
    else renderUnlinked(section, cloud, own);
  });
}

const row = { compact: true, noWrap: true };
// One line at any language: the labels shrink together instead of wrapping.
const actions = (ui: any, list: any[]) => ui.buttons(
  list.map((item) => ({ ...item, singleLineLabel: true })), { style: 'production', uniformLabel: true });
// The main action on a full row, the others below it.
function mainAction(ui: any, { label, onClick, ...options }: any, others: any[]) {
  ui.button(label, onClick, { style: 'production', singleLineLabel: true, ...options });
  if (others.length) actions(ui, others);
}

function renderUnlinked(ui: any, cloud: CloudSaveView, own: BlockState) {
  const failure = own.step ? undefined : own.failure ?? cloud.state.failure?.code;
  ui.row(t('cloudSave.status.' + (own.step === 'enable' ? 'enabling' : own.step === 'link' ? 'linking' : 'off')), null, row);
  if (failure) {
    ui.alertText(oneTimeFailureText(failure));
    ui.text(failure, { muted: true, fontSize: 12 });
  }
  const disabled = Boolean(own.step);
  mainAction(ui, failure === 'APP-OUTDATED'
    ? { label: t('cloudSave.action.update'), tone: 'gold', disabled, onClick: () => cloud.updateGame() }
    : { label: t('cloudSave.action.enable'), tone: 'gold', disabled, onClick: () => enable(ui, cloud) }, [
    // Switched off on this device: the code stays readable, and enabling continues that save.
    ...(cloud.state.code ? [{ label: t('cloudSave.code.title'), disabled, onClick: () => showSyncCode(ui, cloud) }] : []),
    { label: t('cloudSave.action.link'), disabled, onClick: () => showLinkInput(ui, cloud) },
  ]);
}

function renderLinked(ui: any, cloud: CloudSaveView, own: BlockState, exportSave: () => void) {
  const { failure, busy, lastSyncedAt } = cloud.state;
  const working = busy || Boolean(own.step);
  const syncedAt = () => cloud.state.lastSyncedAt ?? lastSyncedAt;
  if (working) ui.row(t(own.step === 'enable' ? 'cloudSave.status.enabling' : 'cloudSave.status.syncing'), null, row);
  else if (failure) ui.row(t('cloudSave.status.failed'), null, row);
  else if (lastSyncedAt === undefined) ui.row(t('cloudSave.status.waiting'), null, row);
  else ui.row(t('cloudSave.status.synced'), null, { ...row, valueAtClock: () => clockTime(syncedAt()!) });
  if (failure) {
    const started = own.failureSince === failure.since ? own.failure : undefined;
    const shown = started ?? failure.code;
    ui.alertText(started ? oneTimeFailureText(started) : failureText(shown));
    ui.row(t('cloudSave.detail.lastSynced'), lastSyncedAt === undefined ? t('cloudSave.detail.never') : null, {
      ...row, ...(lastSyncedAt !== undefined && { valueAtClock: () => clockTime(syncedAt()!) }),
    });
    const retryAt = failure.retryAt;
    if (retryAt !== undefined && !working) {
      ui.row(t('cloudSave.detail.retry'), null, { ...row, valueAtClock: () => clockTime(retryAt) });
    }
    ui.text(shown, { muted: true, fontSize: 12 });
  }
  const history = { label: t('cloudSave.history.title'), disabled: working, onClick: () => showHistory(ui, cloud) };
  const code = { label: t('cloudSave.code.title'), disabled: working, onClick: () => showSyncCode(ui, cloud) };
  const act = (key: string, onClick: () => void) => ({ label: t('cloudSave.action.' + key), tone: 'gold', disabled: working, onClick });
  const seconds = () => String(Math.max(1, Math.ceil(restLeft(own) / 1000)));
  const resting = !working && restLeft(own) > 0;
  // The button counts the pause down in place.
  const sync = (key: string, tone?: string) => ({
    ...act(key, () => { void syncNow(ui, cloud); }), tone, disabled: working || resting,
    ...(resting && { midIcon: 'clock', midText: String(syncRestMs / 1000), midTextAtClock: seconds }),
  });
  // The first button settles the failure. History settles a broken cloud save and is not shown twice.
  if (failure?.code === 'SAVE-BROKEN') mainAction(ui, { ...history, tone: 'gold' }, [code]);
  else {
    const fix = failure && failureActions[failure.code];
    const fixes = { update: () => cloud.updateGame(), reenable: () => { void enable(ui, cloud); }, export: exportSave };
    mainAction(ui, fix ? act(fix, fixes[fix]) : failure ? sync('retry', 'gold') : sync('syncNow'), [code, history]);
  }
}

/** What the estate manager says above 「存档管理」: a line of help.saveManager and the button it names. */
export function saveManagerHint(cloud: CloudSaveView | undefined): { key: string; button?: string } {
  if (!cloud) return { key: 'local' };
  const { linked, code, failure } = cloud.state;
  const failed = linked ? failure?.code : blockState(cloud).failure === 'APP-OUTDATED' ? 'APP-OUTDATED' : undefined;
  if (failed) return { key: 'failed', button: failed === 'SAVE-BROKEN' ? t('cloudSave.history.title')
    : t('cloudSave.action.' + (failureActions[failed] ?? 'retry')) };
  return { key: linked ? 'linked' : code ? 'paused' : 'off' };
}

/** The line added to the import and clear confirmations of a linked estate. */
export function renderCloudReplaceNote(ui: any) {
  if (ui.saveManagement?.cloud?.state.linked) ui.text(t('cloudSave.replaceNote'));
}

// ---- Dialogs

// A confirmation gives its browser history step back while it fades; a dialog cannot close until then.
async function closeAfterConfirm(panel: any) {
  for (let attempt = 0; attempt < 40 && panel.isActive(); attempt += 1) {
    await panel.close();
    if (!panel.isActive()) return;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

function showSyncCode(ui: any, cloud: CloudSaveView) {
  const code = cloud.state.code;
  if (!code) return;
  const text = formatSyncCode(code);
  const { linked } = cloud.state;
  let failure: CloudFailureCode | undefined;
  const copy = async (panel: any) => {
    let copied = false;
    try { copied = (await panel.saveAction('copyText', text))?.ok !== false; } catch { copied = false; }
    panel.toast(t(copied ? 'cloudSave.code.copied' : 'cloudSave.code.copyFailed'));
  };
  // Nothing is lost: the code stays on this device.
  const unlink = async (panel: any) => {
    failure = undefined;
    const result = await run(panel, () => cloud.unlink());
    if (result === undefined || !panel.isActive()) return;
    if (result === true) {
      await panel.close();
      panel.toast(t('cloudSave.code.unlinked'));
    } else {
      failure = result;
      panel.refresh();
    }
  };
  const remove = (panel: any) => {
    let removed = false;
    panel.centerConfirm({
      title: () => t('cloudSave.code.remove'),
      body: () => t('cloudSave.code.removeBody'),
      cancel: () => t('common.cancel'),
      confirm: () => t('cloudSave.code.removeConfirm'),
      tone: 'danger',
      status: (busy: boolean) => busy ? t('cloudSave.code.removing') : '',
      async onConfirm() {
        failure = undefined;
        const result = await run(panel, () => cloud.remove());
        if (result === undefined) return 'retry';
        if (result === true) removed = true;
        else {
          failure = result;
          if (panel.isActive()) panel.refresh();
        }
        return undefined;
      },
      onDismiss() {
        if (!removed) return;
        panel.toast(t('cloudSave.code.removed'));
        void closeAfterConfirm(panel);
      },
    });
  };
  ui.dialog(() => t('cloudSave.code.title'), (panel: any) => {
    if (failure) panel.alertText(oneTimeFailureText(failure));
    panel.card((card: any) => card.text(text, { fontSize: 26, align: 'center', wrap: false }), { padding: 14 });
    panel.button(t('cloudSave.code.copy'), () => copy(panel), { tone: 'gold', inline: true });
    panel.text(t('cloudSave.code.note'));
    if (linked) actions(panel, [
      { label: t('cloudSave.code.unlink'), onClick: () => unlink(panel) },
      { label: t('cloudSave.code.remove'), tone: 'danger', onClick: () => remove(panel) },
    ]);
  });
}

function showHistory(ui: any, cloud: CloudSaveView) {
  let panelUi: any;
  let loading = false;
  let items: CloudHistoryItem[] | undefined;
  let failure: CloudFailureCode | undefined;
  const load = async () => {
    if (loading) return;
    loading = true;
    failure = undefined;
    items = undefined;
    if (panelUi?.isActive()) panelUi.refresh();
    try {
      const result = await cloud.history();
      if (result.ok) items = [...result.items ?? []].sort((a, b) => b.createdAt - a.createdAt);
      else failure = result.failure ?? 'NET-FAILED';
    } catch { failure = 'NET-FAILED'; }
    loading = false;
    if (panelUi?.isActive()) panelUi.refresh();
  };
  const restore = (panel: any, item: CloudHistoryItem) => {
    panel.centerConfirm({
      title: () => t('cloudSave.history.restoreTitle'),
      body: () => t('cloudSave.history.restoreBody'),
      cancel: () => t('common.cancel'),
      confirm: () => t('cloudSave.history.restore'),
      tone: 'gold',
      status: (busy: boolean) => busy ? t('cloudSave.history.restoring') : '',
      async onConfirm() {
        failure = undefined;
        const result = await run(panel, () => cloud.restore(item.id));
        if (result === undefined) return 'retry';
        // A restored save replaces the estate, which closes this dialog and the confirmation.
        if (result === true) panel.toast(t('cloudSave.history.restored'));
        else {
          failure = result;
          panel.local.scroll = 0;
          if (panel.isActive()) panel.refresh();
        }
        return undefined;
      },
    });
  };
  void load();
  ui.dialog(() => t('cloudSave.history.title'), (panel: any) => {
    panelUi = panel;
    if (loading) {
      panel.empty(t('cloudSave.history.loading'), { icon: 'cloud' });
      return;
    }
    if (!items) {
      panel.empty(oneTimeFailureText(failure ?? 'NET-FAILED'), {
        icon: 'cloud', action: { label: t('cloudSave.action.retry'), tone: 'gold', onClick: () => { void load(); } },
      });
      return;
    }
    if (failure) panel.alertText(oneTimeFailureText(failure));
    if (!items.length) {
      panel.empty(t('cloudSave.history.empty'), { icon: 'cloud' });
      return;
    }
    for (const item of items) {
      panel.card((card: any) => {
        card.row(clockTime(item.createdAt), t(item.kind === 'replaced' ? 'cloudSave.history.replaced' : 'cloudSave.history.hourly'),
          { action: { label: t('cloudSave.history.restore'), onClick: () => restore(panel, item) } });
        card.row(t('cloudSave.summary.coins'), compact(item.coins), { icon: 'coin', compact: true, noWrap: true });
        card.row(t('cloudSave.summary.runs'), runCount(item.runs), { compact: true, noWrap: true });
      }, { padding: 12, gap: 8 });
    }
  });
}

// ---- 「选择存档」 status page

/**
 * Two cards with the same rows, side by side when there is room. One save is recommended when their progress tells
 * them apart, but nothing is preselected and the page cannot be closed.
 */
export function renderCloudChoice(ui: any, { choice, sideBySide, disabled, pick }: {
  choice: CloudChoice;
  sideBySide: boolean;
  disabled: boolean;
  pick: (side: 'local' | 'cloud') => void;
}) {
  const { local, cloud } = choice;
  const advice = recommendSave(local, cloud);
  const latest = local.at === undefined || cloud.at === undefined || local.at === cloud.at ? undefined
    : local.at > cloud.at ? 'local' : 'cloud';
  const card = (column: any, side: 'local' | 'cloud') => {
    const saved = choice[side];
    const recommended = advice?.side === side;
    column.card((content: any) => {
      // `lead` is the side ahead in this row; its value is green.
      const row = (label: string, value: string, lead?: 'local' | 'cloud', icon?: string) => content.row(label, value,
        { compact: true, noWrap: true, icon, tone: lead === side ? 'green' : undefined });
      const lasting = {
        runs: [t('cloudSave.summary.runs'), runCount(saved.runs)],
        techLevels: [t('management.statistics.techLevels'), compact(saved.techLevels)],
        unlocked: [t('cloudSave.summary.unlocked'), compact(saved.unlocked)],
        lifetimeRevenue: [t('management.statistics.lifetimeRevenue'), compact(saved.lifetimeRevenue)],
        achievements: [t('nav.achievements'), compact(saved.achievements)],
      } as const;
      if (recommended) {
        content.heading(t('cloudSave.choice.' + side), { size: 20, maxLines: 1,
          aside: t('cloudSave.choice.recommended'), asideNoWrap: true, asideFill: 'gold' });
        // A heading with a tag is 1 px shorter: keeps the rows of both cards level.
        content.space(1);
      } else content.heading(t('cloudSave.choice.' + side), { size: 20, maxLines: 1 });
      // Two estates with one name need no name to tell them apart.
      if (local.name !== cloud.name) row(t('manorProfile.estateNameLabel'), saved.name ?? '—');
      row(t('cloudSave.summary.lastPlayed'), saved.at === undefined ? '—' : clockTime(saved.at), latest);
      for (const key of lastingProgressKeys) row(lasting[key][0], lasting[key][1], progressLeader(key, local, cloud));
      row(t('cloudSave.summary.coins'), compact(saved.coins), undefined, 'coin');
      row(t('harbor.lines'), compact(saved.lines));
      row(t('research.common.basicPoints'), compact(saved.basicResearchPoints));
      row(t('research.common.advancedPoints'), compact(saved.researchPoints));
      content.space(6);
      content.button(t(choice.busy === side ? 'cloudSave.choice.loading'
        : side === 'local' ? 'cloudSave.choice.useLocal' : 'cloudSave.choice.useCloud'),
      () => pick(side), { tone: recommended || !advice ? 'gold' : undefined, disabled, maxWidth: 480 });
    }, { padding: 14, gap: 10, outline: recommended ? 'gold' : undefined });
  };
  ui.text(advice ? t(advice.reason === 'progress' ? 'cloudSave.choice.byProgress' : 'cloudSave.choice.byTime',
    { save: t('cloudSave.choice.' + advice.side) }) : t('cloudSave.choice.even'), { align: 'center' });
  if (sideBySide) ui.split((left: any) => card(left, 'local'), (right: any) => card(right, 'cloud'), { ratio: 0.5 });
  else {
    card(ui, 'local');
    card(ui, 'cloud');
  }
  ui.text(t('cloudSave.choice.note'), { muted: true, align: 'center' });
}

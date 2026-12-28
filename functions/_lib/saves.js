// D1 storage of cloud saves. Each handler runs one batch, which D1 executes as one transaction.
import {
  ApiError, createSyncCode, frameResponse, jsonResponse, readFlag, readFrame, readInteger, readSummary, readSyncCode,
  readToken, sameSecret, sha256,
} from './protocol.js';

const hourMs = 3_600_000;
const replacedKeepMs = 30 * 24 * hourMs;
const replacedKeepCount = 10;
const hourlyKeepCount = 3;
const createLimitPerDay = 500;
const defaultCreateLimitPerIp = 20;

const metaColumns = 'version, ops, device, upload_id, save_build, summary, updated_at';

const notFound = () => new ApiError(404, 'not-found');

const toMeta = (row) => ({
  version: row.version,
  ops: row.ops,
  device: row.device,
  upload: row.upload_id,
  build: row.save_build,
  summary: JSON.parse(row.summary),
  updatedAt: row.updated_at,
  serverNow: Date.now(),
});

const toItem = (row) => ({ id: row.id, kind: row.kind, summary: JSON.parse(row.summary), createdAt: row.created_at });

const selectMeta = (db, id, env) =>
  db.prepare(`SELECT ${metaColumns} FROM saves WHERE id = ?1 AND env = ?2`).bind(id, env);

// Keeps the latest rows of each kind, replaced saves for 30 days at most.
// Does nothing unless this batch wrote the history row `historyId`, so ordinary uploads write one row.
const pruneHistory = (db, saveId, historyId, now) => db.prepare(`
  DELETE FROM history WHERE save_id = ?1 AND EXISTS (SELECT 1 FROM history WHERE id = ?2) AND (
    (kind = 'replaced' AND created_at < ?3)
    OR (kind = 'replaced' AND id NOT IN (
      SELECT id FROM history WHERE save_id = ?1 AND kind = 'replaced' ORDER BY created_at DESC, id DESC LIMIT ?4
    ))
    OR (kind = 'hourly' AND id NOT IN (
      SELECT id FROM history WHERE save_id = ?1 AND kind = 'hourly' ORDER BY created_at DESC, id DESC LIMIT ?5
    ))
  )`).bind(saveId, historyId, now - replacedKeepMs, replacedKeepCount, hourlyKeepCount);

async function openSave(request) {
  const code = readSyncCode(request);
  const { head, data } = await readFrame(request);
  return { id: await sha256(code), head, data };
}

function requireSave(data) {
  if (!data.length) throw new ApiError(400, 'bad-request');
  return data;
}

function requireNoSave(data) {
  if (data.length) throw new ApiError(400, 'bad-request');
}

// The player's IP comes first in X-Forwarded-For; the CDN nodes and Cloudflare append theirs behind it.
const firstIp = (value) => value?.split(',')[0].trim() || null;

// Returns null when creation is not limited by IP.
async function clientIp(request, env) {
  const { PROXY_AUTH_HEADER: header, PROXY_AUTH_VALUE: secret, PROXY_IP_HEADER: ipHeader } = env;
  const sent = header && secret ? request.headers.get(header) : null;
  if (sent !== null && await sameSecret(sent, secret)) return ipHeader ? firstIp(request.headers.get(ipHeader)) : null;
  return request.headers.get('CF-Connecting-IP');
}

const createLimitPerIp = (env) => {
  const text = String(env.CREATE_LIMIT_PER_IP ?? '').trim();
  return /^\d{1,9}$/.test(text) ? Number(text) : defaultCreateLimitPerIp;
};

async function create(request, env) {
  const { head, data } = await readFrame(request);
  const device = readToken(head.device);
  const uploadId = readToken(head.uploadId);
  const ops = readInteger(head.ops);
  const build = readInteger(head.build);
  const summary = readSummary(head.summary);
  requireSave(data);

  const db = env.DB;
  const now = Date.now();
  const day = new Date(now).toISOString().slice(0, 10);
  const perIp = createLimitPerIp(env);
  const ip = perIp ? await clientIp(request, env) : null;
  const ipKey = ip === null ? '' : await sha256(`${day} ${ip}`);
  const code = createSyncCode();
  const id = await sha256(code);

  // The limits are checked by the insert itself, so concurrent requests cannot pass them.
  const count = (key) => db.prepare(`
    INSERT INTO create_limits (key, day, created) SELECT ?1, ?2, 1 WHERE EXISTS (SELECT 1 FROM saves WHERE id = ?3)
    ON CONFLICT (key) DO UPDATE SET created = created + 1`).bind(key, day, id);
  const results = await db.batch([
    db.prepare('DELETE FROM create_limits WHERE day < ?1').bind(day),
    db.prepare(`
      INSERT INTO saves (id, env, version, ops, device, upload_id, save_build, summary, updated_at, history_at, data)
      SELECT ?1, ?2, 1, ?3, ?4, ?5, ?6, ?7, ?8, ?8, ?9
      WHERE COALESCE((SELECT created FROM create_limits WHERE key = ?10), 0) < ?11
        AND (?12 = '' OR COALESCE((SELECT created FROM create_limits WHERE key = ?12), 0) < ?13)`)
      .bind(id, head.env, ops, device, uploadId, build, summary, now, data, day, createLimitPerDay, ipKey, perIp),
    count(day),
    ...(ipKey ? [count(ipKey)] : []),
    selectMeta(db, id, head.env),
  ]);
  const [row] = results.at(-1).results;
  if (!row) throw new ApiError(429, 'create-limit');
  return jsonResponse({ ok: true, code, meta: toMeta(row) });
}

async function meta(request, env) {
  const { id, head, data } = await openSave(request);
  requireNoSave(data);
  const row = await selectMeta(env.DB, id, head.env).first();
  if (!row) throw notFound();
  return jsonResponse({ ok: true, meta: toMeta(row) });
}

async function claim(request, env) {
  const { id, head, data } = await openSave(request);
  requireNoSave(data);
  const device = readToken(head.device);
  const build = readInteger(head.build);
  const db = env.DB;
  const [before, , after] = await db.batch([
    selectMeta(db, id, head.env),
    db.prepare(`
      UPDATE saves SET version = version + 1, device = ?1 WHERE id = ?2 AND env = ?3 AND save_build <= ?4`)
      .bind(device, id, head.env, build),
    selectMeta(db, id, head.env),
  ]);
  const [row] = before.results;
  if (!row) throw notFound();
  if (row.save_build > build) throw new ApiError(409, 'update-required', toMeta(row));
  return jsonResponse({ ok: true, before: toMeta(row), meta: toMeta(after.results[0]) });
}

async function download(request, env) {
  const { id, head, data } = await openSave(request);
  requireNoSave(data);
  const row = await env.DB.prepare(`SELECT ${metaColumns}, data FROM saves WHERE id = ?1 AND env = ?2`)
    .bind(id, head.env).first();
  if (!row) throw notFound();
  return frameResponse({ ok: true, meta: toMeta(row) }, row.data);
}

async function upload(request, env) {
  const { id, head, data } = await openSave(request);
  const device = readToken(head.device);
  const uploadId = readToken(head.uploadId);
  const ops = readInteger(head.ops);
  const build = readInteger(head.build);
  const summary = readSummary(head.summary);
  const force = readFlag(head.force);
  const keep = readFlag(head.keep) || force;
  const base = force && head.base === undefined ? 0 : readInteger(head.base);
  requireSave(data);

  const db = env.DB;
  const now = Date.now();
  const historyId = crypto.randomUUID();
  // Shared by the history insert and the update: a rejected or repeated upload leaves no history row.
  const accepted = 'id = ?1 AND env = ?2 AND save_build <= ?3 AND upload_id <> ?4 AND (?5 = 1 OR version = ?6)';
  const acceptedValues = [id, head.env, build, uploadId, force ? 1 : 0, base];
  // The first upload of a newer build always keeps the older save, for 30 days like every replaced save: hourly
  // backups would push it out within hours, and it is the way back when a conversion turns out wrong.
  const results = await db.batch([
    db.prepare(`
      INSERT INTO history (id, save_id, kind, summary, created_at, data)
      SELECT ?7, id, CASE WHEN save_build < ?3 THEN 'replaced' ELSE ?8 END, summary, ?9, data FROM saves
      WHERE ${accepted} AND (?8 = 'replaced' OR save_build < ?3 OR history_at <= ?10)`)
      .bind(...acceptedValues, historyId, keep ? 'replaced' : 'hourly', now, now - hourMs),
    pruneHistory(db, id, historyId, now),
    db.prepare(`
      UPDATE saves SET version = version + 1, ops = ?7, device = ?8, upload_id = ?4, save_build = ?3,
        summary = ?9, data = ?10, updated_at = ?11,
        history_at = CASE WHEN ?12 = 1 OR save_build < ?3 OR history_at <= ?13 THEN ?11 ELSE history_at END
      WHERE ${accepted}`)
      .bind(...acceptedValues, ops, device, summary, data, now, keep ? 1 : 0, now - hourMs),
    selectMeta(db, id, head.env),
  ]);
  const [row] = results.at(-1).results;
  if (!row) throw notFound();
  // A claim keeps upload_id but changes device. Without the device check, the retry of a device that has been
  // taken over would succeed and hand it the version owned by the new device.
  if (row.upload_id === uploadId && row.device === device) return jsonResponse({ ok: true, meta: toMeta(row) });
  throw new ApiError(409, row.save_build > build ? 'update-required' : 'version-conflict', toMeta(row));
}

async function remove(request, env) {
  const { id, head, data } = await openSave(request);
  requireNoSave(data);
  const db = env.DB;
  const [found] = await db.batch([
    db.prepare('SELECT id FROM saves WHERE id = ?1 AND env = ?2').bind(id, head.env),
    db.prepare('DELETE FROM history WHERE save_id IN (SELECT id FROM saves WHERE id = ?1 AND env = ?2)')
      .bind(id, head.env),
    db.prepare('DELETE FROM saves WHERE id = ?1 AND env = ?2').bind(id, head.env),
  ]);
  if (!found.results.length) throw notFound();
  return jsonResponse({ ok: true });
}

async function listHistory(request, env) {
  const { id, head, data } = await openSave(request);
  requireNoSave(data);
  const db = env.DB;
  const [found, items] = await db.batch([
    db.prepare('SELECT id FROM saves WHERE id = ?1 AND env = ?2').bind(id, head.env),
    db.prepare('SELECT id, kind, summary, created_at FROM history WHERE save_id = ?1 ORDER BY created_at DESC, id DESC')
      .bind(id),
  ]);
  if (!found.results.length) throw notFound();
  return jsonResponse({ ok: true, items: items.results.map(toItem) });
}

// Leaves history_at alone: this save is not the cloud save, so it does not replace an hourly backup.
async function addHistory(request, env) {
  const { id, head, data } = await openSave(request);
  const summary = readSummary(head.summary);
  requireSave(data);
  const db = env.DB;
  const now = Date.now();
  const historyId = crypto.randomUUID();
  const [found] = await db.batch([
    db.prepare('SELECT id FROM saves WHERE id = ?1 AND env = ?2').bind(id, head.env),
    db.prepare(`
      INSERT INTO history (id, save_id, kind, summary, created_at, data)
      SELECT ?3, id, 'replaced', ?4, ?5, ?6 FROM saves WHERE id = ?1 AND env = ?2`)
      .bind(id, head.env, historyId, summary, now, data),
    pruneHistory(db, id, historyId, now),
  ]);
  if (!found.results.length) throw notFound();
  return jsonResponse({ ok: true });
}

async function downloadHistory(request, env) {
  const { id, head, data } = await openSave(request);
  requireNoSave(data);
  const row = await env.DB.prepare(`
    SELECT id, kind, summary, created_at, data FROM history
    WHERE id = ?1 AND save_id = (SELECT id FROM saves WHERE id = ?2 AND env = ?3)`)
    .bind(readToken(head.id), id, head.env).first();
  if (!row) throw notFound();
  return frameResponse({ ok: true, item: toItem(row) }, row.data);
}

export const handlers = new Map([
  ['/api/save/create', create],
  ['/api/save/meta', meta],
  ['/api/save/claim', claim],
  ['/api/save/data', download],
  ['/api/save/upload', upload],
  ['/api/save/delete', remove],
  ['/api/history/list', listHistory],
  ['/api/history/add', addHistory],
  ['/api/history/data', downloadHistory],
]);

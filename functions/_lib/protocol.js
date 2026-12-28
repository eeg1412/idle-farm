// Wire format of the cloud save API (docs/tasks/2026-12-28-cloud-save.md#接口).
const maxFrameBytes = 1024 * 1024;
const maxHeadBytes = 4096;

const codeAlphabet = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const codePattern = /^[0-9A-HJKMNP-TV-Z]{16}$/;
const tokenPattern = /^[A-Za-z0-9-]{1,64}$/;
const coinsPattern = /^\d{1,100}$/;
const summaryKeys = ['coins', 'runs', 'unlocked', 'at'];

export class ApiError extends Error {
  constructor(status, code, meta) {
    super(code);
    this.status = status;
    this.code = code;
    this.meta = meta;
  }
}

const badRequest = () => new ApiError(400, 'bad-request');

export const jsonResponse = (value, status = 200) => new Response(JSON.stringify(value), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
});

export function frameResponse(value, data) {
  const head = new TextEncoder().encode(JSON.stringify(value));
  // D1 returns a BLOB as an array of byte values.
  const save = new Uint8Array(data);
  const frame = new Uint8Array(4 + head.length + save.length);
  new DataView(frame.buffer).setUint32(0, head.length);
  frame.set(head, 4);
  frame.set(save, 4 + head.length);
  return new Response(frame, { headers: { 'Content-Type': 'application/octet-stream' } });
}

export async function readFrame(request) {
  if (Number(request.headers.get('Content-Length')) > maxFrameBytes) throw new ApiError(413, 'too-large');
  const buffer = await request.arrayBuffer();
  if (buffer.byteLength > maxFrameBytes) throw new ApiError(413, 'too-large');
  if (buffer.byteLength < 4) throw badRequest();
  const headLength = new DataView(buffer).getUint32(0);
  if (headLength > maxHeadBytes || headLength > buffer.byteLength - 4) throw badRequest();
  let head;
  try {
    head = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(buffer, 4, headLength)));
  } catch {
    throw badRequest();
  }
  if (!head || typeof head !== 'object' || Array.isArray(head)) throw badRequest();
  if (head.env !== 'production' && head.env !== 'development') throw badRequest();
  return { head, data: new Uint8Array(buffer, 4 + headLength) };
}

export function readToken(value) {
  if (typeof value !== 'string' || !tokenPattern.test(value)) throw badRequest();
  return value;
}

export function readInteger(value, min = 0) {
  if (!Number.isSafeInteger(value) || value < min) throw badRequest();
  return value;
}

export function readFlag(value) {
  if (value !== undefined && typeof value !== 'boolean') throw badRequest();
  return value === true;
}

// Returns the JSON text to store. `at` is absent until the player has acted once.
export function readSummary(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw badRequest();
  if (Object.keys(value).some((key) => !summaryKeys.includes(key))) throw badRequest();
  if (typeof value.coins !== 'string' || !coinsPattern.test(value.coins)) throw badRequest();
  return JSON.stringify({
    coins: value.coins,
    runs: readInteger(value.runs),
    unlocked: readInteger(value.unlocked),
    at: value.at === undefined || value.at === null ? undefined : readInteger(value.at),
  });
}

export function readSyncCode(request) {
  const [, code = ''] = /^Bearer (\S+)$/.exec(request.headers.get('Authorization') ?? '') ?? [];
  if (!codePattern.test(code)) throw badRequest();
  return code;
}

export const createSyncCode = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => codeAlphabet[byte & 31]).join('');

const digest = (text) => crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));

export const sha256 = async (text) =>
  Array.from(new Uint8Array(await digest(text)), (byte) => byte.toString(16).padStart(2, '0')).join('');

// Compares digests because timingSafeEqual needs inputs of equal length.
export const sameSecret = async (left, right) =>
  crypto.subtle.timingSafeEqual(await digest(left), await digest(right));

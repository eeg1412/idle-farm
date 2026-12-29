// Requests and save packets of cloud saving (docs/tasks/2026-12-28-cloud-save.md#接口).
// The sync code travels only in the Authorization header: never add it to an error, a log or a mark.
import { worldSchemaVersion } from '../game/world.ts';
import type { CloudFailureCode, CloudSaveSide } from './cloud-save-types.ts';
import { decodeWorldRecord, storedWorldRecord } from './world-save.ts';

type Bytes = Uint8Array<ArrayBuffer>;
export type CloudSummary = { coins: string; runs: number; unlocked: number; at?: number };
export type CloudMeta = { version: number; ops: number; device: string; build: number;
  // The upload that wrote the current content. A claim leaves it unchanged.
  upload: string; summary: CloudSummary; updatedAt: number; serverNow: number };

const requestTimeoutMs = 10_000;
const maxFrameBytes = 1024 * 1024;
const packetFormat = 'idle-farm-save';
const packetFormatVersion = 2;

const failures: Record<string, CloudFailureCode> = {
  'origin-denied': 'NET-FAILED', 'not-found': 'SAVE-NOT-FOUND', 'update-required': 'APP-OUTDATED',
  'too-large': 'SAVE-TOO-LARGE', 'create-limit': 'CREATE-LIMIT', disabled: 'SRV-DISABLED',
};

export class CloudError extends Error {
  declare failure: CloudFailureCode;
  // The server's own code; undefined when no valid answer arrived.
  declare reply?: string;
  declare meta?: CloudMeta;
  // A network failure or 5xx: the request may be repeated, and may have been carried out.
  declare transient: boolean;
  constructor(failure: CloudFailureCode, { reply, meta, transient = false }: {
    reply?: string, meta?: CloudMeta, transient?: boolean } = {}) {
    super(failure);
    this.name = 'CloudError';
    this.failure = failure;
    this.reply = reply;
    this.meta = meta;
    this.transient = transient;
  }
}

export const online = () => navigator.onLine !== false;

// crypto.randomUUID needs a secure context, which a development server on the local network lacks.
export const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)),
  (byte) => byte.toString(16).padStart(2, '0')).join('');

export function encodeFrame(head: object, data?: Bytes): Bytes {
  const json = new TextEncoder().encode(JSON.stringify(head));
  const frame = new Uint8Array(4 + json.length + (data?.length ?? 0));
  if (frame.length > maxFrameBytes) throw new CloudError('SAVE-TOO-LARGE');
  new DataView(frame.buffer).setUint32(0, json.length);
  frame.set(json, 4);
  if (data) frame.set(data, 4 + json.length);
  return frame;
}

const invalidReply = () => new CloudError('SRV-BUSY', { transient: true });

function validMeta(meta): meta is CloudMeta {
  return Boolean(meta) && Number.isSafeInteger(meta.version) && Number.isSafeInteger(meta.ops) &&
    typeof meta.device === 'string' && Number.isSafeInteger(meta.serverNow);
}

function readReply(response: Response, buffer: Bytes, binary: boolean) {
  let head;
  let data: Bytes | undefined;
  try {
    let json = buffer;
    if (binary && response.ok) {
      const length = new DataView(buffer.buffer).getUint32(0);
      if (length > buffer.length - 4) throw invalidReply();
      json = buffer.slice(4, 4 + length);
      data = buffer.slice(4 + length);
    }
    head = JSON.parse(new TextDecoder().decode(json));
  } catch { throw invalidReply(); }
  if (response.ok && head?.ok === true) {
    if (['meta', 'before'].some((key) => head[key] !== undefined && !validMeta(head[key]))) throw invalidReply();
    return { ...head, data };
  }
  if (head?.ok !== false || typeof head.code !== 'string') throw invalidReply();
  throw new CloudError(failures[head.code] ?? 'SRV-BUSY', {
    reply: head.code, meta: validMeta(head.meta) ? head.meta : undefined, transient: response.status >= 500,
  });
}

export function createCloudRequest(root = '') {
  const base = root.replace(/\/+$/, '');
  return async function request(path: string, frame: Bytes, { code, keepalive = false, binary = false }: {
    code?: string, keepalive?: boolean, binary?: boolean } = {}) {
    if (!online()) throw new CloudError('NET-OFFLINE');
    const controller = new AbortController();
    let timedOut = false;
    // Covers the whole answer, body included.
    const timer = setTimeout(() => { timedOut = true; controller.abort(); }, requestTimeoutMs);
    let response: Response;
    let buffer: Bytes;
    try {
      response = await fetch(`${base}/api/${path}`, {
        method: 'POST', body: frame, keepalive, cache: 'no-store', credentials: 'omit', signal: controller.signal,
        headers: { 'Content-Type': 'application/octet-stream', ...(code && { Authorization: `Bearer ${code}` }) },
      });
      buffer = new Uint8Array(await response.arrayBuffer());
    } catch {
      if (timedOut) throw new CloudError('NET-TIMEOUT', { transient: true });
      if (!online()) throw new CloudError('NET-OFFLINE');
      throw new CloudError('NET-FAILED', { transient: true });
    } finally { clearTimeout(timer); }
    return readReply(response, buffer, binary);
  };
}

const convertBytes = async (data: Bytes | string, stream: CompressionStream | DecompressionStream) =>
  new Response(new Blob([data]).stream().pipeThrough(stream));

// `seen` maps each device to its last upload contained in this save. A device whose upload was never
// answered finds out from it whether the upload arrived, even after another device continued from there.
export async function packWorld(world, environment: string, seen: Record<string, string>): Promise<Bytes> {
  const text = JSON.stringify({ format: packetFormat, formatVersion: packetFormatVersion,
    schemaVersion: worldSchemaVersion, environment, record: storedWorldRecord(world), seen });
  return new Uint8Array(await (await convertBytes(text, new CompressionStream('gzip'))).arrayBuffer());
}

export async function unpackWorld(data: Bytes, environment: string) {
  try {
    const packet = JSON.parse(await (await convertBytes(data, new DecompressionStream('gzip'))).text());
    if (packet.format !== packetFormat || packet.formatVersion !== packetFormatVersion ||
        packet.schemaVersion !== worldSchemaVersion || packet.environment !== environment) throw new Error('Unknown packet');
    const seen: Record<string, string> = packet.seen && typeof packet.seen === 'object' ? packet.seen : {};
    return { world: decodeWorldRecord(packet.record) as any, seen };
  } catch { throw new CloudError('SAVE-BROKEN'); }
}

export const summarize = (world, at?: number): CloudSummary => ({
  coins: String(world.coins), runs: world.completedRuns, unlocked: world.unlocked.length,
  ...(at !== undefined && { at }),
});

export function readSummary(summary): CloudSaveSide {
  if (!summary || !/^\d+$/.test(summary.coins) || !Number.isSafeInteger(summary.runs) ||
      !Number.isSafeInteger(summary.unlocked)) throw new CloudError('SRV-BUSY');
  return { at: Number.isSafeInteger(summary.at) ? summary.at : undefined,
    coins: BigInt(summary.coins), runs: summary.runs, unlocked: summary.unlocked };
}

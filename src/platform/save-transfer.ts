import catalog from '../content/game-data.json' with { type: 'json' };
import { worldSchemaVersion } from '../game/world.ts';
import { t } from '../i18n/index.ts';
import { decodeWorldRecord, encodeWorldRecord } from './world-save.ts';

const format = 'idle-farm-save';
const formatVersion = 2;
const gameVersion = catalog.version;
const balanceVersion = catalog.balanceVersion;
export const saveFormatMessage = () => t('save.error.formatMismatch');

export function saveTransferError(message, cause?, code?) {
  const error: any = new Error(message, { cause });
  error.userMessage = message;
  if (code) error.code = code;
  return error;
}

export function createSaveTransfer({ development = false, browser = window as any } = {}) {
  const environment = development ? 'development' : 'production';
  const candidates = new WeakMap();
  const clipboard = () => browser.navigator?.clipboard;

  function decode(text) {
    let packet;
    try { packet = JSON.parse(text.replace(/^﻿/, '')); }
    catch (cause) { throw saveTransferError(t('save.error.invalidJson'), cause, 'import-invalid-json'); }
    if (!packet || typeof packet !== 'object' || Array.isArray(packet) || packet.format !== format) {
      throw saveTransferError(t('save.error.invalidFormat'), undefined, 'import-invalid-format');
    }
    if (packet.formatVersion !== formatVersion || packet.schemaVersion !== worldSchemaVersion) {
      throw saveTransferError(saveFormatMessage(), undefined, 'import-version-mismatch');
    }
    if (packet.environment !== environment) {
      throw saveTransferError(t('save.error.environmentMismatch'), undefined, 'import-environment-mismatch');
    }
    if (!packet.record || typeof packet.record !== 'object' || Array.isArray(packet.record)) {
      throw saveTransferError(t('save.error.corruptRecord'), undefined, 'import-corrupt-record');
    }
    try {
      return { packet, world: decodeWorldRecord(packet.record) };
    } catch (cause) {
      if (cause.code === 'unsupported-version') {
        throw saveTransferError(saveFormatMessage(), cause, 'import-version-mismatch');
      }
      throw saveTransferError(t('save.error.corruptRecord'), cause, 'import-corrupt-record');
    }
  }

  function inspectSave(text) {
    if (typeof text !== 'string' || !text.trim()) {
      throw saveTransferError(t('save.error.emptyText'), undefined, 'import-empty');
    }
    const { packet, world } = decode(text);
    const candidate = {
      world,
      version: typeof packet.gameVersion === 'string' && packet.gameVersion ? packet.gameVersion : t('save.unknownVersion'),
      balanceVersion: typeof packet.balanceVersion === 'string' ? packet.balanceVersion : '',
      summary: {
        coins: world.coins, researchPoints: world.researchPoints,
        facilities: Object.values(world.facilities).reduce((total: number, entries: any) => total + entries.length, 0),
        unlocked: world.unlocked.length, completedRuns: world.completedRuns,
        clockMs: world.clockMs, environment,
      },
    };
    candidates.set(candidate, text);
    return candidate;
  }

  function resolveCandidate(candidate) {
    const text = candidate && candidates.get(candidate);
    if (!text) throw saveTransferError(t('save.error.candidateExpired'));
    return decode(text).world;
  }

  function exportWorld(world) {
    let text;
    try {
      text = JSON.stringify({
        format, formatVersion, gameVersion, balanceVersion, schemaVersion: worldSchemaVersion, environment,
        record: encodeWorldRecord(world),
      });
    } catch (cause) { throw saveTransferError(t('save.error.packFailed'), cause); }
    return {
      filename: `idle-farm-${gameVersion}-${environment}-${new Date().toISOString().replaceAll(':', '-')}.json`,
      text,
    };
  }

  async function readImportFile(file) {
    if (!file || file.size === 0) {
      throw saveTransferError(t('save.error.emptyFile'), undefined, 'import-empty');
    }
    try {
      let text;
      if (typeof file.text === 'function') text = await file.text();
      else if (typeof browser.FileReader === 'function') {
        text = await new Promise((resolve, reject) => {
          const reader = new browser.FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(reader.error);
          reader.onabort = () => reject(new Error('File reading cancelled'));
          reader.readAsText(file, 'UTF-8');
        });
      } else {
        throw saveTransferError(t('save.error.readUnsupported'), undefined, 'import-read-unsupported');
      }
      if (typeof text !== 'string' || !text.trim()) {
        throw saveTransferError(t('save.error.emptyFile'), undefined, 'import-empty');
      }
      return text;
    } catch (cause) {
      if (cause?.userMessage) throw cause;
      throw saveTransferError(t('save.error.readFailed'), cause, 'import-read-failed');
    }
  }

  async function captureImport() {
    if (typeof browser.showOpenFilePicker !== 'function') {
      throw saveTransferError(t('save.error.pickerUnsupported'),
        undefined, 'import-picker-unsupported');
    }
    let handle;
    try {
      [handle] = await browser.showOpenFilePicker({
        multiple: false,
        types: [{ description: t('save.fileType'), accept: { 'application/json': ['.json'] } }],
      });
    } catch (cause) {
      // 空结果只表示未取得文件，不据此判定用户取消了选择。
      if (cause?.name === 'AbortError') return null;
      if (cause?.name === 'NotAllowedError' || cause?.name === 'SecurityError') {
        throw saveTransferError(t('save.error.pickerDenied'),
          cause, 'import-picker-denied');
      }
      throw saveTransferError(t('save.error.pickerFailed'), cause, 'import-picker-failed');
    }
    if (!handle) return null;
    let file;
    try { file = await handle.getFile(); }
    catch (cause) {
      throw saveTransferError(t('save.error.readDenied'), cause, 'import-read-denied');
    }
    return readImportFile(file);
  }

  async function readClipboard() {
    try {
      if (!clipboard()?.readText) throw new Error('Clipboard unavailable');
      return await clipboard().readText();
    } catch (cause) { throw saveTransferError(t('save.error.clipboardRead'), cause); }
  }

  async function copyText(text) {
    try {
      if (!clipboard()?.writeText) throw new Error('Clipboard unavailable');
      await clipboard().writeText(text);
    } catch (cause) { throw saveTransferError(t('save.error.copyFailed'), cause); }
  }

  async function download({ filename, text }) {
    let url;
    try {
      url = browser.URL.createObjectURL(new Blob([text], { type: 'application/json;charset=utf-8' }));
      const link = browser.document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
    } catch (cause) { throw saveTransferError(t('save.error.downloadFailed'), cause); }
    finally { if (url) browser.setTimeout(() => browser.URL.revokeObjectURL(url), 60000); }
  }

  return {
    version: gameVersion, environment, inspectSave, resolveCandidate, exportWorld,
    captureImport, readImportFile, readClipboard, copyText, download,
  };
}

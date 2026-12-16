// 多语言核心：语言判定、语言包按需加载、词条取值与切换通知。
// 只依赖动态 import 与可选的 localStorage／navigator，Node 环境下同样可用。

export const fallbackLocale = 'zh-CN';
// 已支持语言。nativeName 为该语言的自称名（不进语言包）。
// matches 为该语言包覆盖的 BCP 47 标签：浏览器语言候选与某个 match 相等，或以「match + '-'」开头时命中
// （比较前 trim、'_' 换为 '-'、不区分大小写）；同一候选命中多个 match 时取最长者（最具体者）。
// 浏览器语言候选按顺序逐个尝试，先命中先用；全部无命中时使用 fallbackLocale。
// 新增语言时只需在此加一项，并在 loaders 加一项同 code 的动态入口。
export const locales = [
  { code: 'zh-CN', nativeName: '简体中文', matches: ['zh-CN', 'zh-SG', 'zh-Hans', 'zh'] },
  { code: 'zh-TW', nativeName: '繁體中文', matches: ['zh-Hant', 'zh-TW', 'zh-HK', 'zh-MO'] },
  { code: 'en-US', nativeName: 'English', matches: ['en'] },
  { code: 'ja-JP', nativeName: '日本語', matches: ['ja'] },
  { code: 'vi-VN', nativeName: 'Tiếng Việt', matches: ['vi'] },
  { code: 'pt-BR', nativeName: 'Português (Brasil)', matches: ['pt'] },
  { code: 'hi-IN', nativeName: 'हिन्दी', matches: ['hi'] },
  { code: 'es-ES', nativeName: 'Español', matches: ['es'] },
  { code: 'tr-TR', nativeName: 'Türkçe', matches: ['tr'] },
  { code: 'de-DE', nativeName: 'Deutsch', matches: ['de'] },
  { code: 'fr-FR', nativeName: 'Français', matches: ['fr'] },
  { code: 'ko-KR', nativeName: '한국어', matches: ['ko'] },
];

const storageKey = 'idle-farm:locale';
// 每种语言一个动态入口，构建后各自成块，主包不含语言文本。
const loaders = {
  'zh-CN': () => import('../locales/zh-CN/index.ts'),
  'zh-TW': () => import('../locales/zh-TW/index.ts'),
  'en-US': () => import('../locales/en-US/index.ts'),
  'ja-JP': () => import('../locales/ja-JP/index.ts'),
  'vi-VN': () => import('../locales/vi-VN/index.ts'),
  'pt-BR': () => import('../locales/pt-BR/index.ts'),
  'hi-IN': () => import('../locales/hi-IN/index.ts'),
  'es-ES': () => import('../locales/es-ES/index.ts'),
  'tr-TR': () => import('../locales/tr-TR/index.ts'),
  'de-DE': () => import('../locales/de-DE/index.ts'),
  'fr-FR': () => import('../locales/fr-FR/index.ts'),
  'ko-KR': () => import('../locales/ko-KR/index.ts'),
};

const packs = new Map();
const listeners = new Set<any>();
const warned = new Set();
let current = fallbackLocale;
let storage;
let pending;

function developmentMode() {
  try { return Boolean(import.meta.env?.DEV); } catch { return false; }
}

function warnOnce(key, reason) {
  if (!developmentMode() || warned.has(key)) return;
  warned.add(key);
  console.warn(`[i18n] ${reason}: ${key}`);
}

function supported(code) {
  return typeof code === 'string' && locales.some((entry) => entry.code === code);
}

function matchLocale(tag) {
  if (typeof tag !== 'string' || !tag) return undefined;
  const candidate = tag.trim().replaceAll('_', '-').toLowerCase();
  if (!candidate) return undefined;
  let best;
  let bestLength = 0;
  for (const { code, matches } of locales) {
    for (const match of matches) {
      const pattern = match.toLowerCase();
      const hit = candidate === pattern || candidate.startsWith(pattern + '-');
      if (hit && pattern.length > bestLength) {
        best = code;
        bestLength = pattern.length;
      }
    }
  }
  return best;
}

export function resolveLocale(candidates) {
  const list = Array.isArray(candidates) ? candidates : candidates == null ? [] : [candidates];
  for (const tag of list) {
    const code = matchLocale(tag);
    if (code) return code;
  }
  return fallbackLocale;
}

function readStored() {
  try {
    const value = storage?.getItem(storageKey);
    return supported(value) ? value : undefined;
  } catch { return undefined; }
}

function writeStored(code) {
  try { storage?.setItem(storageKey, code); } catch { /* 写入失败时下次按首次判定处理 */ }
}

async function loadPack(code) {
  if (packs.has(code)) return packs.get(code);
  const module = await loaders[code]();
  const pack = module.default;
  packs.set(code, pack);
  return pack;
}

async function loadWithFallback(code) {
  await Promise.all([loadPack(code), code === fallbackLocale ? undefined : loadPack(fallbackLocale)]);
}

function browserLanguages(env) {
  if (Object.hasOwn(env, 'languages')) {
    const value = env.languages;
    if (Array.isArray(value) && value.length) return value;
    if (typeof value === 'string') return [value];
  }
  const navigator = globalThis.navigator;
  if (Array.isArray(navigator?.languages) && navigator.languages.length) return [...navigator.languages];
  return navigator?.language ? [navigator.language] : [];
}

export async function initI18n(env: any = {}) {
  try { storage = Object.hasOwn(env, 'storage') ? env.storage : globalThis.localStorage; }
  catch { storage = undefined; }
  const code = readStored() ?? resolveLocale(browserLanguages(env));
  try {
    await loadWithFallback(code);
    current = code;
  } catch (error) {
    if (code === fallbackLocale) throw error;
    await loadPack(fallbackLocale);
    current = fallbackLocale;
  }
  return current;
}

export async function setLocale(code) {
  if (!supported(code)) throw new Error(`Unsupported locale: ${code}`);
  if (code === current && packs.has(code)) {
    pending = undefined;
    writeStored(code);
    return current;
  }
  const request = pending = loadWithFallback(code);
  try {
    await request;
  } catch (error) {
    if (pending !== request) return current;
    pending = undefined;
    throw error;
  }
  // 只采用最后一次请求的结果。
  if (pending !== request) return current;
  pending = undefined;
  current = code;
  writeStored(code);
  for (const listener of [...listeners]) {
    try { listener(code); } catch (error) { console.error(error); }
  }
  return current;
}

export function getLocale() {
  return current;
}

function lookup(code, key) {
  let node = packs.get(code)?.messages;
  for (const part of key.split('.')) {
    if (node == null || typeof node !== 'object' || !Object.hasOwn(node, part)) return undefined;
    node = node[part];
  }
  return node;
}

function find(key) {
  if (typeof key !== 'string' || !key) return undefined;
  const value = lookup(current, key);
  if (value !== undefined) return value;
  return current === fallbackLocale ? undefined : lookup(fallbackLocale, key);
}

function format(text, params) {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    Object.hasOwn(params, name) ? String(params[name]) : match);
}

export function t(key, params?) {
  const value = find(key);
  if (typeof value === 'string') return format(value, params);
  if (value === undefined) warnOnce(key, 'missing text');
  else warnOnce(key, 'text is not a string');
  return String(key);
}

export function tList(key) {
  const value = find(key);
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.filter((entry) => typeof entry === 'string');
  if (value === undefined) warnOnce(key, 'missing text');
  else warnOnce(key, 'text is not a string list');
  return [String(key)];
}

export function hasText(key) {
  const value = find(key);
  return typeof value === 'string' || Array.isArray(value);
}

export function onLocaleChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function localeTypography() {
  const meta = packs.get(current)?.meta ?? packs.get(fallbackLocale)?.meta;
  return {
    fontFamily: meta?.fontFamily ?? 'system-ui, sans-serif',
    lineBreak: meta?.lineBreak === 'word' ? 'word' : 'cjk',
  };
}

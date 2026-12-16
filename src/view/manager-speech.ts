import { getLocale, localeTypography } from '../i18n/index.ts';

const glyphIntervalMs = 45;
const readTimeMs = 3000;
// Grapheme splitting has no language tailoring, so the original 'zh' segmenter is kept for every language.
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh', { granularity: 'grapheme' }) : null;
const wordSegmenters = new Map();
const openingMarks = '（【《「『';
const closingMarks = '，。！？；、：…）】》」』,.!?';

function wordSegmenter(locale) {
  if (typeof Intl.Segmenter !== 'function') return null;
  if (!wordSegmenters.has(locale)) wordSegmenters.set(locale, new Intl.Segmenter(locale, { granularity: 'word' }));
  return wordSegmenters.get(locale);
}

function speechGlyphs(text, emphasis) {
  const ranges = [];
  for (const term of emphasis) {
    if (!term) continue;
    for (let start = text.indexOf(term); start !== -1; start = text.indexOf(term, start + term.length)) {
      ranges.push([start, start + term.length]);
    }
  }
  let offset = 0;
  const segments = segmenter?.segment(text) ?? Array.from(text, (segment: any) => {
    const index = offset;
    offset += segment.length;
    return { segment, index };
  });
  return Array.from(segments, ({ segment, index }, order) => ({
    text: segment, order,
    red: ranges.some(([start, end]) => index >= start && index < end),
  }));
}

// Read hold after a line has typed out in full.
export const managerSpeechReadMs = readTimeMs;

// Time a line takes to type out in full, before its read hold.
export function managerSpeechTypingMs({ text, emphasis = [] }) {
  return speechGlyphs(text, emphasis).length * glyphIntervalMs;
}

export function createManagerSpeechQueue(role, gender) {
  let base;
  let reply;
  let active;
  let lastTick;
  let changed = false;

  function lineKey({ text, expression = 'smile', emphasis = [] }) {
    return JSON.stringify([text, expression, emphasis]);
  }

  function entry({ text, expression = 'smile', emphasis = [], priority }, defaultPriority) {
    return {
      key: lineKey({ text, expression, emphasis }),
      line: { text, expression, emphasis, priority: priority ?? defaultPriority, glyphs: speechGlyphs(text, emphasis) },
      shown: 0, typedMs: 0, holdMs: 0,
    };
  }

  function activate(next) {
    if (active === next) return;
    // A sentence reached through another line starts a fresh telling. Pausing or
    // rebuilding its mount never changes the active entry, so it keeps progress.
    if (next) {
      next.shown = 0;
      next.typedMs = 0;
      next.holdMs = 0;
    }
    active = next;
    lastTick = undefined;
    changed = true;
  }

  function chooseActive() {
    activate(reply && (!base || reply.line.priority >= base.line.priority) ? reply : base);
  }

  // `complete` shows the whole reply at once: it skips typing (so no typing sound).
  // With `endsAt` the reply is timed by real time from `startsAt`: typing position follows the
  // clock whether or not it is visible, and the reply ends at `endsAt` even while hidden.
  // Without `endsAt` it types and holds only while visible.
  function enqueue(line, { complete = false, startsAt, endsAt }: any = {}) {
    reply = entry(line, 3);
    if (endsAt !== undefined) Object.assign(reply, { complete, startsAt, endsAt, silentNext: false });
    chooseActive();
    if (complete && active === reply) reply.shown = reply.line.glyphs.length;
  }

  function offer(line) {
    if (line && lineKey(line) === base?.key) {
      // Priority can change without restarting the same sentence.
      base.line.priority = line.priority ?? 0;
      chooseActive();
      return;
    }
    base = line ? entry(line, 0) : undefined;
    chooseActive();
  }

  function select(line) {
    reply = undefined;
    base = line ? entry(line, 0) : undefined;
    activate(base);
  }

  return {
    role, gender, offer, enqueue, select,
    get line() { return active?.line; },
    get replying() { return Boolean(reply); },
    get shown() { return active?.shown ?? 0; },
    pause() { lastTick = undefined; },
    update(now, visible) {
      // A timed reply ends at its deadline whether or not it is on screen.
      if (reply?.endsAt !== undefined && now >= reply.endsAt) {
        reply = undefined;
        chooseActive();
        lastTick = visible ? now : undefined;
        changed = false;
        return { changed: true, audible: false };
      }
      if (!visible) {
        lastTick = undefined;
        // The first visible frame after hiding jumps to the clock's position without sound.
        if (active?.endsAt !== undefined) active.silentNext = true;
        return;
      }
      const elapsed = lastTick === undefined ? 0 : Math.max(0, now - lastTick);
      lastTick = now;
      if (changed) {
        changed = false;
        return { changed: true, audible: false };
      }
      if (!active) return;
      if (active.endsAt !== undefined) {
        const length = active.line.glyphs.length;
        const next = active.complete ? length
          : Math.min(length, Math.max(0, Math.floor((now - active.startsAt) / glyphIntervalMs)));
        const silent = active.silentNext;
        active.silentNext = false;
        if (next <= active.shown) return;
        const audible = !silent && active.line.glyphs.slice(active.shown, next)
          .some(({ text, order }) => order % 3 === 0 && /\S/u.test(text));
        active.shown = next;
        return { changed: false, audible };
      }
      if (active.shown === active.line.glyphs.length) {
        active.holdMs = Math.min(readTimeMs, active.holdMs + elapsed);
        if (active.holdMs < readTimeMs || active !== reply) return;
        reply = undefined;
        chooseActive();
        // The restored sentence starts measuring visible time at this tick.
        lastTick = now;
        changed = false;
        return { changed: true, audible: false };
      }
      active.typedMs += elapsed;
      const next = Math.min(active.line.glyphs.length, Math.floor(active.typedMs / glyphIntervalMs));
      if (active.shown === next) return;
      const audible = active.line.glyphs.slice(active.shown, next)
        .some(({ text, order }) => order % 3 === 0 && /\S/u.test(text));
      active.shown = next;
      return { changed: false, audible };
    },
  };
}

function groupForLineBreak(glyphs) {
  const tokens = [];
  let beginning = [];
  for (const glyph of glyphs) {
    if (openingMarks.includes(glyph.text)) beginning.push(glyph);
    // After an opening mark, a closing mark starts the new token with it instead of
    // jumping back onto the previous token ahead of the opening mark.
    else if (tokens.length && !beginning.length && closingMarks.includes(glyph.text)) tokens.at(-1).push(glyph);
    else {
      tokens.push([...beginning, glyph]);
      beginning = [];
    }
  }
  if (beginning.length) tokens.push(beginning);
  return tokens;
}

// 'word' line breaking: one token per word of the current language; opening marks join the next word and
// closing marks the previous one, as in groupForLineBreak.
function groupWordsForLineBreak(glyphs) {
  const segments: any = wordSegmenter(getLocale())?.segment(glyphs.map((glyph) => glyph.text).join(''));
  if (!segments) return glyphs.map((glyph) => [glyph]);
  const tokens = [];
  let beginning = [];
  let index = 0;
  let offset = 0;
  for (const { segment } of segments) {
    const end = offset + segment.length;
    const word = [];
    while (index < glyphs.length && offset < end) {
      word.push(glyphs[index]);
      offset += glyphs[index].text.length;
      index += 1;
    }
    if (!word.length) continue;
    const marks: any[] = Array.from(segment);
    if (marks.every((mark) => openingMarks.includes(mark))) beginning.push(...word);
    else if (tokens.length && !beginning.length && marks.every((mark) => closingMarks.includes(mark))) tokens.at(-1).push(...word);
    else {
      tokens.push([...beginning, ...word]);
      beginning = [];
    }
  }
  if (index < glyphs.length) tokens.push([...beginning, ...glyphs.slice(index)]);
  else if (beginning.length) tokens.push(beginning);
  return tokens;
}

// An inline icon glyph (one carrying an item `icon` ID) stays on the line of the token after it.
// Lines without icons keep their tokens unchanged.
function joinIconTokens(tokens) {
  const joined = [];
  let pending;
  for (const token of tokens) {
    const current = pending ? [...pending, ...token] : token;
    pending = current.at(-1)?.icon ? current : undefined;
    if (!pending) joined.push(current);
  }
  if (pending) joined.push(pending);
  return joined;
}

// A word wider than the line is broken glyph by glyph; no ellipsis.
function splitWideWords(tokens, width, size, measure) {
  return tokens.flatMap((token) => token.length > 1 && measure(token.map((glyph) => glyph.text).join(''), size).width > width
    ? token.map((glyph) => [glyph]) : [token]);
}

const overflowWarnings = new Set();

// Development builds report each text that still overflows at the smallest size once, for revising the language pack.
function warnOverflow(text, width) {
  if (!import.meta.env?.DEV || overflowWarnings.has(text)) return;
  overflowWarnings.add(text);
  console.warn('[i18n] manager speech overflows at the minimum font size', { text, width });
}

export function fitManagerSpeech(glyphs, width, height, preferredSize, measure, maxLines = 3) {
  const wordBreak = localeTypography().lineBreak === 'word';
  const grouped = joinIconTokens(wordBreak ? groupWordsForLineBreak(glyphs) : groupForLineBreak(glyphs));
  // Smallest size: 25% of the preferred size (docs/i18n.md); at that size the text is shown whole even if it overflows.
  const minimumSize = Math.max(1, Math.ceil(preferredSize * 0.25));
  for (let size = preferredSize; size >= minimumSize; size -= 1) {
    const tokens = wordBreak ? splitWideWords(grouped, width, size, measure) : grouped;
    const lines = [[]];
    let text = '';
    for (const token of tokens) {
      const next = token.map((glyph) => glyph.text).join('');
      if (text && measure(text + next, size).width > width) {
        const first = next.trimStart() ? token : [];
        lines.push([...first]);
        text = first.length ? next : '';
      } else {
        lines.at(-1).push(...token);
        text += next;
      }
    }
    const lineText = lines.map((line) => line.map((glyph) => glyph.text).join('').trimEnd());
    const fits = lines.length <= maxLines && measure(lineText.join('\n'), size).height <= height;
    if (fits || size === minimumSize) {
      if (!fits) warnOverflow(lineText.join(''), width);
      return { lines, lineText, size };
    }
  }
}

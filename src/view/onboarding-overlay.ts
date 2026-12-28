import { CanvasTextMetrics, Container, Graphics, Rectangle, Sprite, Texture, TextStyle } from '../gl-ui/index.ts';
import managerPortraits from '../content/manager-portraits.json' with { type: 'json' };
import { localeTypography } from '../i18n/index.ts';
import { createManagerSpeechQueue, fitManagerSpeech } from './manager-speech.ts';

// Shared by the new-estate introduction and the task page's explanations: a manager rises
// from the bottom of the dialogue area and types fixed lines in a bubble above the head.
const riseMs = 400;
// The same typing pace and typing-sound rhythm as manager banners (manager-speech.ts).
const glyphIntervalMs = 45;
const bounceMs = 900;

// Keep the opening speaker's height for all rising portraits, including the night robot.
// Only the widest ink (including props) can limit the group's scale in a narrow safe area.
const referenceArt = managerPortraits.tasks.female;
const widestInkAspect = Math.max(...Object.values(managerPortraits).flatMap((pair) =>
  Object.values(pair).map((art) => (art.inkRight - art.inkLeft) / art.height)));
// Wish and lesson buttons disappear mid-speech. Reserve their space for sizing the portrait
// through that transition, remeasuring at the current bubble width on rotation.
const speakerExtras = new WeakMap<object, (width: number) => number>();

const quotedTerms = (text) => [...new Set(Array.from(text.matchAll(/「([^」]+)」/g), (match) => match[1]))];
const easeOut = (value) => 1 - (1 - value) ** 3;
const easeIn = (value) => value ** 3;

// Time-based state, kept outside display objects so page rebuilds keep the telling's progress.
// `lines` holds strings (「」 terms in red) or { text, emphasis } entries with their own red terms;
// an entry may add { icons, iconMark } for inline icons (see load()).
const speechTexts = (lines) => (lines ?? []).map((line) => (typeof line === 'string' ? { text: line } : line))
  .filter((line) => typeof line?.text === 'string' && line.text);

export function createOnboardingSpeech({ role = 'tasks', gender, lines }) {
  let texts = speechTexts(lines);
  // The banner queue supplies glyph segmentation and the 「」 red emphasis ranges.
  const queue = createManagerSpeechQueue(role, gender);
  let index = 0;
  let phase = texts.length ? 'enter' : 'gone';
  let phaseMs = 0;
  let lastTick;
  let line;
  let shown = 0;
  let typedMs = 0;
  let lineChanged = false;
  let revealPending = false;

  function load() {
    const { text, emphasis, icons, iconMark } = texts[index];
    queue.select({ text, expression: 'smile', emphasis: Array.isArray(emphasis) ? emphasis : quotedTerms(text) });
    line = queue.line;
    // Optional inline icons: each `iconMark` glyph, in order, carries the next ID of `icons`. The
    // glyph keeps its text, so line fitting measures its width; the caption draws the icon there.
    if (iconMark && icons?.length) {
      let next = 0;
      for (const glyph of line.glyphs) {
        if (glyph.text === iconMark && next < icons.length) glyph.icon = icons[next++];
      }
    }
    shown = 0;
    typedMs = 0;
    lineChanged = true;
  }
  if (texts.length) load();

  return {
    role, gender,
    get phase() { return phase; },
    get line() { return line; },
    get shown() { return shown; },
    get finished() { return phase === 'gone'; },
    // The last line is typed in full: a question's buttons may show.
    get told() { return phase === 'speak' && index + 1 >= texts.length && shown >= line.glyphs.length; },
    get last() { return index + 1 >= texts.length; },
    // 0 = below the canvas, 1 = fully risen.
    get figure() {
      const progress = Math.min(1, phaseMs / riseMs);
      if (phase === 'enter') return easeOut(progress);
      if (phase === 'leave') return 1 - easeIn(progress);
      return phase === 'gone' ? 0 : 1;
    },
    // Typing: complete the sentence. Complete: the next sentence, or leave after the last.
    tap() {
      if (phase !== 'speak') return false;
      if (shown < line.glyphs.length) {
        shown = line.glyphs.length;
        typedMs = shown * glyphIntervalMs;
        revealPending = true;
      } else if (index + 1 < texts.length) {
        index += 1;
        load();
      } else {
        phase = 'leave';
        phaseMs = 0;
        lastTick = undefined;
      }
      return true;
    },
    // Continues the same telling with new lines in place: a speaking manager stays risen and
    // types the first new line; one still rising types it once risen. No lines: it leaves.
    say(next) {
      texts = speechTexts(next);
      index = 0;
      if (!texts.length) {
        if (phase !== 'gone' && phase !== 'leave') {
          phase = 'leave';
          phaseMs = 0;
          lastTick = undefined;
        }
        return;
      }
      load();
      if (phase === 'leave' || phase === 'gone') {
        phase = 'enter';
        phaseMs = 0;
        lastTick = undefined;
      }
    },
    pause() { lastTick = undefined; },
    update(now) {
      const elapsed = lastTick === undefined ? 0 : Math.max(0, now - lastTick);
      lastTick = now;
      const result = { motion: false, lineChanged: false, reveal: false, audible: false, finished: false };
      if (phase === 'enter' || phase === 'leave') {
        phaseMs += elapsed;
        result.motion = true;
        if (phaseMs >= riseMs) {
          if (phase === 'enter') {
            phase = 'speak';
            phaseMs = 0;
            lineChanged = true;
          } else {
            phase = 'gone';
            result.finished = true;
            return result;
          }
        }
      }
      if (phase !== 'speak') return result;
      if (lineChanged) {
        lineChanged = false;
        revealPending = false;
        result.lineChanged = true;
        return result;
      }
      if (shown < line.glyphs.length) {
        typedMs += elapsed;
        const next = Math.min(line.glyphs.length, Math.floor(typedMs / glyphIntervalMs));
        if (next !== shown) {
          result.audible = line.glyphs.slice(shown, next).some(({ text, order }) => order % 3 === 0 && /\S/u.test(text));
          shown = next;
          result.reveal = true;
        }
      }
      if (revealPending) {
        revealPending = false;
        result.reveal = true;
      }
      return result;
    },
  };
}

// The small bubble beside a lit ring (guided play): one line that starts typing at once (no
// rise), at the manager typing pace and typing-sound rhythm. Taps never change it, so the ring
// can be tapped while it types; once typed in full it stays. 「」 terms show in red.
export function createGuideTip({ role = 'tasks', gender, text }: any) {
  let line;
  if (typeof text === 'string' && text) {
    // The banner queue supplies glyph segmentation and the 「」 red emphasis ranges.
    const queue = createManagerSpeechQueue(role, gender);
    queue.select({ text, expression: 'smile', emphasis: quotedTerms(text) });
    line = queue.line;
  }
  let shown = 0;
  let typedMs = 0;
  let lastTick;
  return {
    role, gender,
    get line() { return line; },
    get shown() { return shown; },
    get typed() { return !line || shown >= line.glyphs.length; },
    pause() { lastTick = undefined; },
    update(now) {
      const elapsed = lastTick === undefined ? 0 : Math.max(0, now - lastTick);
      lastTick = now;
      const result = { reveal: false, audible: false };
      if (!line || shown >= line.glyphs.length) return result;
      typedMs += elapsed;
      const next = Math.min(line.glyphs.length, Math.floor(typedMs / glyphIntervalMs));
      if (next !== shown) {
        result.audible = line.glyphs.slice(shown, next).some(({ text: glyph, order }) => order % 3 === 0 && /\S/u.test(glyph));
        shown = next;
        result.reveal = true;
      }
      return result;
    },
  };
}

// Small-bubble geometry (logical pixels): 14px words in at most 2 lines; the portrait is as tall
// as the two-line text area. The bubble, portrait included, is at most 240 wide.
const tipFontSize = 14;
const tipTextHeight = Math.ceil(tipFontSize * 1.36) * 2 + 2;
const tipPadX = 10;
const tipPadY = 7;
const tipAvatarGap = 8;
const tipMaxWidth = 240;
// Clearance around the ring and the arrow (and the dialog in `avoid`), and the side margin to the
// safe area's left and right edges.
const tipClearance = 8;
const tipEdge = 6;

const expandRect = (r, by) => ({ left: r.left - by, top: r.top - by, right: r.right + by, bottom: r.bottom + by });
const rectsOverlap = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

// Places a w×h bubble by guided-play §6.3: the first position that stays clear of the forbidden
// zones (ring and arrow, each with 8px clearance; the arrowless rings in `others` likewise), out of
// `avoid`, and wholly inside `safe`.
function placeGuideTip({ w, h, safe, ring, arrow, arrowAbove, avoid, others = [] }) {
  const ringZone = expandRect(ring, tipClearance);
  const arrowZone = expandRect(arrow, tipClearance);
  const otherZones = others.map((other) => expandRect(other, tipClearance));
  const centerX = (ring.left + ring.right) / 2;
  const centerY = (ring.top + ring.bottom) / 2;
  const box = (x, y) => ({ left: x, top: y, right: x + w, bottom: y + h });
  const clampX = (x) => Math.max(safe.left + tipEdge, Math.min(safe.right - tipEdge - w, x));
  const clampY = (y) => Math.max(safe.top, Math.min(safe.bottom - h, y));
  const fits = (r) => r.left >= safe.left && r.right <= safe.right && r.top >= safe.top && r.bottom <= safe.bottom &&
    !rectsOverlap(r, ringZone) && !rectsOverlap(r, arrowZone) && !(avoid && rectsOverlap(r, avoid)) &&
    !otherZones.some((zone) => rectsOverlap(r, zone));
  // Above or below `from`, centered on the ring and clamped; past the dialog when it would overlap it.
  const vertical = (below, from) => {
    const x = clampX(centerX - w / 2);
    let y = below ? from : from - h;
    if (avoid && rectsOverlap(box(x, y), avoid)) y = below ? avoid.bottom + tipClearance : avoid.top - tipClearance - h;
    return box(x, y);
  };
  // Left or right of the ring, centered on it vertically and clamped; past the dialog likewise.
  const beside = (right) => {
    const y = clampY(centerY - h / 2);
    let x = right ? ringZone.right : ringZone.left - w;
    if (avoid && rectsOverlap(box(x, y), avoid)) x = right ? avoid.right + tipClearance : avoid.left - tipClearance - w;
    return box(x, y);
  };
  const candidates = [
    // 1. The ring's other side from the arrow.
    arrowAbove ? vertical(true, ringZone.bottom) : vertical(false, ringZone.top),
    // 2. The arrow's side, beyond the arrow: the arrow sits between the ring and the bubble.
    arrowAbove ? vertical(false, arrowZone.top) : vertical(true, arrowZone.bottom),
    // 3. Left of the ring, then right.
    beside(false),
    beside(true),
  ];
  const found = candidates.find(fits);
  if (found) return found;
  // 4. Centered at the top or the bottom of the safe area, whichever is farther from the ring's center.
  const x = safe.left + (safe.right - safe.left - w) / 2;
  const top = centerY - safe.top >= safe.bottom - centerY;
  return box(x, top ? safe.top : safe.bottom - h);
}

function bubblePath(g, x, y, width, height, tailX) {
  const right = x + width;
  const bottom = y + height;
  const radius = Math.min(10, height / 4);
  const halfBase = 7;
  return g.moveTo(x + radius, y).lineTo(right - radius, y).quadraticCurveTo(right, y, right, y + radius)
    .lineTo(right, bottom - radius).quadraticCurveTo(right, bottom, right - radius, bottom)
    .lineTo(tailX + halfBase, bottom).lineTo(tailX + 2, bottom + 11).lineTo(tailX - halfBase, bottom)
    .lineTo(x + radius, bottom).quadraticCurveTo(x, bottom, x, bottom - radius)
    .lineTo(x, y + radius).quadraticCurveTo(x, y, x + radius, y).closePath();
}

function arrowShape(g, fill, stroke) {
  // Points down with its tip at the origin.
  return g.poly([0, 0, -13, -15, -5, -15, -5, -32, 5, -32, 5, -15, 13, -15])
    .fill(fill).stroke({ color: stroke, width: 2, join: 'round' });
}

// One full-canvas layer that owns every tap while shown (single-canvas hit testing).
// `session` draws the rising manager; `spotlight` ({ left, top, right, bottom } in this
// layer's coordinates) leaves that area undimmed and points a bouncing arrow at it.
// Optional `extra` adds content inside the bubble below the words: `measure(width)` returns
// its height, and `draw(container, x, y, width, height)` fills an interactive container that
// shows together with the bubble. The bubble is sized for it from the start, unless `waiting` says it
// belongs to a later line: then only the portrait leaves room for it and keeps its size when it comes.
// Optional `tip` ({ state: createGuideTip(...), requestAvatar(mount), avatarAspect }) draws, when
// there is a spotlight and no session, a small bubble beside the ring: the speaker's portrait
// (cover-cropped to `avatarAspect` = height / width) on the left and `state.line` typed by `caption`
// on the right. It takes no input. Its place is computed on every mount (placeGuideTip), out of the
// `avoid` rectangle (the ring's dialog) and inside the safe area, which `insetBottom` also bounds.
// Optional `secondary` (rectangles like `spotlight`, used only with it) leaves more areas undimmed
// with the same ring but no arrow; the small bubble keeps clear of them too (guided play §6.3).
export function mountOnboardingOverlay(parent, {
  width, height, insetTop = 0, insetLeft = 0, insetRight = 0, insetBottom = 0, managerMaxWidth = width, session, spotlight, dim = 0,
  art, requestPortrait, caption, colors, onTap, markDirty, extra, tip, avoid, secondary = [],
}: any) {
  const layer = parent.addChild(new Container({ label: 'onboarding-overlay' }));
  layer.eventMode = 'static';
  layer.cursor = 'pointer';
  layer.hitArea = new Rectangle(0, 0, width, height);
  layer.on('pointertap', (event) => onTap?.(layer.toLocal(event.global), event));

  let hole;
  // The arrowless rings' holes (`secondary`), in the same form as `hole`.
  let sideHoles = [];
  if (dim > 0 || spotlight) {
    const shade = layer.addChild(new Graphics());
    shade.eventMode = 'none';
    shade.rect(0, 0, width, height).fill({ color: colors.dim, alpha: dim });
    if (spotlight) {
      const pad = 10;
      const holeOf = (area) => ({
        x: area.left - pad, y: area.top - pad,
        width: area.right - area.left + pad * 2, height: area.bottom - area.top + pad * 2,
      });
      hole = holeOf(spotlight);
      sideHoles = secondary.map(holeOf);
      // Every hole is cut from the one shade in a single path.
      for (const cut of [hole, ...sideHoles]) shade.roundRect(cut.x, cut.y, cut.width, cut.height, 16);
      shade.cut();
      for (const ringHole of [hole, ...sideHoles]) {
        const ring = layer.addChild(new Graphics().roundRect(ringHole.x, ringHole.y, ringHole.width, ringHole.height, 16)
          .stroke({ color: colors.ring, width: 3 }));
        ring.eventMode = 'none';
      }
    }
  }

  let arrow;
  let arrowBase;
  let arrowDirection = 1;
  if (hole) {
    arrow = layer.addChild(arrowShape(new Graphics(), colors.arrow, colors.arrowStroke));
    arrow.eventMode = 'none';
    const above = hole.y - 6 - 32 - 8 >= insetTop;
    arrowDirection = above ? 1 : -1;
    arrow.rotation = above ? 0 : Math.PI;
    arrowBase = { x: hole.x + hole.width / 2, y: above ? hole.y - 6 : hole.y + hole.height + 6 };
    arrow.position.set(arrowBase.x, arrowBase.y);
  }

  let figure;
  let figureTravel = 0;
  let bubble;
  let words;
  let reveal: any = () => false;
  let bubbleArea;
  let extraLayer;
  if (session && !session.finished) {
    figure = layer.addChild(new Container({ label: 'onboarding-manager' }));
    figure.eventMode = 'none';
    figure.interactiveChildren = false;
    // Center the portrait and bubble together in the safe area.
    const safeWidth = width - insetLeft - insetRight;
    const contentWidth = Math.min(safeWidth, managerMaxWidth);
    const contentLeft = insetLeft + (safeWidth - contentWidth) / 2;
    const contentCenter = contentLeft + contentWidth / 2;
    const size = width < 350 ? 15 : 17;
    const lineHeight = Math.ceil(size * 1.36);
    const marginLeft = Math.max(12, 16 - insetLeft);
    const marginRight = Math.max(12, 16 - insetRight);
    const room = contentWidth - marginLeft - marginRight;
    const bubbleWidth = Math.max(80, Math.min(room, 420));
    const bubbleX = contentLeft + marginLeft + (room - bubbleWidth) / 2;
    const wordsHeight = lineHeight * 4 + 20;
    const extraWidth = bubbleWidth - 20;
    if (extra) speakerExtras.set(session, extra.measure);
    const reservedExtra = Math.max(0, Math.ceil(speakerExtras.get(session)?.(extraWidth) ?? 0));
    const extraHeight = extra && !extra.waiting ? reservedExtra : 0;
    const bubbleHeight = wordsHeight + (extraHeight ? extraHeight + 8 : 0);
    const bubbleMinY = insetTop + 8;
    const gap = 12;
    const available = height - bubbleMinY - wordsHeight - (reservedExtra ? reservedExtra + 8 : 0) - gap;
    const targetHeight = Math.min(width * 0.62, 300) * referenceArt.height / (referenceArt.inkRight - referenceArt.inkLeft);
    // On short screens, fit the visible part below the bubble. The lower 8% stays off canvas.
    const crop = 0.08;
    const visibleLimit = Math.max(tipTextHeight, available);
    const portraitHeight = Math.min(targetHeight, Math.max(1, contentWidth) / widestInkAspect, visibleLimit / (1 - crop));
    const scale = portraitHeight / art.height;
    const portraitX = contentCenter - (art.inkLeft + art.inkRight) / 2 * scale;
    const faceX = portraitX + art.faceX * scale;
    // The half-length portrait's lower edge stays below the canvas's bottom edge.
    const portraitTop = height - Math.min(visibleLimit, portraitHeight - Math.round(portraitHeight * crop));
    const portrait = figure.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true, label: 'onboarding-portrait' }));
    portrait.eventMode = 'none';
    portrait.visible = false;
    requestPortrait?.((texture) => {
      if (!texture || texture.destroyed || portrait.destroyed) return;
      const factor = portraitHeight / texture.height;
      portrait.texture = texture;
      portrait.scale.set(factor);
      portrait.position.set(portraitX, portraitTop);
      portrait.visible = true;
      markDirty();
    });
    const bubbleY = Math.max(bubbleMinY, portraitTop - gap - bubbleHeight);
    const tailX = Math.max(bubbleX + 24, Math.min(bubbleX + bubbleWidth - 24, faceX));
    bubble = figure.addChild(bubblePath(new Graphics(), bubbleX, bubbleY, bubbleWidth, bubbleHeight, tailX)
      .fill(colors.card).stroke({ color: colors.border, width: 1.25 }));
    bubble.eventMode = 'none';
    words = figure.addChild(new Container({ label: 'onboarding-dialogue' }));
    words.eventMode = 'none';
    bubbleArea = { x: bubbleX + 10, y: bubbleY + 6, width: bubbleWidth - 20, height: wordsHeight - 12, size };
    figureTravel = height - bubbleY + 12;
    if (extraHeight) {
      // Outside the non-interactive figure so its controls take taps; shown only with the bubble.
      extraLayer = layer.addChild(new Container({ label: 'onboarding-bubble-extra' }));
      extra.draw(extraLayer, bubbleX + 10, bubbleY + wordsHeight - 2, extraWidth, extraHeight);
    }
  }

  let tipState;
  let tipReveal: any = () => false;
  if (hole && !figure && tip?.state?.line && caption) {
    tipState = tip.state;
    const tipLayer = layer.addChild(new Container({ label: 'onboarding-tip' }));
    tipLayer.eventMode = 'none';
    tipLayer.interactiveChildren = false;
    const safe = { left: insetLeft, top: insetTop, right: width - insetRight, bottom: height - insetBottom };
    const avatarHeight = tipTextHeight;
    const avatarWidth = Math.round(avatarHeight / (tip.avatarAspect > 0 ? tip.avatarAspect : 1.12));
    // Narrow safe areas shrink the bubble to their width.
    const maxBubbleWidth = Math.min(tipMaxWidth, safe.right - safe.left - tipEdge * 2);
    const maxTextWidth = Math.max(1, maxBubbleWidth - tipPadX * 2 - avatarWidth - tipAvatarGap);
    // The same font and fitting as `caption` (managerCaption) to shrink the bubble to its words.
    const { fontFamily } = localeTypography();
    const styles = new Map();
    const measure = (text, size) => {
      if (!styles.has(size)) {
        styles.set(size, new TextStyle({ fontFamily, fontSize: size, fontWeight: '700', wordWrap: false, lineHeight: Math.ceil(size * 1.36) }));
      }
      return CanvasTextMetrics.measureText(text, styles.get(size));
    };
    const fitted = fitManagerSpeech(tipState.line.glyphs, maxTextWidth, tipTextHeight, tipFontSize, measure, 2);
    const longest = Math.max(1, ...fitted.lineText.map((text) => measure(text, fitted.size).width));
    const textWidth = Math.min(maxTextWidth, Math.ceil(longest) + 2);
    const w = tipPadX * 2 + avatarWidth + tipAvatarGap + textWidth;
    const h = tipTextHeight + tipPadY * 2;
    // The ring's outer edge (half its 3px stroke) and the arrow's box over its whole bounce.
    const ring = { left: hole.x - 1.5, top: hole.y - 1.5, right: hole.x + hole.width + 1.5, bottom: hole.y + hole.height + 1.5 };
    const arrowAbove = arrowDirection === 1;
    const arrowBox = {
      left: arrowBase.x - 14, right: arrowBase.x + 14,
      top: arrowAbove ? arrowBase.y - 40 : arrowBase.y - 1,
      bottom: arrowAbove ? arrowBase.y + 1 : arrowBase.y + 40,
    };
    const others = sideHoles.map((side) => ({ left: side.x - 1.5, top: side.y - 1.5,
      right: side.x + side.width + 1.5, bottom: side.y + side.height + 1.5 }));
    const place = placeGuideTip({ w, h, safe, ring, arrow: arrowBox, arrowAbove, avoid, others });
    const tipBubble = tipLayer.addChild(new Graphics().roundRect(place.left, place.top, w, h, 10)
      .fill(colors.card).stroke({ color: colors.border, width: 1.25 }));
    tipBubble.eventMode = 'none';
    // The portrait's place stays empty until its texture arrives.
    const avatarX = place.left + tipPadX;
    const avatarY = place.top + tipPadY;
    const avatar = tipLayer.addChild(new Sprite({ texture: Texture.EMPTY, roundPixels: true, label: 'onboarding-tip-avatar' }));
    avatar.eventMode = 'none';
    const avatarMask = tipLayer.addChild(new Graphics().roundRect(avatarX, avatarY, avatarWidth, avatarHeight, 6).fill(0xffffff));
    avatarMask.eventMode = 'none';
    avatar.mask = avatarMask;
    // The mask hides with its portrait, so a hidden portrait leaves no visible mask behind (pixijs#12295).
    avatar.visible = false;
    avatarMask.visible = false;
    tip.requestAvatar?.((texture) => {
      if (!texture || texture.destroyed || avatar.destroyed) return;
      const factor = Math.max(avatarWidth / texture.width, avatarHeight / texture.height);
      avatar.texture = texture;
      avatar.scale.set(factor);
      avatar.position.set(avatarX + (avatarWidth - texture.width * factor) / 2, avatarY + (avatarHeight - texture.height * factor) / 2);
      avatar.visible = true;
      avatarMask.visible = true;
      markDirty();
    });
    const tipWords = tipLayer.addChild(new Container({ label: 'onboarding-tip-words' }));
    tipWords.eventMode = 'none';
    tipReveal = caption(tipWords, tipState.line, avatarX + avatarWidth + tipAvatarGap, avatarY, textWidth, tipTextHeight, tipFontSize, 2);
    tipReveal(tipState.shown);
  }

  function startLine() {
    if (!words || words.destroyed) return;
    const { x, y, width: w, height: h, size } = bubbleArea;
    reveal = caption(words, session.line, x, y, w, h, size, 4);
    reveal(session.shown);
  }

  function placeFigure() {
    if (!figure) return;
    // Moving up from below, the bubble stays hidden until the manager has risen.
    figure.y = (1 - session.figure) * figureTravel;
    const speaking = session.phase === 'speak';
    bubble.visible = speaking;
    words.visible = speaking;
    if (extraLayer) extraLayer.visible = speaking;
  }
  if (figure) {
    placeFigure();
    if (session.phase === 'speak') startLine();
  }

  return {
    layer,
    // Returns { audible, finished } for the session, { audible, finished: false } for a small
    // bubble alone, or undefined when neither is shown.
    update(now) {
      if (layer.destroyed) return undefined;
      let dirty = false;
      let result;
      if (arrow) {
        const bounce = 0.5 - 0.5 * Math.cos(Math.PI * 2 * (now % bounceMs) / bounceMs);
        arrow.y = arrowBase.y - arrowDirection * 7 * bounce;
        dirty = true;
      }
      if (figure) {
        result = session.update(now);
        if (result.lineChanged) startLine();
        else if (result.reveal && reveal(session.shown)) dirty = true;
        if (result.motion || result.lineChanged || result.finished) {
          placeFigure();
          dirty = true;
        }
      }
      if (tipState) {
        const step = tipState.update(now);
        if (step.reveal && tipReveal(tipState.shown)) dirty = true;
        result = { audible: step.audible, finished: false };
      }
      if (dirty) markDirty();
      return result;
    },
    pause() {
      session?.pause();
      tipState?.pause();
    },
  };
}

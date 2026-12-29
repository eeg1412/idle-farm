import { Container, Graphics } from '../gl-ui/index.ts';
import { t } from '../i18n/index.ts';
import type { CloudIndicatorPhase } from '../platform/cloud-save-types.ts';

// The cloud save capsule in a corner of the screen (docs/tasks/2026-12-28-cloud-save.md#角落保存提示).
// It is above everything but the opening screens, takes no input and changes only transforms and alpha per frame.
// The corner is chosen when the capsule appears and kept until it is gone.

export type OccupiedRect = { x: number; y: number; width: number; height: number };

const HEIGHT = 28;
const RING_CENTER = 14;
const RING_RADIUS = 7.75;
const RING_WIDTH = 2.5;
const TEXT_X = 29;
const TEXT_RIGHT = 12;
const TEXT_SIZE = 13;
const EDGE = 12;
const SPIN_MS = 900;
const MIN_SPIN_MS = 800;
const FADE_IN_MS = 150;
const FADE_OUT_MS = 250;
const RESULT = {
  saved: { act: 250, hold: 3000 },
  failed: { act: 360, hold: 5000 },
};
const SHAKES = 3;
const SHAKE_PX = 2.5;

const colors = { fill: 0x223524, cream: 0xfffdf7, green: 0x63bb4a, red: 0xe85a45 };
const labels = { saving: 'cloudSave.indicator.saving', saved: 'cloudSave.indicator.saved', failed: 'cloudSave.indicator.failed' };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (value: number) => 1 - (1 - value) ** 3;

function arc(parent: Container, from: number, to: number, color: number): Graphics {
  const start = from * Math.PI * 2;
  return parent.addChild(new Graphics()
    .moveTo(Math.cos(start) * RING_RADIUS, Math.sin(start) * RING_RADIUS)
    .arc(0, 0, RING_RADIUS, start, to * Math.PI * 2)
    .stroke({ color, width: RING_WIDTH, cap: 'round' }));
}

// A stroke that grows from its first point by scaling its length.
function growingLine(parent: Container, x1: number, y1: number, x2: number, y2: number) {
  const line = parent.addChild(new Graphics()
    .moveTo(0, 0).lineTo(Math.hypot(x2 - x1, y2 - y1), 0)
    .stroke({ color: colors.cream, width: 2, cap: 'round' }));
  line.position.set(x1, y1);
  line.rotation = Math.atan2(y2 - y1, x2 - x1);
  return (progress: number) => {
    line.visible = progress > 0;
    line.scale.x = Math.max(0.01, progress);
  };
}

// In order of preference. With a control in every corner the capsule covers the top right one, which stays tappable.
const corners = ['bottomLeft', 'bottomRight', 'topLeft', 'topRight'] as const;
type Corner = typeof corners[number];

export function createCloudSaveIndicator({ textNode, markDirty, blocked, ready, occupied }: {
  textNode: (parent: any, value: string, x: number, y: number, width: number, options?: any) => any;
  markDirty: () => void;
  // The opening screens and status pages take the game's place: nothing is shown and finished results are dropped.
  blocked: () => boolean;
  // False while the controls are moving or switched off for a moment; the capsule waits to choose its corner.
  ready: () => boolean;
  // Whether a control or a balance lies in the box, in logical screen coordinates.
  occupied: (box: OccupiedRect) => boolean;
}) {
  const layer = new Container({ label: 'cloud-save-indicator' });
  layer.eventMode = 'none';
  layer.visible = false;
  const capsule = layer.addChild(new Container());
  const background = capsule.addChild(new Graphics());
  const ring = capsule.addChild(new Container());
  ring.position.set(RING_CENTER, HEIGHT / 2);

  const spinner = ring.addChild(new Container());
  arc(spinner, 0, 0.75, colors.cream);

  // The quarter starts under the three quarters and turns into the gap, which closes the circle.
  const success = ring.addChild(new Container());
  const disc = success.addChild(new Graphics().circle(0, 0, RING_RADIUS).fill(colors.green));
  const closedRing = success.addChild(new Container());
  arc(closedRing, 0, 0.75, colors.green);
  const closing = closedRing.addChild(new Container());
  arc(closing, 0.75, 1, colors.green);
  const checkShort = growingLine(success, -3.6, 0.2, -1, 2.8);
  const checkLong = growingLine(success, -1, 2.8, 3.8, -2.6);

  const failure = ring.addChild(new Container());
  const brokenRing = failure.addChild(new Container());
  const pieces = [[0.02, 0.2], [0.29, 0.46], [0.55, 0.73]].map(([from, to]) => {
    const middle = (from + to) * Math.PI;
    return { node: arc(brokenRing, from, to, colors.red), x: Math.cos(middle), y: Math.sin(middle) };
  });
  const mark = failure.addChild(new Graphics()
    .roundRect(-1.1, -4.6, 2.2, 5.6, 1.1).fill(colors.cream).circle(0, 3.4, 1.3).fill(colors.cream));

  let layout: any;
  let phase: 'idle' | CloudIndicatorPhase = 'idle';
  let pending: 'saved' | 'failed' | undefined;
  let phaseStarted = 0;
  // Undefined until the capsule is first drawn, so the fade starts when it can be seen.
  let shownAt: number | undefined;
  let fadeFrom = 0;
  let stopAngle = 0;
  // Set while an upload that ended without a result fades out.
  let leaving: { at: number; from: number } | undefined;
  let label: any;
  let capsuleWidth = 0;
  let corner: Corner | undefined;
  // The result has been drawn in its final state; nothing moves until it fades.
  let settled = false;
  let disposed = false;

  const spinAngle = (now: number) => ((now - phaseStarted) % SPIN_MS) / SPIN_MS * Math.PI * 2;

  function drawCapsule() {
    if (!layout || phase === 'idle') return;
    const { scale, inset } = layout;
    label?.destroy();
    const available = layout.width / scale - inset.left - inset.right - EDGE * 2;
    label = textNode(capsule, t(labels[phase]), TEXT_X, 0, Math.max(8, available - TEXT_X - TEXT_RIGHT),
      { size: TEXT_SIZE, color: colors.cream, wrap: false });
    label.y = (HEIGHT - label.height) / 2;
    capsuleWidth = Math.ceil(TEXT_X + label.width + TEXT_RIGHT);
    background.clear().roundRect(0, 0, capsuleWidth, HEIGHT, HEIGHT / 2).fill({ color: colors.fill, alpha: 0.84 });
    if (corner) capsule.position.copyFrom(cornerPosition(corner, capsuleWidth));
    markDirty();
  }

  function cornerPosition(at: Corner, width: number) {
    const { inset, scale } = layout;
    return {
      x: at === 'bottomLeft' || at === 'topLeft' ? inset.left + EDGE : Math.round(layout.width / scale - inset.right - EDGE - width),
      y: at === 'topLeft' || at === 'topRight' ? inset.top + EDGE : Math.round(layout.height / scale - inset.bottom - EDGE - HEIGHT),
    };
  }

  // Room is checked for the longest of the three texts, because the corner outlasts the current one.
  function chooseCorner() {
    const { scale, inset } = layout;
    const available = Math.max(8, layout.width / scale - inset.left - inset.right - EDGE * 2 - TEXT_X - TEXT_RIGHT);
    const width = Math.ceil(TEXT_X + TEXT_RIGHT + Math.max(...Object.values(labels).map((key) => {
      const sample = textNode(capsule, t(key), TEXT_X, 0, available, { size: TEXT_SIZE, wrap: false });
      const measured = sample.width;
      sample.destroy();
      return measured;
    })));
    corner = corners.find((at) => !occupied({ ...cornerPosition(at, width), width, height: HEIGHT })) ?? 'topRight';
    capsule.position.copyFrom(cornerPosition(corner, capsuleWidth));
  }

  function start(next: CloudIndicatorPhase, now: number) {
    if (phase === 'idle') { shownAt = undefined; fadeFrom = 0; }
    // A capsule already on screen returns to full opacity from where its fade had got to.
    else if (next === 'saving') { shownAt = undefined; fadeFrom = layer.alpha; }
    if (next !== 'saving') stopAngle = spinAngle(now);
    phase = next;
    pending = undefined;
    leaving = undefined;
    phaseStarted = now;
    settled = false;
    spinner.rotation = 0;
    spinner.alpha = 1;
    success.visible = next === 'saved';
    failure.visible = next === 'failed';
    ring.x = RING_CENTER;
    drawCapsule();
  }

  function stop() {
    if (phase === 'idle') return;
    phase = 'idle';
    pending = undefined;
    leaving = undefined;
    fadeFrom = 0;
    corner = undefined;
    layer.visible = false;
    markDirty();
  }

  function drawSaved(age: number) {
    const progress = clamp01(age / RESULT.saved.act);
    const appear = clamp01(progress / 0.3);
    spinner.alpha = 1 - appear;
    success.alpha = appear;
    closedRing.rotation = stopAngle;
    closing.rotation = -Math.PI / 2 * (1 - easeOut(clamp01(progress / 0.5)));
    disc.alpha = clamp01((progress - 0.35) / 0.3);
    checkShort(clamp01((progress - 0.45) / 0.2));
    checkLong(clamp01((progress - 0.65) / 0.35));
  }

  function drawFailed(age: number) {
    const progress = clamp01(age / RESULT.failed.act);
    const appear = clamp01(progress / 0.2);
    spinner.alpha = 1 - appear;
    failure.alpha = appear;
    brokenRing.rotation = stopAngle;
    const apart = 1.6 * easeOut(progress);
    for (const { node, x, y } of pieces) node.position.set(x * apart, y * apart);
    ring.x = RING_CENTER + Math.sin(progress * SHAKES * Math.PI * 2) * SHAKE_PX;
    const pop = clamp01((progress - 0.35) / 0.65);
    mark.visible = pop > 0;
    // Overshoots to 1.2 times before settling.
    mark.scale.set(Math.max(0.01, pop < 0.6 ? 1.2 * pop / 0.6 : 1.2 - 0.2 * (pop - 0.6) / 0.4));
  }

  return {
    layer,
    phase(next: CloudIndicatorPhase) {
      if (disposed) return;
      const now = performance.now();
      if (next === 'saving') {
        // A result still waiting for the shortest turn gives way to the new upload.
        if (phase === 'saving' && !leaving) pending = undefined;
        else start('saving', now);
        return;
      }
      // A result that arrives unseen is not replayed later.
      if (document.hidden || blocked()) { stop(); return; }
      if (phase !== 'saving' || leaving) start('saving', now);
      pending = next;
    },
    /** The upload ended without a result: a turning ring fades out. A result shown or waiting is kept. */
    cancel() {
      if (disposed || phase !== 'saving' || pending || leaving) return;
      if (layer.visible) leaving = { at: performance.now(), from: layer.alpha };
      else stop();
    },
    resize(nextLayout: any) {
      if (disposed || layout === nextLayout) return;
      layout = nextLayout;
      layer.position.set(layout.x, layout.y);
      layer.scale.set(layout.scale);
      drawCapsule();
    },
    /** Redraws the text in the current language. */
    refresh: drawCapsule,
    /** The page was hidden or shown: a result half played is over; an unfinished upload keeps turning. */
    pause() {
      if (phase !== 'saving' || pending || leaving) stop();
      else phaseStarted = performance.now();
    },
    update(now: number) {
      if (disposed || phase === 'idle' || !layout) return;
      if (blocked()) {
        if (phase !== 'saving' || pending || leaving) stop();
        else if (layer.visible) { layer.visible = false; markDirty(); }
        // Turns for its shortest time again once it can be seen.
        shownAt = undefined;
        fadeFrom = 0;
        phaseStarted = now;
        corner = undefined;
        return;
      }
      if (!corner) {
        if (!ready()) return;
        chooseCorner();
      }
      if (pending && now - phaseStarted >= MIN_SPIN_MS) start(pending, now);
      shownAt ??= now;
      const age = Math.max(0, now - phaseStarted);
      let alpha = fadeFrom + (1 - fadeFrom) * clamp01((now - shownAt) / FADE_IN_MS);
      if (phase === 'saving') {
        spinner.rotation = spinAngle(now);
        if (leaving) {
          alpha = leaving.from * (1 - clamp01((now - leaving.at) / FADE_OUT_MS));
          if (alpha <= 0) { stop(); return; }
        }
      } else {
        spinner.rotation = stopAngle;
        const { act, hold } = RESULT[phase];
        if (age >= act + hold + FADE_OUT_MS) { stop(); return; }
        if (phase === 'saved') drawSaved(age);
        else drawFailed(age);
        alpha = Math.min(alpha, 1 - clamp01((age - act - hold) / FADE_OUT_MS));
        if (settled && age < act + hold) return;
        settled = age >= act && alpha === 1;
      }
      layer.alpha = alpha;
      layer.visible = true;
      markDirty();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      phase = 'idle';
      if (!layer.destroyed) layer.destroy({ children: true });
    },
  };
}

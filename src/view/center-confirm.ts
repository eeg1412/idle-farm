import { Container, Rectangle } from '../gl-ui/index.ts';
import { createCenterDialogFrame, placeCenterDialogLayer } from './center-dialog-frame.ts';
import { drawRaisedButtonFace } from './raised-button.ts';

type Confirmation = {
  title: () => string;
  body: () => string;
  cancel: () => string;
  // An empty label leaves one plain button (`cancel`): there is nothing to confirm any more. Omitting
  // `confirm` makes a notice, whose only button takes `tone`.
  confirm?: () => string | null | undefined;
  tone?: 'green' | 'gold' | 'danger';
  // Picture above the body, in a pale disc.
  icon?: () => string | undefined;
  // Price above the body, in place of the picture: `label` says what is spent, over its icon and amount;
  // `short` shows the amount in red.
  cost?: () => { label: string; icon: string; value: string; short?: boolean } | undefined;
  rows?: () => { label: string; value: string }[];
  // Small gray text under the body.
  note?: () => string;
  // Guide mark of the confirming button (guided play).
  guide?: string;
  status?: (submitting: boolean) => string;
  disabledReason?: () => string;
  // No result closes the prompt. A retry restores its controls, a reload keeps them locked.
  onConfirm?: () => Promise<void | 'retry' | 'reload'>;
  onDismiss?: () => void;
};

const buttonTones = {
  green: { stroke: 0x226328, shadow: 0x205e28, highlight: null },
  gold: { stroke: 0xd69a24, shadow: 0xb77919 },
  danger: { stroke: 0xa32a2a, shadow: 0x8c2322, highlight: null },
};

// The screen owns its input, focus and animation, independently of the page tree.
export function createCenterConfirm({ stage, panel, textNode, drawIcon, palette, markDirty, canInteract,
  onOpen, onShown, onClosing, onClosed }) {
  const layer = stage.addChild(new Container({ label: 'center-confirm' }));
  layer.visible = false;
  layer.eventMode = 'static';
  const fadeMs = 150;
  let layout;
  let prompt: Confirmation | undefined;
  let busy = false;
  let focus = -1;
  let closing = false;
  let started = 0;
  let fromAlpha = 0;
  let tip;
  // A press on the prompt keeps its nodes until it ends; a rebuild asked meanwhile waits for the next frame.
  let pressed = false;
  let stale = false;
  let shownIcon: string | undefined;
  let confirmTarget;
  layer.on('pointerdown', () => { pressed = true; });
  for (const type of ['pointerup', 'pointerupoutside', 'pointercancel'] as const) {
    layer.on(type, () => { pressed = false; });
  }

  function clear(keepTip = false) {
    if (!keepTip) tip = undefined;
    confirmTarget = undefined;
    shownIcon = undefined;
    for (const child of layer.removeChildren()) if (child !== tip?.label) child.destroy({ children: true });
  }

  const singleButton = () => !prompt?.confirm?.();

  // The price plate or the picture in its disc, centered at the top of the card. Returns its height.
  function drawEmblem(card, top, w, inner, tight) {
    const cost = prompt?.cost?.();
    if (cost) {
      shownIcon = cost.icon;
      const padX = 16;
      const padY = tight ? 5 : 8;
      const lineGap = tight ? 1 : 3;
      const iconSize = tight ? 26 : 36;
      const label = textNode(card, cost.label, 0, 0, inner - padX * 2,
        { size: tight ? 13 : 14, wrap: false, color: palette.muted });
      const value = textNode(card, cost.value, 0, 0, inner - padX * 2 - iconSize - 8,
        { size: tight ? 22 : 26, weight: '850', wrap: false, color: cost.short ? palette.red : palette.ink });
      const priceWidth = iconSize + 8 + value.width;
      const priceHeight = Math.max(iconSize, value.height);
      const width = Math.min(inner, Math.max(label.width, priceWidth) + padX * 2);
      const height = padY * 2 + label.height + lineGap + priceHeight;
      card.setChildIndex(panel(card, (w - width) / 2, top, width, height, palette.pale, palette.border, 14), 0);
      label.position.set((w - label.width) / 2, top + padY);
      const priceLeft = (w - priceWidth) / 2;
      const priceTop = top + padY + label.height + lineGap;
      drawIcon(card, cost.icon, priceLeft, priceTop + (priceHeight - iconSize) / 2, iconSize);
      value.position.set(priceLeft + iconSize + 8, priceTop + (priceHeight - value.height) / 2);
      return height;
    }
    const icon = prompt?.icon?.();
    if (!icon) return 0;
    shownIcon = icon;
    const size = tight ? 46 : 68;
    const iconSize = Math.round(size * .68);
    panel(card, (w - size) / 2, top, size, size, palette.pale, palette.border, size / 2);
    drawIcon(card, icon, (w - iconSize) / 2, top + (size - iconSize) / 2, iconSize);
    return size;
  }

  function drawRow(card, { label, value }, top, inner, height) {
    panel(card, 16, top, inner, height, palette.pale, null, 9);
    const amount = textNode(card, value, 0, 0, inner * .45, { size: 16, weight: '800', wrap: false });
    amount.position.set(16 + inner - 12 - amount.width, top + (height - amount.height) / 2);
    const name = textNode(card, label, 28, 0, inner - 32 - amount.width, { size: 15, wrap: false, color: palette.muted });
    name.y = top + (height - name.height) / 2;
  }

  function draw() {
    if (!prompt) return;
    clear(true);
    stale = false;
    const { width, height, inset } = placeCenterDialogLayer(layer, layout);
    const { card, mount } = createCenterDialogFrame({ parent: layer, width, height, panel, textNode, palette });
    const availableWidth = width - inset.left - inset.right;
    const availableHeight = height - inset.top - inset.bottom;
    const w = Math.min(360, Math.max(160, availableWidth - 32));
    const inner = w - 32;
    const confirmLabel = prompt.confirm?.();
    const single = !confirmLabel;
    if (single && focus === 1) focus = -1;

    // From top to bottom: emblem, body, rows, note, status, buttons. A short screen tightens the emblem and gaps first.
    const tight = availableHeight < 420;
    const pad = tight ? 12 : 16;
    const gap = tight ? 8 : 12;
    const rowHeight = tight ? 30 : 36;
    let y = 48 + pad;
    const emblem = drawEmblem(card, y, w, inner, tight);
    if (emblem) y += emblem + gap;
    const rows = prompt.rows?.() ?? [];
    const small = [
      { value: prompt.note?.(), size: 14 },
      { value: prompt.status?.(busy), size: 16 },
    ].filter(({ value }) => value);
    const bodyText = prompt.body();
    // The texts share what is left above the buttons; the card shrinks only when that is under 64.
    const room = Math.max(64, availableHeight - y - rows.length * (rowHeight + gap) - pad * 2 - 48);
    const share = small.length ? room / (small.length + 1) : room;
    const notes = small.map(({ value, size }) => textNode(card, value, 16, 0, inner,
      { size, align: 'center', maxHeight: share - 8, color: palette.muted }));
    const notesHeight = notes.reduce((sum, note) => sum + note.height + 8, 0);
    const body = bodyText ? textNode(card, bodyText, 16, 0, inner,
      { size: 16, align: 'center', maxHeight: room - notesHeight,
        ...(prompt.confirm && single && { color: palette.muted }) }) : undefined;
    const textHeight = (body?.height ?? 0) + (rows.length ? 0 : notesHeight);
    // A prompt of words alone keeps a minimum height.
    if (!emblem && !rows.length) y += Math.max(0, 40 - textHeight) / 2;
    const textTop = y;
    if (body) {
      body.y = y;
      y += body.height;
    }
    for (const row of rows) {
      if (y > textTop) y += gap;
      drawRow(card, row, y, inner, rowHeight);
      y += rowHeight;
    }
    for (const note of notes) {
      y += 8;
      note.y = y;
      y += note.height;
    }
    if (!emblem && !rows.length) y += Math.max(0, 40 - textHeight) / 2;
    // An emblem with nothing under it needs no gap of its own.
    if (emblem && y === textTop) y -= gap;
    const buttonY = y + pad;
    const h = buttonY + 48 + pad;
    mount({
      w, h, title: prompt.title(),
      area: { left: inset.left, top: inset.top, width: availableWidth, height: availableHeight },
    });

    const bw = single ? Math.min(inner, 200) : (inner - 12) / 2;
    const disabled = Boolean(prompt.disabledReason?.());
    const tone = prompt.tone ?? 'green';
    const fills = { green: palette.green, gold: palette.gold, danger: 0xd13938 };
    for (const index of single ? [0] : [0, 1]) {
      const left = single ? (w - bw) / 2 : 16 + index * (bw + 12);
      const muted = busy || (index === 1 && disabled);
      const accented = !muted && (index === 1 || !prompt.confirm);
      const color = muted ? palette.muted : accented && tone !== 'gold' ? palette.cream : palette.ink;
      if (!muted && focus === index) panel(card, left - 3, buttonY - 3, bw + 6, 54, palette.ink, null, 15);
      const hit = drawRaisedButtonFace({
        panel, parent: card, x: left, y: buttonY, width: bw, height: 48, palette,
        fill: muted ? palette.gray : accented ? fills[tone] : palette.pale, stroke: palette.border,
        ...(accented && buttonTones[tone]),
      });
      const label = index ? confirmLabel! : prompt.cancel();
      const text = textNode(card, label, left + 8, buttonY, bw - 16,
        { size: 16, weight: '750', align: 'center', color, maxHeight: 42 });
      text.y += (45 - text.height) / 2;
      hit.label = label;
      hit.hitArea = new Rectangle(left, buttonY, bw, 48);
      hit.eventMode = 'static';
      if (!busy) hit.cursor = 'pointer';
      hit.on('pointertap', () => activate(index));
      if (index === 1 && !muted) {
        confirmTarget = { parent: card, x: left, y: buttonY, width: bw, height: 48, run: () => activate(1),
          card: { parent: card, x: 0, y: 0, width: w, height: h } };
      }
    }
    if (tip) layer.addChild(tip.label);
    markDirty();
  }

  function cancel() {
    if (!prompt || busy || closing) return;
    closing = true;
    fromAlpha = layer.alpha;
    started = performance.now();
    onClosing();
    markDirty();
  }

  async function activate(index) {
    if (!prompt || busy || closing || !canInteract()) return;
    if (index === 0) return cancel();
    if (singleButton()) return;
    const reason = prompt.disabledReason?.();
    if (reason) {
      tip?.label.destroy();
      const width = layout.width / layout.scale;
      const label = textNode(layer, reason, 12, 0, width - 24,
        { size: 16, align: 'center', weight: '800', color: palette.red, maxLines: 2 });
      label.style.stroke = { color: palette.cream, width: 4, join: 'round' };
      tip = { label, started: performance.now() };
      markDirty();
      return;
    }
    const active = prompt;
    busy = true;
    draw();
    let result: Awaited<ReturnType<NonNullable<Confirmation['onConfirm']>>> = undefined;
    try {
      result = await active.onConfirm?.();
    } finally {
      if (prompt === active) {
        busy = result === 'reload';
        if (result) draw();
        else cancel();
      }
    }
  }

  function finish() {
    if (!prompt) return;
    const dismiss = prompt.onDismiss;
    prompt = undefined;
    busy = closing = pressed = stale = false;
    clear();
    layer.visible = false;
    onClosed();
    markDirty();
    if (dismiss) queueMicrotask(dismiss);
  }

  return {
    get active() { return !!prompt; },
    get busy() { return busy; },
    // Faded in and not leaving.
    get settled() { return !!prompt && !closing && layer.alpha === 1; },
    get guide() { return prompt?.guide; },
    // The confirming button and the card, for a guide's ring; undefined while the button cannot act.
    get guideTarget() { return confirmTarget; },
    // The picture on the card, which stays in use through rebuilds that leave the prompt as it is.
    get icon() { return shownIcon; },
    show(spec: Confirmation) {
      if (prompt || !layout) return false;
      prompt = spec;
      focus = -1;
      layer.visible = true;
      layer.alpha = 0;
      started = performance.now();
      onOpen();
      draw();
      return true;
    },
    cancel,
    reset: finish,
    refresh: draw,
    // The game changed: texts and buttons are read again. A submitted or leaving prompt stays as shown.
    sync() {
      if (!prompt || busy || closing) return;
      if (pressed) stale = true;
      else draw();
    },
    releasePress() { pressed = false; },
    resize(nextLayout) {
      if (layout === nextLayout) return;
      layout = nextLayout;
      draw();
    },
    key(event) {
      if (!prompt || busy || closing || !canInteract()) return;
      if (event.key === 'Escape') cancel();
      else if (event.key === 'Tab') {
        focus = singleButton() || prompt.disabledReason?.() ? 0 : focus < 0 ? Number(event.shiftKey) : 1 - focus;
        draw();
      } else if ((event.key === 'Enter' || event.key === ' ') && focus >= 0 && !event.repeat) {
        void activate(focus);
      }
    },
    update(now) {
      if (!prompt) return;
      if (stale && !pressed && !busy && !closing) draw();
      if (tip) {
        const age = now - tip.started;
        tip.label.y = (layout.height / layout.scale - tip.label.height) / 2 - age * .025;
        tip.label.alpha = Math.max(0, 1 - age / 900);
        if (age >= 900) { tip.label.destroy(); tip = undefined; }
        markDirty();
      }
      if (!closing && layer.alpha === 1) return;
      const progress = Math.min(1, Math.max(0, (now - started) / fadeMs));
      layer.alpha = closing ? fromAlpha * (1 - progress) : progress;
      markDirty();
      if (progress < 1) return;
      if (closing) finish();
      else onShown?.();
    },
  };
}

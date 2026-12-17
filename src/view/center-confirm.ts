import { Container, Rectangle } from '../gl-ui/index.ts';

type Confirmation = {
  title: () => string;
  body: () => string;
  cancel: () => string;
  confirm: () => string;
  tone?: 'green' | 'gold' | 'danger';
  status?: (submitting: boolean) => string;
  disabledReason?: () => string;
  // No result closes the prompt. A retry restores its controls, a reload keeps them locked.
  onConfirm: () => Promise<void | 'retry' | 'reload'>;
  onDismiss?: () => void;
};

// The screen owns its input, focus and animation, independently of the page tree.
export function createCenterConfirm({ stage, panel, textNode, palette, markDirty, canInteract,
  onOpen, onClosing, onClosed }) {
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

  function clear() {
    tip = undefined;
    for (const child of layer.removeChildren()) child.destroy({ children: true });
  }

  function draw() {
    if (!prompt) return;
    clear();
    const { x, y, scale, inset } = layout;
    const width = layout.width / scale, height = layout.height / scale;
    layer.position.set(x, y);
    layer.scale.set(scale);
    layer.hitArea = new Rectangle(0, 0, width, height);
    panel(layer, 0, 0, width, height, { color: 0x000000, alpha: .48 }, null, 0);
    const availableWidth = width - inset.left - inset.right;
    const availableHeight = height - inset.top - inset.bottom;
    const card = layer.addChild(new Container());
    const w = Math.min(360, Math.max(160, availableWidth - 32));
    const inner = w - 32;
    const status = prompt.status?.(busy);
    const contentHeight = Math.max(64, availableHeight - 172);
    const body = textNode(card, prompt.body(), 16, 64, inner,
      { size: 16, align: 'center', maxHeight: status ? contentHeight / 2 - 4 : contentHeight });
    const note = status && textNode(card, status, 16, 0, inner,
      { size: 16, align: 'center', maxHeight: contentHeight - body.height - 8, color: palette.muted });
    const textHeight = body.height + (note ? note.height + 8 : 0);
    const bodyHeight = Math.max(40, textHeight);
    body.y += (bodyHeight - textHeight) / 2;
    if (note) note.y = body.y + body.height + 8;
    const buttonY = 80 + bodyHeight;
    const h = buttonY + 64;
    const ratio = Math.min(1, availableWidth / w, availableHeight / h);
    card.scale.set(ratio);
    card.position.set(inset.left + (availableWidth - w * ratio) / 2, inset.top + (availableHeight - h * ratio) / 2);
    const base = panel(card, 0, 0, w, h, palette.card, palette.border, 14);
    card.setChildIndex(base, 0);
    panel(card, 0, 0, w, 48, palette.green, null, 14);
    panel(card, 0, 32, w, 16, palette.green, null, 0);
    const title = textNode(card, prompt.title(), 16, 0, inner,
      { size: 20, weight: '850', color: 0xffffff, wrap: false, align: 'center' });
    title.y = (48 - title.height) / 2;
    const bw = (inner - 12) / 2;
    const disabled = Boolean(prompt.disabledReason?.());
    const tone = prompt.tone ?? 'green';
    const accent = tone === 'danger' ? palette.red : tone === 'gold' ? palette.gold : palette.green;
    for (const index of [0, 1]) {
      const left = 16 + index * (bw + 12);
      const muted = busy || (index === 1 && disabled);
      const fill = muted ? palette.gray : index ? accent : palette.pale;
      const color = muted ? palette.muted : index && tone !== 'gold' ? palette.cream : palette.ink;
      if (!muted && focus === index) panel(card, left - 3, buttonY - 3, bw + 6, 54, palette.ink, null, 14);
      const hit = panel(card, left, buttonY, bw, 48, fill, palette.border, 11);
      const label = index ? prompt.confirm() : prompt.cancel();
      const text = textNode(card, label, left + 8, buttonY, bw - 16,
        { size: 16, weight: '750', align: 'center', color, maxHeight: 44 });
      text.y += (48 - text.height) / 2;
      hit.label = label;
      hit.hitArea = new Rectangle(left, buttonY, bw, 48);
      hit.eventMode = 'static';
      if (!busy) hit.cursor = 'pointer';
      hit.on('pointertap', () => activate(index));
    }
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
    let result: Awaited<ReturnType<Confirmation['onConfirm']>> = undefined;
    try {
      result = await active.onConfirm();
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
    busy = closing = false;
    clear();
    layer.visible = false;
    onClosed();
    markDirty();
    if (dismiss) queueMicrotask(dismiss);
  }

  return {
    get active() { return !!prompt; },
    get busy() { return busy; },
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
    resize(nextLayout) {
      if (layout === nextLayout) return;
      layout = nextLayout;
      draw();
    },
    key(event) {
      if (!prompt || busy || closing || !canInteract()) return;
      if (event.key === 'Escape') cancel();
      else if (event.key === 'Tab') {
        focus = prompt.disabledReason?.() ? 0 : focus < 0 ? Number(event.shiftKey) : 1 - focus;
        draw();
      } else if ((event.key === 'Enter' || event.key === ' ') && focus >= 0 && !event.repeat) {
        void activate(focus);
      }
    },
    update(now) {
      if (!prompt) return;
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
      if (closing && progress === 1) finish();
    },
  };
}

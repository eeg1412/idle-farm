import {
  CanvasTextMetrics,
  Container,
  type FederatedPointerEvent,
  Graphics,
  Rectangle,
  Text,
  TextStyle,
} from '../gl-ui/index.ts';
import { localeTypography } from '../i18n/index.ts';

export type TextInputPrompt = {
  title: () => string;
  body?: () => string;
  placeholder?: () => string;
  defaultValue: string;
  maxWeight?: number;
  maxLength?: number;
  measureWeight?: (value: string) => number;
  truncate?: (value: string) => string;
  cancellable?: boolean; // 默认 true；false 时隐藏取消按钮、确认按钮居中、禁止取消/Esc/遮罩关闭
  cancel?: () => string;
  confirm: () => string;
  tone?: 'green' | 'gold' | 'danger';
  validate?: (value: string) => string | null | undefined;
  onConfirm: (value: string) => Promise<void | 'retry'>;
  onDismiss?: () => void;
};

type ScreenRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

const CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F]/g;
const FADE_MS = 150;
const BLINK_MS = 530;
const TIP_MS = 900;
const INPUT_HEIGHT = 46;
const INPUT_LEFT_PAD = 12;
const CLEAR_AREA_WIDTH = 32;
const CARET_HEIGHT = 20;
const CARET_WIDTH = 2;
const CARET_MARGIN = 4;

function pointInRect(x: number, y: number, rect: ScreenRect): boolean {
  return x >= rect.left && x <= rect.left + rect.width && y >= rect.top && y <= rect.top + rect.height;
}

// The screen owns its input, hidden DOM bridge, focus and animation, independently of the page tree.
export function createCenterInput({
  stage, panel, textNode, palette, markDirty, canInteract, canvas,
  onOpen, onClosing, onClosed,
}: {
  stage: Container;
  panel: (parent: any, x: number, y: number, w: number, h: number, fill: any, outline?: any, radius?: number) => any;
  textNode: (parent: any, value: string, x: number, y: number, w: number, options?: any) => any;
  palette: Record<string, any>;
  markDirty: () => void;
  canInteract: () => boolean;
  canvas: HTMLCanvasElement;
  onOpen: () => void;
  onClosing: () => void;
  onClosed: () => void;
}) {
  const layer = stage.addChild(new Container({ label: 'center-input' }));
  layer.visible = false;
  layer.eventMode = 'static';
  const contentLayer = layer.addChild(new Container({ label: 'center-input-content' }));
  const tipLayer = layer.addChild(new Container({ label: 'center-input-tip' }));

  let layout: any;
  let prompt: TextInputPrompt | undefined;
  let busy = false;
  let closing = false;
  let disposed = false;
  let focus = -1;
  let started = 0;
  let fromAlpha = 0;
  let value = '';
  let composing = false;
  let focused = false;
  let scrollX = 0;
  let lastCaretIndex = 0;
  let caretEpoch = 0;
  let caretVisible = true;
  let caretNode: Graphics | undefined;
  let tip: { label: any; started: number } | undefined;
  let tipBaseY = 0;
  let inputEl: HTMLInputElement | null = null;
  let inputScreenRect: ScreenRect | null = null;
  let clearScreenRect: ScreenRect | null = null;
  let listenersAttached = false;

  function isCancellable(): boolean {
    return !!prompt && prompt.cancellable !== false;
  }

  function sanitize(raw: string): string {
    const cleaned = raw.replace(CONTROL_CHARS, '');
    if (!prompt) return cleaned;
    if (prompt.truncate) return prompt.truncate(cleaned);
    if (prompt.maxLength != null) {
      const chars = Array.from(cleaned);
      return chars.length > prompt.maxLength ? chars.slice(0, prompt.maxLength).join('') : cleaned;
    }
    return cleaned;
  }

  function currentDisplayValue(): string {
    if (composing && inputEl) return inputEl.value;
    return value;
  }

  function currentCaretIndex(displayValue: string): number {
    if (inputEl && typeof inputEl.selectionStart === 'number') {
      return Math.max(0, Math.min(displayValue.length, inputEl.selectionStart));
    }
    return displayValue.length;
  }

  function resetCaretBlink(now: number) {
    caretEpoch = now;
    caretVisible = true;
    if (caretNode && !caretNode.destroyed) caretNode.visible = true;
  }

  function clearContent() {
    caretNode = undefined;
    for (const child of contentLayer.removeChildren()) child.destroy({ children: true });
  }

  function clearTip() {
    tip = undefined;
    for (const child of tipLayer.removeChildren()) child.destroy({ children: true });
  }

  function syncHiddenInputStyle() {
    if (!inputEl || !inputScreenRect) return;
    inputEl.style.left = `${Math.round(inputScreenRect.left)}px`;
    inputEl.style.top = `${Math.round(inputScreenRect.top)}px`;
    inputEl.style.width = `${Math.max(1, Math.round(inputScreenRect.width))}px`;
    inputEl.style.height = `${Math.max(1, Math.round(inputScreenRect.height))}px`;
  }

  function focusInput(moveToEnd = false) {
    if (!inputEl || !prompt || busy || closing || disposed) return;
    if (inputEl.disabled) inputEl.disabled = false;
    inputEl.tabIndex = 0;
    inputEl.removeAttribute('aria-hidden');
    const alreadyFocused = typeof document !== 'undefined' && document.activeElement === inputEl;
    if (!alreadyFocused) {
      try {
        inputEl.focus({ preventScroll: true });
      } catch {
        inputEl.focus();
      }
    }
    if (moveToEnd && !composing) {
      const end = inputEl.value.length;
      try {
        inputEl.setSelectionRange(end, end);
      } catch {
        // Some mobile environments may disallow selection updates before focus settles.
      }
    }
    if (typeof document !== 'undefined' && document.activeElement === inputEl && !focused) {
      focused = true;
      focus = -1;
      resetCaretBlink(performance.now());
      draw();
    }
  }

  function blurInput() {
    if (inputEl && typeof document !== 'undefined' && document.activeElement === inputEl) {
      inputEl.blur();
    } else if (focused) {
      focused = false;
      draw();
    }
  }

  function applyInputValue() {
    if (!prompt || !inputEl) return;
    const raw = inputEl.value;
    const next = sanitize(raw);
    if (next !== raw) {
      const pos = typeof inputEl.selectionStart === 'number' ? inputEl.selectionStart : next.length;
      const clamped = Math.max(0, Math.min(pos, next.length));
      inputEl.value = next;
      try {
        inputEl.setSelectionRange(clamped, clamped);
      } catch {
        // Ignore selection errors on unsupported input states.
      }
    }
    value = next;
    resetCaretBlink(performance.now());
    draw();
  }

  function clearInputValue() {
    if (!prompt || busy || closing) return;
    composing = false;
    value = '';
    scrollX = 0;
    if (inputEl) inputEl.value = '';
    focus = -1;
    resetCaretBlink(performance.now());
    draw();
    focusInput(true);
  }

  function onCompositionStart() {
    if (!prompt || busy || closing) return;
    composing = true;
    resetCaretBlink(performance.now());
    draw();
  }

  function onCompositionUpdate() {
    if (!prompt || busy || closing) return;
    composing = true;
    resetCaretBlink(performance.now());
    draw();
  }

  function onCompositionEnd() {
    if (!prompt || busy || closing) return;
    composing = false;
    applyInputValue();
  }

  function onInput(event: Event) {
    if (!prompt || busy || closing || !inputEl) return;
    const inputEvent = event as InputEvent;
    if (composing || inputEvent.isComposing) {
      resetCaretBlink(performance.now());
      draw();
      return;
    }
    applyInputValue();
  }

  function onInputFocus() {
    if (!prompt || disposed) return;
    focused = true;
    focus = -1;
    resetCaretBlink(performance.now());
    draw();
  }

  function onInputBlur() {
    if (!prompt || disposed) return;
    if (composing && inputEl) {
      composing = false;
      const next = sanitize(inputEl.value);
      if (next !== inputEl.value) inputEl.value = next;
      value = next;
    }
    focused = false;
    draw();
  }

  function onInputSelectionChange() {
    if (!prompt || busy || closing || !focused) return;
    const displayValue = currentDisplayValue();
    const caretIdx = currentCaretIndex(displayValue);
    if (caretIdx !== lastCaretIndex) {
      resetCaretBlink(performance.now());
      draw();
    }
  }

  function handleCanvasGesture(event: Event) {
    if (!prompt || busy || closing || !canInteract() || !inputScreenRect) return;
    let clientX: number | undefined;
    let clientY: number | undefined;
    if ('changedTouches' in event && (event as TouchEvent).changedTouches?.length) {
      const touch = (event as TouchEvent).changedTouches[0];
      clientX = touch.clientX;
      clientY = touch.clientY;
    } else if ('clientX' in event) {
      clientX = (event as MouseEvent | PointerEvent).clientX;
      clientY = (event as MouseEvent | PointerEvent).clientY;
    }
    if (clientX === undefined || clientY === undefined) return;
    if (!pointInRect(clientX, clientY, inputScreenRect)) return;
    if (clearScreenRect && pointInRect(clientX, clientY, clearScreenRect)) return;
    focusInput(!focused);
  }

  function onViewportChange() {
    if (!prompt || !layout || disposed) return;
    draw();
  }

  function attachListeners() {
    if (listenersAttached) return;
    listenersAttached = true;
    canvas.addEventListener('pointerup', handleCanvasGesture);
    canvas.addEventListener('touchend', handleCanvasGesture, { passive: true });
    canvas.addEventListener('click', handleCanvasGesture);
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    if (vv) {
      vv.addEventListener('resize', onViewportChange);
      vv.addEventListener('scroll', onViewportChange);
    }
  }

  function detachListeners() {
    if (!listenersAttached) return;
    listenersAttached = false;
    canvas.removeEventListener('pointerup', handleCanvasGesture);
    canvas.removeEventListener('touchend', handleCanvasGesture);
    canvas.removeEventListener('click', handleCanvasGesture);
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    if (vv) {
      vv.removeEventListener('resize', onViewportChange);
      vv.removeEventListener('scroll', onViewportChange);
    }
  }

  function ensureInput(): HTMLInputElement | null {
    if (disposed || typeof document === 'undefined' || !document.body) return null;
    if (inputEl && inputEl.isConnected) return inputEl;
    const el = document.createElement('input');
    el.type = 'text';
    el.setAttribute('autocomplete', 'off');
    el.setAttribute('autocorrect', 'off');
    el.setAttribute('autocapitalize', 'off');
    el.spellcheck = false;
    el.setAttribute('enterkeyhint', 'done');
    el.tabIndex = -1;
    el.disabled = true;
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = [
      'position:fixed',
      'left:0',
      'top:0',
      'width:1px',
      'height:1px',
      'opacity:0',
      'pointer-events:none',
      'font-size:16px',
      'line-height:16px',
      'border:0',
      'padding:0',
      'margin:0',
      'background:transparent',
      'color:transparent',
      'caret-color:transparent',
      'outline:none',
      'z-index:-1',
    ].join(';');
    el.addEventListener('compositionstart', onCompositionStart);
    el.addEventListener('compositionupdate', onCompositionUpdate);
    el.addEventListener('compositionend', onCompositionEnd);
    el.addEventListener('input', onInput);
    el.addEventListener('focus', onInputFocus);
    el.addEventListener('blur', onInputBlur);
    el.addEventListener('keyup', onInputSelectionChange);
    el.addEventListener('select', onInputSelectionChange);
    document.body.appendChild(el);
    inputEl = el;
    return el;
  }

  function computeVisibleBounds(width: number, height: number, scale: number, inset: any) {
    let left = inset.left;
    let right = width - inset.right;
    let top = inset.top;
    let bottom = height - inset.bottom;
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    const rect = canvas.getBoundingClientRect();
    if (vv && rect.width > 0 && rect.height > 0) {
      const visLeftCss = Math.max(rect.left, vv.offsetLeft) - rect.left;
      const visRightCss = Math.min(rect.right, vv.offsetLeft + vv.width) - rect.left;
      const visTopCss = Math.max(rect.top, vv.offsetTop) - rect.top;
      const visBottomCss = Math.min(rect.bottom, vv.offsetTop + vv.height) - rect.top;
      const nextLeft = Math.max(left, (visLeftCss - layout.x) / scale);
      const nextRight = Math.min(right, (visRightCss - layout.x) / scale);
      const nextTop = Math.max(top, (visTopCss - layout.y) / scale);
      const nextBottom = Math.min(bottom, (visBottomCss - layout.y) / scale);
      if (nextRight - nextLeft >= 160 && nextBottom - nextTop >= 120) {
        left = nextLeft;
        right = nextRight;
        top = nextTop;
        bottom = nextBottom;
      }
    }
    return {
      left,
      top,
      width: Math.max(160, right - left),
      height: Math.max(120, bottom - top),
      canvasRect: rect,
    };
  }

  function findNearestCaretIndex(text: string, style: TextStyle, targetX: number): number {
    if (!text.length || targetX <= 0) return 0;
    const chars = Array.from(text);
    let bestIndex = 0;
    let bestDist = targetX;
    let utf16Pos = 0;
    for (let i = 0; i < chars.length; i++) {
      utf16Pos += chars[i].length;
      const w = CanvasTextMetrics.measureText(text.slice(0, utf16Pos), style, undefined, false).width;
      const dist = Math.abs(w - targetX);
      if (dist <= bestDist) {
        bestDist = dist;
        bestIndex = utf16Pos;
      } else if (w > targetX) {
        break;
      }
    }
    return bestIndex;
  }

  function bindActionButton(hit: Graphics, action: () => void) {
    hit.eventMode = 'static';
    if (!busy) hit.cursor = 'pointer';
    hit.on('pointerdown', (event: FederatedPointerEvent) => {
      // Native focus transfer would blur the editor and rebuild the pressed
      // button before gl-ui can match the release. Hand off focus on tap.
      if (focused && event.button === 0) event.preventDefault();
    });
    hit.on('pointertap', (event: FederatedPointerEvent) => {
      event.stopPropagation();
      if (!prompt || busy || closing || !canInteract()) return;
      if (focused) canvas.focus({ preventScroll: true });
      blurInput();
      action();
    });
  }

  function draw() {
    if (!prompt || !layout || disposed) return;
    clearContent();

    const { x, y, scale, inset } = layout;
    const width = layout.width / scale;
    const height = layout.height / scale;
    layer.position.set(x, y);
    layer.scale.set(scale);
    layer.hitArea = new Rectangle(0, 0, width, height);

    const backdrop = panel(contentLayer, 0, 0, width, height, { color: 0x000000, alpha: 0.48 }, null, 0);
    backdrop.eventMode = 'static';
    backdrop.hitArea = new Rectangle(0, 0, width, height);
    backdrop.on('pointertap', () => {
      if (!busy && !closing) blurInput();
    });

    const visible = computeVisibleBounds(width, height, scale, inset);
    const availableWidth = visible.width;
    const availableHeight = visible.height;

    const card = contentLayer.addChild(new Container({ label: 'center-input-card' }));
    const w = Math.min(360, Math.max(220, availableWidth - 32));
    const inner = w - 32;

    const fontFamily = localeTypography().fontFamily;
    const titleText = prompt.title();
    if (inputEl && titleText) inputEl.setAttribute('aria-label', titleText);

    const bodyText = prompt.body?.();
    let cursorY = 64;
    if (bodyText) {
      const bodyMaxHeight = Math.max(36, availableHeight - 230);
      const body = textNode(card, bodyText, 16, 62, inner, {
        size: 16,
        align: 'center',
        maxHeight: bodyMaxHeight,
      });
      cursorY = body.y + body.height + 14;
    }

    const inputX = 16;
    const inputY = cursorY;
    const inputW = inner;
    const inputH = INPUT_HEIGHT;
    const textAreaX = inputX + INPUT_LEFT_PAD;
    const textAreaW = Math.max(40, inputW - INPUT_LEFT_PAD - CLEAR_AREA_WIDTH);

    const displayValue = currentDisplayValue();
    const hasClear = displayValue.length > 0 && !busy;
    const caretIdx = currentCaretIndex(displayValue);
    lastCaretIndex = caretIdx;

    const hasCounter =
      (prompt.maxWeight != null && typeof prompt.measureWeight === 'function')
      || prompt.maxLength != null;

    let counterNode: Text | undefined;
    let buttonY = inputY + inputH + 18;
    if (hasCounter) {
      const counterStr = prompt.maxWeight != null && prompt.measureWeight
        ? `${prompt.measureWeight(displayValue)}/${prompt.maxWeight}`
        : `${Array.from(displayValue).length}/${prompt.maxLength}`;
      counterNode = card.addChild(new Text({
        text: counterStr,
        style: new TextStyle({
          fontFamily,
          fontSize: 12,
          fontWeight: '600',
          fill: palette.muted,
          wordWrap: false,
        }),
      }));
      counterNode.x = inputX + inputW - counterNode.width;
      counterNode.y = inputY + inputH + 6;
      buttonY = Math.ceil(counterNode.y + counterNode.height + 12);
    }

    const h = buttonY + 64;
    const ratio = Math.min(1, availableWidth / w, availableHeight / h);
    const cardX = visible.left + (availableWidth - w * ratio) / 2;
    const cardY = visible.top + (availableHeight - h * ratio) / 2;
    card.scale.set(ratio);
    card.position.set(cardX, cardY);
    tipBaseY = cardY + (h * ratio) / 2;

    const base = panel(card, 0, 0, w, h, palette.card, palette.border, 14);
    card.setChildIndex(base, 0);
    base.eventMode = 'static';
    base.hitArea = new Rectangle(0, 0, w, h);
    base.on('pointertap', () => {
      if (!busy && !closing) blurInput();
    });

    panel(card, 0, 0, w, 48, palette.green, null, 14);
    panel(card, 0, 32, w, 16, palette.green, null, 0);
    const title = textNode(card, titleText, 16, 0, inner, {
      size: 20,
      weight: '850',
      color: 0xffffff,
      wrap: false,
      align: 'center',
    });
    title.y = (48 - title.height) / 2;

    // Input field box
    const box = card.addChild(new Graphics({ label: 'input-box' }));
    const activeStroke = focused && !busy;
    box
      .roundRect(inputX, inputY, inputW, inputH, 10)
      .fill(busy ? palette.gray : palette.cream)
      .stroke({
        color: activeStroke ? palette.green : palette.border,
        width: activeStroke ? 2 : 1.4,
      });

    // Clipped text & caret area
    const textStyle = new TextStyle({
      fontFamily,
      fontSize: 16,
      fontWeight: '600',
      fill: busy ? palette.muted : palette.ink,
      wordWrap: false,
    });
    const totalWidth = displayValue.length > 0
      ? CanvasTextMetrics.measureText(displayValue, textStyle, undefined, false).width
      : 0;
    const caretOffset = caretIdx > 0
      ? CanvasTextMetrics.measureText(displayValue.slice(0, caretIdx), textStyle, undefined, false).width
      : 0;
    const visibleTextW = Math.max(10, textAreaW - CARET_MARGIN);
    if (totalWidth <= visibleTextW) {
      scrollX = 0;
    } else {
      if (caretOffset - scrollX > visibleTextW) scrollX = caretOffset - visibleTextW;
      if (caretOffset - scrollX < 0) scrollX = caretOffset;
      const maxScroll = Math.max(0, totalWidth - visibleTextW);
      scrollX = Math.max(0, Math.min(scrollX, maxScroll));
    }

    const clipMask = card.addChild(new Graphics({ label: 'input-clip-mask' }));
    clipMask.rect(textAreaX, inputY + 2, textAreaW, inputH - 4).fill(0xffffff);
    const clip = card.addChild(new Container({ label: 'input-clip' }));
    clip.position.set(textAreaX, inputY);
    clip.mask = clipMask;

    if (displayValue.length > 0) {
      const valueText = clip.addChild(new Text({ text: displayValue, style: textStyle }));
      valueText.x = -scrollX;
      valueText.y = Math.round((inputH - valueText.height) / 2);
    } else if (!composing) {
      const placeholderText = prompt.placeholder?.() ?? '';
      if (placeholderText) {
        const ph = clip.addChild(new Text({
          text: placeholderText,
          style: new TextStyle({
            fontFamily,
            fontSize: 16,
            fontWeight: '500',
            fill: palette.muted,
            wordWrap: false,
          }),
        }));
        ph.x = 0;
        ph.y = Math.round((inputH - ph.height) / 2);
      }
    }

    if (focused && !busy && !closing) {
      const caretX = Math.max(0, Math.min(textAreaW - CARET_WIDTH, Math.round(caretOffset - scrollX)));
      const caretY = Math.round((inputH - CARET_HEIGHT) / 2);
      caretNode = clip.addChild(new Graphics({ label: 'input-caret' }));
      caretNode.rect(caretX, caretY, CARET_WIDTH, CARET_HEIGHT).fill(palette.ink);
      caretNode.visible = caretVisible;
    }

    // Input hit area (text portion + full box beneath clear button)
    const inputHit = card.addChild(new Container({ label: 'input-hit' }));
    inputHit.eventMode = 'static';
    inputHit.hitArea = new Rectangle(inputX, inputY, hasClear ? inputW - CLEAR_AREA_WIDTH : inputW, inputH);
    if (!busy) inputHit.cursor = 'text';
    inputHit.on('pointertap', (event: any) => {
      event?.stopPropagation?.();
      if (!prompt || busy || closing || !canInteract()) return;
      const local = event?.global ? card.toLocal(event.global) : null;
      focusInput(false);
      if (local && inputEl && displayValue.length > 0 && !composing) {
        const targetX = local.x - textAreaX + scrollX;
        const idx = findNearestCaretIndex(displayValue, textStyle, targetX);
        try {
          inputEl.setSelectionRange(idx, idx);
        } catch {
          // Ignore selection errors.
        }
        resetCaretBlink(performance.now());
        draw();
      }
    });

    // Clear button (×) when value is non-empty and not busy
    const clearX = inputX + inputW - CLEAR_AREA_WIDTH;
    if (hasClear) {
      const clearBtn = card.addChild(new Graphics({ label: 'input-clear' }));
      const cx = clearX + CLEAR_AREA_WIDTH / 2;
      const cy = inputY + inputH / 2;
      clearBtn.circle(cx, cy, 10).fill({ color: palette.muted, alpha: 0.45 });
      clearBtn
        .beginPath()
        .moveTo(cx - 3.5, cy - 3.5)
        .lineTo(cx + 3.5, cy + 3.5)
        .moveTo(cx + 3.5, cy - 3.5)
        .lineTo(cx - 3.5, cy + 3.5)
        .stroke({ color: palette.cream, width: 1.8, cap: 'round' });
      clearBtn.eventMode = 'static';
      clearBtn.hitArea = new Rectangle(clearX, inputY, CLEAR_AREA_WIDTH, inputH);
      clearBtn.cursor = 'pointer';
      clearBtn.on('pointertap', (event: any) => {
        event?.stopPropagation?.();
        if (!canInteract()) return;
        clearInputValue();
      });
    }

    // Action buttons
    const allowCancel = isCancellable();
    const tone = prompt.tone ?? 'green';
    const accent = tone === 'danger' ? 0xd13938 : tone === 'gold' ? palette.gold : palette.green;
    if (allowCancel) {
      const bw = (inner - 12) / 2;
      for (const index of [0, 1]) {
        const left = 16 + index * (bw + 12);
        const fill = busy ? palette.gray : index ? accent : palette.pale;
        const color = busy ? palette.muted : index && tone !== 'gold' ? palette.cream : palette.ink;
        if (!busy && focus === index) {
          panel(card, left - 3, buttonY - 3, bw + 6, 54, palette.ink, null, 14);
        }
        const hit = panel(card, left, buttonY, bw, 48, fill, palette.border, 11);
        const label = index ? prompt.confirm() : (prompt.cancel?.() ?? '');
        const text = textNode(card, label, left + 8, buttonY, bw - 16, {
          size: 16,
          weight: '750',
          align: 'center',
          color,
          maxHeight: 44,
        });
        text.y += (48 - text.height) / 2;
        hit.label = label;
        hit.hitArea = new Rectangle(left, buttonY, bw, 48);
        bindActionButton(hit, index === 0 ? cancel : submitConfirm);
      }
    } else {
      const bw = Math.min(inner, Math.max(180, Math.round(inner * 0.68)));
      const left = (w - bw) / 2;
      const fill = busy ? palette.gray : accent;
      const color = busy ? palette.muted : tone !== 'gold' ? palette.cream : palette.ink;
      if (!busy && focus === 1) {
        panel(card, left - 3, buttonY - 3, bw + 6, 54, palette.ink, null, 14);
      }
      const hit = panel(card, left, buttonY, bw, 48, fill, palette.border, 11);
      const label = prompt.confirm();
      const text = textNode(card, label, left + 8, buttonY, bw - 16, {
        size: 16,
        weight: '750',
        align: 'center',
        color,
        maxHeight: 44,
      });
      text.y += (48 - text.height) / 2;
      hit.label = label;
      hit.hitArea = new Rectangle(left, buttonY, bw, 48);
      bindActionButton(hit, submitConfirm);
    }

    // Sync screen rects for hidden DOM <input> and native iOS focus gesture check
    const totalScale = scale * ratio;
    const toScreenRect = (rx: number, ry: number, rw: number, rh: number): ScreenRect => ({
      left: visible.canvasRect.left + x + (cardX + rx * ratio) * scale,
      top: visible.canvasRect.top + y + (cardY + ry * ratio) * scale,
      width: rw * totalScale,
      height: rh * totalScale,
    });
    inputScreenRect = toScreenRect(inputX, inputY, inputW, inputH);
    clearScreenRect = hasClear ? toScreenRect(clearX, inputY, CLEAR_AREA_WIDTH, inputH) : null;
    syncHiddenInputStyle();

    markDirty();
  }

  function showTip(reason: string) {
    clearTip();
    const width = layout.width / layout.scale;
    const label = textNode(tipLayer, reason, 12, 0, width - 24, {
      size: 16,
      align: 'center',
      weight: '800',
      color: palette.red,
      maxLines: 2,
    });
    label.style.stroke = { color: palette.cream, width: 4, join: 'round' };
    label.y = tipBaseY - label.height / 2;
    tip = { label, started: performance.now() };
    markDirty();
  }

  function beginClose() {
    if (!prompt || closing) return;
    closing = true;
    fromAlpha = layer.alpha;
    started = performance.now();
    blurInput();
    onClosing();
    markDirty();
  }

  function cancel() {
    if (!prompt || busy || closing || !isCancellable()) return;
    beginClose();
  }

  function closeAfterConfirm() {
    if (!prompt || closing) return;
    beginClose();
  }

  async function submitConfirm() {
    if (!prompt || busy || closing || !canInteract()) return;
    if (inputEl) {
      composing = false;
      const next = sanitize(inputEl.value);
      if (next !== inputEl.value) inputEl.value = next;
      value = next;
    }
    const currentValue = value;
    const reason = prompt.validate?.(currentValue);
    if (reason) {
      showTip(reason);
      return;
    }
    const active = prompt;
    busy = true;
    blurInput();
    if (inputEl) inputEl.readOnly = true;
    draw();
    let result: Awaited<ReturnType<TextInputPrompt['onConfirm']>> = undefined;
    try {
      result = await active.onConfirm(currentValue);
    } catch (error) {
      if (prompt === active) {
        busy = false;
        if (inputEl) inputEl.readOnly = false;
        draw();
      }
      throw error;
    }
    if (prompt === active) {
      busy = false;
      if (inputEl) inputEl.readOnly = false;
      if (result === 'retry') {
        draw();
      } else {
        closeAfterConfirm();
      }
    }
  }

  function deactivateInput() {
    if (!inputEl) return;
    inputEl.blur();
    inputEl.readOnly = false;
    inputEl.disabled = true;
    inputEl.tabIndex = -1;
    inputEl.setAttribute('aria-hidden', 'true');
  }

  function finish() {
    if (!prompt) return;
    const dismiss = prompt.onDismiss;
    prompt = undefined;
    busy = false;
    closing = false;
    composing = false;
    focused = false;
    focus = -1;
    scrollX = 0;
    inputScreenRect = null;
    clearScreenRect = null;
    detachListeners();
    deactivateInput();
    clearContent();
    clearTip();
    layer.visible = false;
    onClosed();
    markDirty();
    if (dismiss) queueMicrotask(dismiss);
  }

  return {
    get active() { return !!prompt; },
    get busy() { return busy; },
    get cancellable() { return isCancellable(); },
    get inputElement() { return inputEl; },
    show(spec: TextInputPrompt) {
      if (disposed || prompt || !layout) return false;
      prompt = spec;
      busy = false;
      closing = false;
      composing = false;
      focused = false;
      focus = -1;
      scrollX = 0;
      value = sanitize(spec.defaultValue ?? '');
      const el = ensureInput();
      if (el) {
        el.readOnly = false;
        el.disabled = false;
        el.tabIndex = 0;
        el.removeAttribute('aria-hidden');
        el.value = value;
      }
      attachListeners();
      layer.visible = true;
      layer.alpha = 0;
      started = performance.now();
      resetCaretBlink(started);
      onOpen();
      draw();
      focusInput(true);
      return true;
    },
    cancel,
    reset: finish,
    refresh: draw,
    resize(nextLayout: any) {
      if (layout === nextLayout) return;
      layout = nextLayout;
      draw();
    },
    key(event: KeyboardEvent) {
      if (!prompt || busy || closing || !canInteract()) return;
      if (inputEl && event.target === inputEl) {
        if (event.isComposing || composing) return;
        if (event.key === 'Enter' && !event.repeat) {
          event.preventDefault();
          void submitConfirm();
        } else if (event.key === 'Escape') {
          event.preventDefault();
          if (isCancellable()) cancel();
        }
        return;
      }
      if (event.key === 'Escape') {
        if (isCancellable()) cancel();
      } else if (event.key === 'Enter' && !event.repeat) {
        event.preventDefault();
        if (focus === 0 && isCancellable()) cancel();
        else void submitConfirm();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        if (isCancellable()) {
          focus = focus < 0 ? Number(event.shiftKey) : 1 - focus;
        } else {
          focus = 1;
        }
        draw();
      }
    },
    update(now: number) {
      if (!prompt || disposed) return;
      if (tip) {
        const age = now - tip.started;
        tip.label.y = tipBaseY - tip.label.height / 2 - age * 0.025;
        tip.label.alpha = Math.max(0, 1 - age / TIP_MS);
        if (age >= TIP_MS) clearTip();
        markDirty();
      }
      if (focused && !busy && !closing && caretNode && !caretNode.destroyed) {
        const nextVisible = Math.floor(Math.max(0, now - caretEpoch) / BLINK_MS) % 2 === 0;
        if (nextVisible !== caretVisible) {
          caretVisible = nextVisible;
          caretNode.visible = caretVisible;
          markDirty();
        }
      }
      if (!closing && layer.alpha === 1) return;
      const progress = Math.min(1, Math.max(0, (now - started) / FADE_MS));
      layer.alpha = closing ? fromAlpha * (1 - progress) : progress;
      markDirty();
      if (closing && progress === 1) finish();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      detachListeners();
      if (inputEl) {
        deactivateInput();
        inputEl.removeEventListener('compositionstart', onCompositionStart);
        inputEl.removeEventListener('compositionupdate', onCompositionUpdate);
        inputEl.removeEventListener('compositionend', onCompositionEnd);
        inputEl.removeEventListener('input', onInput);
        inputEl.removeEventListener('focus', onInputFocus);
        inputEl.removeEventListener('blur', onInputBlur);
        inputEl.removeEventListener('keyup', onInputSelectionChange);
        inputEl.removeEventListener('select', onInputSelectionChange);
        inputEl.remove();
        inputEl = null;
      }
      prompt = undefined;
      busy = false;
      closing = false;
      composing = false;
      focused = false;
      focus = -1;
      inputScreenRect = null;
      clearScreenRect = null;
      clearContent();
      clearTip();
      layer.visible = false;
      if (!layer.destroyed) layer.destroy({ children: true });
    },
  };
}

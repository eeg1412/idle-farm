import { CanvasTextMetrics, Container, FillGradient, Graphics, Rectangle, TextStyle } from '../gl-ui/index.ts';
import { getLocale, t } from '../i18n/index.ts';
import { compact } from './numbers.ts';

export type RewardBatch = {
  sources: { key: string; category: string; description: () => string }[];
  items: { icon: string; value: bigint }[];
};

type RewardGroup = {
  sources: RewardBatch['sources'];
  items: (RewardBatch['items'][number] & { start: number })[];
  received: number;
};

const mergeMs = 1000;
const fadeInMs = 280;
const firstTileMs = 90;
const staggerMs = 150;
const growMs = 245;
const settleMs = 145;
const flashRiseMs = 120;
const flashDelayMs = growMs - flashRiseMs;
const glintDelayMs = 310;
const glintRiseMs = 145;
const flashMs = 720;
const pageMs = 2300;
const pageFadeMs = 160;
const dismissMs = 200;
const progress = (value: number) => Math.max(0, Math.min(1, value));
function smooth(value: number) {
  const p = progress(value);
  return p * p * (3 - 2 * p);
}

function drawGroup({ textNode, textStyle, drawIcon }, batch: RewardGroup, { width, height, room, span }) {
  const layer = new Container({ label: 'reward-page' });
  layer.eventMode = 'none';
  const small = room < 260;
  const size = small ? 42 : 54;
  const rowHeight = size + (small ? 29 : 35);
  // Keep all five possible reward types visible. Balance a narrow grid over two rows.
  const items = batch.items;
  const rows = Math.ceil(items.length / Math.max(1, Math.floor(span / (small ? 56 : 70))));
  const columns = Math.ceil(items.length / rows);
  const pitch = Math.min(small ? 70 : 82, span / columns);
  const textX = (width - span) / 2;
  const compactText = small || span < 300;
  const detail = { size: compactText ? 14 : 16, align: 'center', color: 0xfff7e8, weight: '600' };
  const style = new TextStyle(textStyle(span, detail));
  const categories = [...new Set(batch.sources.map(source => source.category))];
  const hint = textNode(layer, t('boot.toast.dismissRewards'), textX, 0, span,
    { size: 14, align: 'center', color: 0x68ffbd, weight: '600', wrap: false });
  const textRoom = room - rows * rowHeight - hint.height - 34;
  const title = textNode(layer, categories.map(category => t(category)).join(' · '), textX, 9, span, {
    size: compactText ? 19 : 22, align: 'center', color: 0xffdc79, weight: '800',
    maxLines: 3, maxHeight: Math.max(style.lineHeight, textRoom - style.lineHeight),
  });
  const detailY = title.y + title.height + 4;

  // Each source starts on its own line. Balance short pages (four names become 2 + 2)
  // and let a longer translation wrap within one page.
  const maxHeight = Math.max(style.lineHeight, Math.min(style.lineHeight * 3, textRoom - title.height));
  const maxLines = Math.floor(maxHeight / style.lineHeight);
  const names = batch.sources.map(source => source.description());
  const descriptions = [];
  for (let first = 0; first < names.length;) {
    const remaining = names.length - first;
    let count = Math.ceil(remaining / Math.ceil(remaining / maxLines));
    let text = names.slice(first, first + count).join('\n');
    while (count > 1 && CanvasTextMetrics.measureText(text, style).height > maxHeight) {
      count--;
      text = names.slice(first, first + count).join('\n');
    }
    descriptions.push(textNode(layer, text, textX, detailY, span, { ...detail, maxHeight }));
    first += count;
  }
  const detailHeight = Math.max(0, ...descriptions.map(label => label.height));
  for (const label of descriptions) label.y += Math.round((detailHeight - label.height) / 2);
  const top = detailY + detailHeight + 10;
  hint.y = top + rows * rowHeight + 2;
  const bandHeight = hint.y + hint.height + 9;
  layer.y = Math.round((height - bandHeight) / 2);

  const contentWidth = Math.max(title.width, hint.width, ...descriptions.map(label => label.width), columns * pitch);
  const edge = Math.max(0.04, 0.5 - (contentWidth / 2 + 14) / width);
  const gradient = new FillGradient({
    type: 'linear', start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, textureSpace: 'local',
    colorStops: [
      { offset: 0, color: 'rgba(0,0,0,0)' },
      { offset: edge, color: 'rgba(0,0,0,0.76)' },
      { offset: 1 - edge, color: 'rgba(0,0,0,0.76)' },
      { offset: 1, color: 'rgba(0,0,0,0)' },
    ],
  });
  layer.addChildAt(new Graphics().rect(0, 0, width, bandHeight).fill(gradient), 0);
  layer.once('destroyed', () => gradient.destroy());

  const tiles = items.map(({ icon, value, start }, index) => {
    const tile = layer.addChild(new Container());
    const row = Math.floor(index / columns);
    const count = Math.min(columns, items.length - row * columns);
    tile.x = Math.round(width / 2 + (index % columns - (count - 1) / 2) * pitch);
    tile.y = top + row * rowHeight;
    // Scale the framed image about its center, keeping the quantity on a fixed baseline.
    const box = tile.addChild(new Container());
    box.pivot.set(0, size / 2);
    box.y = size / 2;
    const left = -size / 2;
    box.addChild(new Graphics()
      .roundRect(left, 2, size, size, 9).fill(0xa66129)
      .roundRect(left, 0, size, size, 9).fill(0xffcb60)
      .roundRect(left + 2, 2, size - 4, size - 4, 7).fill(0xfff1c8)
      .roundRect(left + 5, 3, size - 10, 3, 1).fill(0xfffce9));
    // Reserve the image's draw order even when its texture finishes loading after the spark.
    const image = box.addChild(new Container());
    drawIcon(image, icon, left + 4, 4, size - 8);
    const amount = textNode(tile, compact(value), -pitch / 2 + 2, size + 3, pitch - 4,
      { size: small ? 15 : 17, weight: '800', color: 0xfff3d4, align: 'center', wrap: false });
    // Keep the upper ray clear of the description or the preceding row's amounts,
    // including the frame's 1.08x overshoot. Build all three star shapes once.
    const radius = small ? 9 : 11.5;
    const upper = row === 0 ? (small ? 9 : 10) : (small ? 5.5 : 8);
    const star = (length: number, waist: number) => {
      const tip = radius * length;
      const d = radius * waist;
      return [0, -upper * length, d, -d, tip, 0, d, d, 0, tip, -d, d, -tip, 0, -d, -d];
    };
    const spark = box.addChild(new Graphics()
      .circle(0, 0, Math.min(upper, radius * 0.82)).fill({ color: 0xffae17, alpha: 0.38 })
      .poly(star(1, 0.34)).fill(0xad5610)
      .poly(star(0.87, 0.26)).fill(0xffcf38)
      .poly(star(0.72, 0.19)).fill(0xffffff));
    // The midpoint of the gold corner lies at radius 8, between the 9 and 7 px arcs.
    const inset = Math.round(9 - 8 / Math.SQRT2);
    spark.position.set(size / 2 - inset, inset);
    return { box, amount, spark, start };
  });

  const pages = descriptions.length;
  const introEnd = Math.max(fadeInMs, tiles[tiles.length - 1].start +
    Math.max(growMs + settleMs, flashDelayMs + flashMs));
  function animate(age: number, descriptionAge: number) {
    // Only the description changes between pages. The title, band and totals stay put.
    const page = Math.floor(descriptionAge / pageMs) % pages;
    const phase = descriptionAge % pageMs;
    layer.alpha = progress(age / fadeInMs);
    descriptions.forEach((label, index) => {
      label.visible = index === page;
      label.alpha = pages > 1 && descriptionAge >= pageMs ? progress(phase / pageFadeMs) : 1;
      if (pages > 1) label.alpha *= progress((pageMs - phase) / pageFadeMs);
    });
    for (const { box, amount, spark, start } of tiles) {
      const elapsed = age - start;
      box.alpha = progress(elapsed / 70);
      box.scale.set(elapsed < growMs ? 0.4 + 0.68 * smooth(elapsed / growMs)
        : 1.08 - 0.08 * smooth((elapsed - growMs) / settleMs));
      amount.alpha = progress((elapsed - 95) / 150);
      const flash = elapsed - flashDelayMs;
      spark.visible = flash > 0 && flash < flashMs;
      if (spark.visible) {
        // The first peak coincides with the frame's largest size, then a smaller glint follows.
        const burst = smooth(flash / flashRiseMs) * (1 - smooth((flash - 160) / 200));
        const glint = smooth((flash - glintDelayMs) / glintRiseMs) * (1 - smooth((flash - 475) / (flashMs - 475)));
        const light = burst + 0.78 * glint;
        spark.scale.set(0.2 + 0.8 * light);
        spark.alpha = light;
      }
    }
  }
  return { layer, items, pages, animate, introEnd };
}

export function createRewardNotice(draw) {
  const layer = new Container({ label: 'reward-notice' });
  layer.visible = false;
  layer.eventMode = 'static';
  layer.interactiveChildren = false;
  layer.cursor = 'pointer';
  const queue: RewardGroup[] = [];
  let layout;
  let current: ReturnType<typeof drawGroup> | undefined;
  let age = 0;
  let descriptionStart = 0;
  let previous: number | undefined;
  let pressed: number | undefined;
  let closing: { elapsed: number; alpha: number } | undefined;

  layer.on('pointerdown', event => {
    event.stopPropagation();
    // The touch compatibility path sets isPrimary only on touchstart.
    if (!closing && event.isPrimary && event.button === 0) pressed = event.pointerId;
  });
  layer.on('pointerup', event => event.stopPropagation());
  const cancelPress = event => {
    if (event.pointerId === pressed) pressed = undefined;
  };
  layer.on('pointerupoutside', cancelPress);
  layer.on('pointercancel', cancelPress);
  layer.on('pointertap', event => {
    event.stopPropagation();
    if (event.button === 0 && event.pointerId === pressed) dismiss();
  });

  function clearGroup() {
    current?.layer.destroy({ children: true });
    current = undefined;
    draw.markDirty();
  }

  function reward(batch: RewardBatch) {
    const positive = batch.items.filter(item => item.value > 0n);
    if (!positive.length) return;
    const now = performance.now();
    let group = queue[queue.length - 1];
    if (!group || (closing && group === queue[0]) || now - group.received > mergeMs) {
      group = { sources: [], items: [], received: now };
      queue.push(group);
    }
    group.received = now;
    for (const source of batch.sources) {
      if (!group.sources.some(entry => entry.key === source.key)) group.sources.push(source);
    }
    for (const item of positive) {
      const prior = group.items.find(entry => entry.icon === item.icon);
      if (prior) prior.value += item.value;
      else {
        // The array order is the grid's reading order. Merging appends new tiles
        // after the scheduled ones without rewinding the visible group's clock.
        const last = group.items[group.items.length - 1];
        const earliest = (group === queue[0] ? age : 0) + firstTileMs;
        const start = last ? Math.max(earliest, last.start + staggerMs) : earliest;
        group.items.push({ ...item, start });
      }
    }
    if (group === queue[0]) {
      // A merge keeps the band visible and starts at the first description.
      descriptionStart = age;
      clearGroup();
    }
  }

  function resize({ width, height }, inset) {
    const span = Math.max(64, Math.min(550, width - 2 * Math.max(inset.left, inset.right) - 32));
    const room = height - 2 * Math.max(inset.top, inset.bottom, 45);
    const locale = getLocale();
    if (layout && layout.width === width && layout.height === height && layout.span === span &&
        layout.room === room && layout.locale === locale) return;
    layout = { width, height, span, room, locale };
    layer.hitArea = new Rectangle(0, 0, width, height);
    // Reflow can change which descriptions fit together on one page.
    if (current) {
      if (!closing) descriptionStart = age;
      clearGroup();
    }
  }

  function pause() {
    if (previous !== undefined) draw.stopReward?.();
    previous = undefined;
    pressed = undefined;
  }

  function playEntranceCue(items: RewardGroup['items'], before: number) {
    // Use visible animation time, never a timer. A late frame may only play a
    // cue from the last half stagger, so missed notes cannot pile up on resume.
    const since = Math.max(before, age - staggerMs / 2);
    const last = items.length - 1;
    const spark = items[last].start + growMs;
    const glint = items[last].start + flashDelayMs + glintDelayMs + glintRiseMs;
    if (since < glint && glint <= age) return draw.rewardCue?.('glint', last);
    if (since < spark && spark <= age) return draw.rewardCue?.('spark', last);
    for (let index = last; index >= 0; index--) {
      const { start } = items[index];
      if (since < start && start <= age) return draw.rewardCue?.('pop', index);
    }
  }

  function dismiss() {
    if (!layer.visible || closing) return;
    // Freeze the current pose, including a partially completed entrance. The hit
    // area stays in place until the visible group has faded out completely.
    closing = { elapsed: 0, alpha: current?.layer.alpha ?? progress(age / fadeInMs) };
    pressed = undefined;
    previous = performance.now();
    draw.rewardCue?.('close', 0);
    draw.markDirty();
  }

  function update(now: number, visible: boolean) {
    if (!queue.length || !layout || !layer.parent) return;
    if (!visible) {
      if (layer.visible) {
        layer.visible = false;
        draw.markDirty();
      }
      pause();
      return;
    }
    const before = age;
    const delta = Math.max(0, now - (previous ?? now));
    previous = now;
    if (closing) {
      closing.elapsed += delta;
      if (closing.elapsed >= dismissMs) {
        queue.shift();
        closing = undefined;
        layer.visible = false;
        age = descriptionStart = 0;
        pause();
        clearGroup();
        // Only normal dismissal of the last group releases waiting presentations.
        if (!queue.length) draw.onEmpty?.();
        return;
      }
    } else age += delta;
    if (age === 0) return;
    if (!current) {
      current = drawGroup(draw, queue[0], layout);
      layer.addChild(current.layer);
    } else if (!closing && layer.visible && before >= current.introEnd) {
      if (current.pages <= 1) return;
      const from = before - descriptionStart;
      const to = age - descriptionStart;
      if (Math.floor(from / pageMs) === Math.floor(to / pageMs) &&
          from % pageMs >= pageFadeMs && to % pageMs < pageMs - pageFadeMs) return;
    }
    layer.visible = true;
    current.animate(age, age - descriptionStart);
    if (closing) current.layer.alpha = closing.alpha * (1 - closing.elapsed / dismissMs);
    else if (before < current.introEnd && age > before) playEntranceCue(current.items, before);
    draw.markDirty();
  }

  function reset() {
    queue.length = 0;
    closing = undefined;
    layer.visible = false;
    age = descriptionStart = 0;
    pause();
    clearGroup();
  }

  return {
    layer, resize, reward, update, pause, reset, dismiss,
    get pending() { return queue.length > 0; },
    get active() { return layer.visible && Boolean(layer.parent); },
    get items() { return current?.items ?? []; },
  };
}

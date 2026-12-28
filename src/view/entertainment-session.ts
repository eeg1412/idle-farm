import { Rectangle, type Container, type Texture } from '../gl-ui/index.ts';
import {
  sanitizeManorAppearance,
  type ManorExpressionId,
  type ManorOwnerAppearance,
} from '../game/manor-profile.ts';
import { t } from '../i18n/index.ts';
import type { EntertainmentExpression } from './entertainment-ui.ts';
import {
  createManorOwnerAvatarTexture,
  createManorOwnerFullTexture,
  manorAppearanceKey,
} from './manor-owner-2d.ts';
import type { OccupiedRect } from './cloud-save-indicator.ts';

// State shared by the entertainment pages (Mahjong Parlor, Board Game Club): the manor owner's
// portraits and the serialized match actions. Rebuilding the page is left to the callbacks.

/**
 * Tap targets shown under `layers`, in `root` coordinates, for the cloud save capsule to keep clear of.
 * Left out: clipped content, which scrolls, and surfaces over a quarter of the screen, which are
 * backdrops.
 */
export function tapTargetRects(root: Container, layers: readonly Container[],
  screen: { width: number; height: number }): OccupiedRect[] {
  const rects: OccupiedRect[] = [];
  const largest = screen.width * screen.height / 4;
  const visit = (node: Container) => {
    if (node.destroyed || !node.visible || node.eventMode === 'none' || node.mask) return;
    if (node.isInteractive()) {
      let from;
      let to;
      if (node.hitArea instanceof Rectangle) {
        const { x, y, width, height } = node.hitArea;
        from = root.toLocal({ x, y }, node);
        to = root.toLocal({ x: x + width, y: y + height }, node);
      } else {
        const { minX, minY, maxX, maxY } = node.getBounds();
        from = root.toLocal({ x: minX, y: minY });
        to = root.toLocal({ x: maxX, y: maxY });
      }
      const width = to.x - from.x;
      const height = to.y - from.y;
      if (width > 0 && height > 0 && width * height <= largest) rects.push({ x: from.x, y: from.y, width, height });
    }
    if (node.interactiveChildren === false) return;
    for (const child of node.children) visit(child);
  };
  for (const layer of layers) visit(layer);
  return rects;
}

type CachedManorTex = { texture: Texture; destroy: () => void };

function toManorExpression(expr: EntertainmentExpression): ManorExpressionId {
  return expr === 'sad' ? 'unhappy' : expr;
}

export function createPlayerPortraits(opts: {
  getWorld: () => any;
  isDisposed: () => boolean;
  youLabel: () => string;
  onAvatarReady: () => void;
  onFullReady: () => void;
  onFullFailed: () => void;
}) {
  const avatarCache = new Map<string, CachedManorTex>();
  const fullCache = new Map<string, CachedManorTex>();
  const pending = new Set<string>();
  // Full portraits that could not be made: not requested again until the next match or appearance.
  const failedFulls = new Set<string>();

  function appearanceOf(world: any = opts.getWorld()): ManorOwnerAppearance {
    return sanitizeManorAppearance(world?.manorProfile?.appearance);
  }

  function appearanceSig(world: any = opts.getWorld()): string {
    return manorAppearanceKey(appearanceOf(world), 'smile');
  }

  function ownerName(world: any = opts.getWorld()): string {
    const raw = world?.manorProfile?.ownerName;
    return typeof raw === 'string' ? raw.trim() : '';
  }

  function displayName(): string {
    const base = ownerName() || t('manorProfile.defaultOwnerName');
    return `${base}(${opts.youLabel()})`;
  }

  function store(cache: Map<string, CachedManorTex>, key: string, created: CachedManorTex): void {
    const existing = cache.get(key);
    if (existing && existing !== created) existing.destroy();
    cache.set(key, created);
  }

  function liveTexture(cache: Map<string, CachedManorTex>, key: string): Texture | undefined {
    const cached = cache.get(key);
    return cached && !cached.texture.destroyed ? cached.texture : undefined;
  }

  function avatarTexture(expr: EntertainmentExpression = 'smile'): Texture | undefined {
    const appearance = appearanceOf();
    const manorExpr = toManorExpression(expr);
    const key = manorAppearanceKey(appearance, manorExpr);
    const cached = liveTexture(avatarCache, key);
    if (cached) return cached;

    const pendingKey = `avatar:${key}`;
    if (!pending.has(pendingKey)) {
      pending.add(pendingKey);
      const expectedSig = manorAppearanceKey(appearance, 'smile');
      void createManorOwnerAvatarTexture(appearance, manorExpr, 128).then(
        (created) => {
          pending.delete(pendingKey);
          if (opts.isDisposed() || appearanceSig() !== expectedSig) {
            created.destroy();
            return;
          }
          store(avatarCache, key, created);
          opts.onAvatarReady();
        },
        () => {
          pending.delete(pendingKey);
        },
      );
    }

    return manorExpr !== 'smile'
      ? liveTexture(avatarCache, manorAppearanceKey(appearance, 'smile'))
      : undefined;
  }

  function avatarReady(expr: EntertainmentExpression): boolean {
    return Boolean(liveTexture(avatarCache, manorAppearanceKey(appearanceOf(), toManorExpression(expr))));
  }

  function fullTexture(expr: EntertainmentExpression = 'happy'): Texture | undefined {
    const appearance = appearanceOf();
    const manorExpr = toManorExpression(expr);
    const key = manorAppearanceKey(appearance, manorExpr);
    const cached = liveTexture(fullCache, key);
    if (cached) return cached;

    const pendingKey = `full:${key}`;
    if (!pending.has(pendingKey) && !failedFulls.has(key)) {
      pending.add(pendingKey);
      const expectedSig = manorAppearanceKey(appearance, 'smile');
      void createManorOwnerFullTexture(appearance, manorExpr).then(
        (created) => {
          pending.delete(pendingKey);
          if (opts.isDisposed() || appearanceSig() !== expectedSig) {
            created.destroy();
            return;
          }
          store(fullCache, key, created);
          opts.onFullReady();
        },
        () => {
          pending.delete(pendingKey);
          if (opts.isDisposed() || appearanceSig() !== expectedSig) return;
          // Marked before the callback's rebuild, which then draws the avatar instead of requesting again.
          failedFulls.add(key);
          opts.onFullFailed();
        },
      );
    }

    if (manorExpr !== 'smile') {
      const smile = liveTexture(fullCache, manorAppearanceKey(appearance, 'smile'));
      if (smile) return smile;
    }
    if (manorExpr !== 'happy') {
      return liveTexture(fullCache, manorAppearanceKey(appearance, 'happy'));
    }
    return undefined;
  }

  function fullFailed(): boolean {
    return failedFulls.has(manorAppearanceKey(appearanceOf(), toManorExpression('happy')));
  }

  function clearFailed(): void {
    failedFulls.clear();
  }

  function clear(): void {
    for (const entry of avatarCache.values()) entry.destroy();
    avatarCache.clear();
    for (const entry of fullCache.values()) entry.destroy();
    fullCache.clear();
    pending.clear();
    failedFulls.clear();
  }

  return {
    appearanceSig,
    ownerName,
    displayName,
    avatarTexture,
    avatarReady,
    fullTexture,
    fullFailed,
    clearFailed,
    clear,
  };
}

// Serialized transaction queue (prevents colliding with quietAction's waiting lock)
export function createMatchActionQueue<S extends { phase: string }>(opts: {
  isDisposed: () => boolean;
  save?: (snapshot: S) => Promise<unknown>;
}) {
  let chain: Promise<void> = Promise.resolve();
  let queuedSnapshot: S | null = null;
  let saveLoopScheduled = false;
  let allowSaveAfterDispose = false;

  function enqueue<T>(fn: () => Promise<T>, allowAfterDispose = false): Promise<T | undefined> {
    const run = async (): Promise<T | undefined> => {
      if (opts.isDisposed() && !allowAfterDispose) return undefined;
      return await fn();
    };
    const next = chain.then(run, run);
    chain = next.then(
      () => undefined,
      () => undefined,
    );
    return next;
  }

  /** Saves only the latest queued snapshot; returns whether this one was accepted. */
  function queueSave(snapshot: S, allowAfterDispose = false): boolean {
    const { save } = opts;
    if (!save || snapshot.phase === 'match_end') return false;
    if (allowAfterDispose) allowSaveAfterDispose = true;
    queuedSnapshot = snapshot;
    if (saveLoopScheduled) return true;
    saveLoopScheduled = true;
    void enqueue(async () => {
      saveLoopScheduled = false;
      while (queuedSnapshot) {
        if (opts.isDisposed() && !allowSaveAfterDispose) {
          queuedSnapshot = null;
          return;
        }
        const snap = queuedSnapshot;
        queuedSnapshot = null;
        if (snap.phase === 'match_end') continue;
        await save(snap);
      }
      allowSaveAfterDispose = false;
    }, true);
    return true;
  }

  function dropQueuedSave(): void {
    queuedSnapshot = null;
  }

  return { enqueue, queueSave, dropQueuedSave };
}

/** Runs one start or abandon transaction with the page marked pending until it settles. */
export function runMatchAction(opts: {
  queue: { enqueue<T>(fn: () => Promise<T>, allowAfterDispose?: boolean): Promise<T | undefined> };
  isDisposed: () => boolean;
  setPending: (pending: boolean) => void;
  before: () => void;
  action: () => Promise<void>;
  after: () => void;
}): void {
  opts.setPending(true);
  opts.before();
  void opts.queue.enqueue(async () => {
    try {
      await opts.action();
    } finally {
      opts.setPending(false);
      if (!opts.isDisposed()) opts.after();
    }
  });
}

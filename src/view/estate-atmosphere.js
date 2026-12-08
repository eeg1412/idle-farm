import { Container, Rectangle, Sprite, Texture } from 'pixi.js';
import {
  estateAtmosphereTiming, estateBirdCount, estateBirdPassAt, estateBirdPose, estateBirdRoute,
} from './estate-atmosphere-layout.js';
import { mountEstateFireflies } from './estate-fireflies.js';
import { assetUrl } from './asset-url.js';

// Session-wide visible flight clock. A map instance may be destroyed when a
// non-map page is built and recreated on return or rotation; the clock and the
// highest pass ever started survive that, so only the first post-opening map
// guarantees pass zero and later passes follow passEveryMs. Only active,
// texture-ready map ticks advance it; it is never persisted. `decidedPass` is
// the highest pass whose daylight launch draw has been taken (launched or
// skipped); a pass is drawn once per session and never redrawn.
const estateBirdSession = { elapsed: 0, startedPass: -1, decidedPass: -1, advancedAt: undefined };

export const estateBirdAssetPath = 'art/estate/atmosphere/birds.webp';

// The fixed bird URL uses the existing pinned animation/Assets cache. This instance
// owns only its sprites and four Texture views, never their shared source.
// `span` ({ left, width }, map-local) is the frame's horizontal extent: a landscape map column is
// narrower than the frame and the sky covers all of it. Bird size still follows the map `width`.
export function mountEstateAtmosphere(parent, {
  width, height, span = { left: 0, width }, loadImage, markDirty, firefliesEnabled = false,
}) {
  const spanLeft = span.left;
  const spanWidth = span.width;
  const spanRight = spanLeft + spanWidth;
  const wide = spanLeft !== 0 || spanWidth !== width;
  // Across a wider span a flock keeps the column's flight speed: its flight lasts longer by the
  // route-length ratio, capped so a pass still ends before the next one starts.
  const { flightMs: baseFlightMs, passEveryMs, birdDelayMs, firstBirdMs, flapMs } = estateAtmosphereTiming;
  const flightStretch = wide ? Math.max(1, Math.min((spanWidth + width * 0.2) / (width * 1.2),
    (passEveryMs - (estateBirdCount - 1) * birdDelayMs - 1000) / baseFlightMs)) : 1;
  const layer = parent.addChild(new Container({ label: 'estate-atmosphere' }));
  layer.eventMode = 'none';
  layer.interactiveChildren = false;
  const birds = Array.from({ length: estateBirdCount }, (_, index) => {
    const sprite = layer.addChild(new Sprite({ label: `estate-bird-${index}`, roundPixels: true }));
    sprite.eventMode = 'none';
    sprite.anchor.set(0.5);
    sprite.visible = false;
    return sprite;
  });
  const fireflies = firefliesEnabled ? mountEstateFireflies(layer, width, height, span) : undefined;
  const birdPoses = birds.map(() => ({}));
  let disposed = false;
  let requested = false;
  let birdTexture;
  let frames;
  let viewportTop = 0;
  let viewportHeight = 0;
  const flightRoute = {};
  const routeSamples = Array(5).fill(0);
  let flightPass = -1;
  let flightEndsAt;
  // A recreated instance never replays a pass already started by an earlier
  // instance; if that pass is still in its window, this instance stays hidden
  // until the next timer pass.
  const minPass = estateBirdSession.startedPass + 1;
  let lastNow;
  let lastPaint = -Infinity;
  // Launch probability per pass; birds stay opaque at every daylight.
  let daylight = 1;
  let tint = 0xffffff;

  function request() {
    if (requested) return;
    requested = true;
    // Failure is optional decoration: do not register atlas preparation or
    // revive the already completed opening task registry.
    Promise.resolve(loadImage(assetUrl(estateBirdAssetPath))).then((texture) => {
      if (!disposed && !layer.destroyed && texture?.width === 512 && texture.height === 128) {
        birdTexture = texture;
        markDirty();
      }
    }).catch(() => {});
  }

  function release() {
    if (disposed) return;
    disposed = true;
    // The holder destroys sprites. Texture.destroy(false) releases only these
    // four subframes; loadAnimationImage/Assets retains the common source.
    for (const texture of frames ?? []) texture.destroy(false);
    frames = undefined;
    birdTexture = undefined;
  }
  // The holder, rather than its current map parent, owns this lifetime. It can
  // be parked across an equivalent map rebuild before the old parent dies.
  layer.once('destroyed', release);

  // The column pose on a clock slowed by `flightStretch` within this bird's flight; wing beats
  // keep their real-time rate.
  function stretchedPose(elapsed, index) {
    const start = firstBirdMs + flightPass * passEveryMs + index * birdDelayMs;
    const local = elapsed - start;
    const pose = estateBirdPose(start + local / flightStretch, index, width, flightRoute, birdPoses[index]);
    pose.frame = Math.floor(Math.max(0, local) / flapMs + index) % 4;
    return pose;
  }

  const atmosphere = {
    matches(nextWidth, nextHeight, nextFirefliesEnabled = false, nextSpan = { left: 0, width: nextWidth }) {
      return !disposed && width === nextWidth && height === nextHeight && firefliesEnabled === nextFirefliesEnabled &&
        spanLeft === nextSpan.left && spanWidth === nextSpan.width;
    },
    pause() {
      lastNow = undefined;
      fireflies?.pause();
    },
    // `amount` only gates future launches; `nextTint` follows the terrain tint.
    // Returns true when a visible bird's color changed.
    setDaylight(amount, nextTint) {
      daylight = amount;
      if (nextTint === undefined || tint === nextTint) return false;
      tint = nextTint;
      let changed = false;
      for (const bird of birds) {
        bird.tint = nextTint;
        if (bird.visible) changed = true;
      }
      return changed;
    },
    setFireflyNightLevel(level) { return fireflies?.setNightLevel(level); },
    updateFireflies(now, active) { return fireflies?.update(now, active); },
    park() {
      atmosphere.pause();
      layer.removeFromParent();
      return atmosphere;
    },
    attach(nextParent) {
      nextParent.addChild(layer);
      atmosphere.pause();
      return atmosphere;
    },
    destroy() {
      if (!layer.destroyed) layer.destroy({ children: true });
      else release();
    },
    setViewport(scroll, visibleHeight) {
      const top = Math.max(0, Math.min(height, scroll));
      const visible = Math.max(0, Math.min(visibleHeight, height - top));
      if (viewportTop !== top || viewportHeight !== visible) lastPaint = -Infinity;
      viewportTop = top;
      viewportHeight = visible;
      fireflies?.setViewport(top, visible);
    },
    update(now, active, allowNewPasses) {
      if (disposed || layer.destroyed) return false;
      // Let a flock already in flight finish. Rain or night otherwise pauses the
      // launch clock, with no per-frame work beyond this check.
      const canLaunch = allowNewPasses && daylight > 0.015;
      if (!active || viewportHeight <= 0 || (!canLaunch && flightEndsAt === undefined)) {
        lastNow = undefined;
        return false;
      }
      request();
      if (birdTexture && !birdTexture.destroyed && !frames) {
        frames = Array.from({ length: 4 }, (_, index) => new Texture({
          source: birdTexture.source, frame: new Rectangle(index * 128, 0, 128, 128),
        }));
      }
      // Download and atlas preparation do not consume visible flight time. The
      // first ready, active post-opening map tick of the session therefore
      // starts pass zero even after a slow request.
      if (!frames) {
        lastNow = undefined;
        return false;
      }
      // Reset on every inactive tick. Also cap an unobserved browser suspension
      // so restoration never fast-forwards a flock across the map.
      // The shared clock advances at most once per frame timestamp.
      if (lastNow !== undefined && estateBirdSession.advancedAt !== now) {
        estateBirdSession.elapsed += Math.max(0, Math.min(80, now - lastNow));
      }
      estateBirdSession.advancedAt = now;
      lastNow = now;
      const elapsed = estateBirdSession.elapsed;
      if (elapsed - lastPaint < 1000 / 30) return false;
      lastPaint = elapsed;
      let changed = false;
      if (frames) {
        // Pin a pass to the map location where it started. Scrolling moves the
        // world beneath the shared viewport mask instead of dragging the birds.
        const pass = estateBirdPassAt(elapsed);
        // Each pass takes one display-only launch draw against the current
        // daylight; a skipped pass stays hidden and is never redrawn, even by a
        // recreated instance. Rain or night leaves the pass undecided.
        let launch = false;
        if (canLaunch && pass >= minPass && pass !== flightPass && pass > estateBirdSession.decidedPass) {
          estateBirdSession.decidedPass = pass;
          launch = Math.random() < daylight;
        }
        if (launch) {
          flightPass = pass;
          flightEndsAt = firstBirdMs + pass * passEveryMs + baseFlightMs * flightStretch + (birds.length - 1) * birdDelayMs;
          if (pass > estateBirdSession.startedPass) estateBirdSession.startedPass = pass;
          // Display-only randomness is sampled once, never during this pass's
          // motion, and is independent of game seeds and saved state.
          for (let index = 0; index < routeSamples.length; index += 1) routeSamples[index] = Math.random();
          estateBirdRoute(width, viewportTop, viewportHeight, routeSamples, flightRoute);
          // Put the leading bird at the visible edge immediately on the first
          // pass; later passes retain their full off-map entry routes.
          if (pass === 0) flightRoute.startX = width * (flightRoute.direction > 0 ? -0.02 : 1.02);
          if (wide) {
            // Enter and leave outside the frame span instead of the column.
            const entry = pass === 0 ? 0.02 : 0.10;
            flightRoute.startX = flightRoute.direction > 0 ? spanLeft - width * entry : spanRight + width * entry;
            flightRoute.endX = flightRoute.direction > 0 ? spanRight + width * 0.10 : spanLeft - width * 0.10;
          }
        }
        for (let index = 0; index < birds.length; index += 1) {
          const bird = birds[index];
          if (pass !== flightPass) {
            // No local route for an earlier instance's pass, a launch blocked by
            // rain or night, or a pass skipped by its daylight draw.
            if (bird.visible) changed = true;
            bird.visible = false;
            continue;
          }
          const pose = flightStretch === 1 ? estateBirdPose(elapsed, index, width, flightRoute, birdPoses[index])
            : stretchedPose(elapsed, index);
          if (bird.visible !== pose.visible) changed = true;
          bird.visible = pose.visible;
          if (!pose.visible) continue;
          bird.texture = frames[pose.frame];
          bird.position.set(pose.x, pose.y);
          bird.width = pose.size;
          bird.height = pose.size;
          bird.scale.x = Math.abs(bird.scale.x) * pose.direction;
          bird.alpha = pose.alpha;
          changed = true;
        }
        if (flightEndsAt !== undefined && elapsed >= flightEndsAt) flightEndsAt = undefined;
      }
      if (changed) markDirty();
      return changed;
    },
  };
  // The game supplies an optional pinned loader, so a mounted map can fetch the
  // atlas during the opening without changing its task/completion registry.
  request();
  return atmosphere;
}

import { Container, Rectangle, Sprite, Texture } from 'pixi.js';
import { estateAtmosphereTiming, estateBirdCount } from './estate-atmosphere-layout.js';
import { assetUrl } from './asset-url.js';

// Session-wide flight state, independent of the camera and of map rebuilds: the visible flight clock
// and the current flight (route in map coordinates, start time, duration). Panning, zooming, a
// homeViewKey rebuild or placement mode never resets or ends a flight; a new map instance continues
// it. Only active, texture-ready map ticks advance the clock; it is never persisted.
const estateBirdSession = { elapsed: 0, advancedAt: undefined, flight: undefined, nextStart: estateAtmosphereTiming.firstBirdMs };

export const estateBirdAssetPath = 'art/estate/atmosphere/birds.webp';

// Flock speed in map pixels per millisecond (the former 1.2-screen crossing of a 390px map in 2.45 s),
// and the reference width for the flock's size, spacing and curve.
const flockSpeed = 390 * 1.2 / estateAtmosphereTiming.flightMs;
const flockReference = 390;
const restBetweenFlightsMs = 2000;

// A flight crosses the whole map box from one outer edge to the other, in map coordinates.
function planFlight(box, startedAt) {
  const spanX = box.right - box.left;
  const spanY = box.bottom - box.top;
  const margin = flockReference * 0.1;
  const direction = Math.random() < 0.5 ? 1 : -1;
  const low = box.top + spanY * 0.15;
  const high = box.bottom - spanY * 0.2;
  const startY = low + (high - low) * Math.random();
  const startX = direction > 0 ? box.left - margin : box.right + margin;
  const endX = direction > 0 ? box.right + margin : box.left - margin;
  const endY = Math.max(low, Math.min(high, startY + (Math.random() * 2 - 1) * spanX * 0.2));
  const duration = Math.hypot(endX - startX, endY - startY) / flockSpeed;
  return {
    startedAt, duration, direction, startX, startY, endX, endY,
    formationGap: flockReference * (0.035 + Math.random() * 0.02),
    curve: spanX * (Math.random() * 2 - 1) * 0.028,
  };
}

// The fixed bird URL uses the existing pinned animation/Assets cache. This instance owns only its
// sprites and four Texture views, never their shared source.
export function mountEstateAtmosphere(parent, { width, height, loadImage, markDirty }) {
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
  let disposed = false;
  let requested = false;
  let birdTexture;
  let frames;
  let mapBox;
  let view;
  let lastNow;
  let lastPaint = -Infinity;
  let daylight = 1;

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

  const atmosphere = {
    // Flights live in map coordinates and session state, so any screen size reuses this instance.
    matches() { return !disposed; },
    pause() { lastNow = undefined; },
    setDaylight(amount) {
      if (daylight === amount) return false;
      daylight = amount;
      layer.alpha = amount;
      layer.visible = amount > 0.015;
      return true;
    },
    park() {
      lastNow = undefined;
      layer.removeFromParent();
      return atmosphere;
    },
    attach(nextParent) {
      nextParent.addChild(layer);
      lastNow = undefined;
      lastPaint = -Infinity;
      return atmosphere;
    },
    destroy() {
      if (!layer.destroyed) layer.destroy({ children: true });
      else release();
    },
    // The whole map's box (flights cross it) and the visible map rectangle (only birds meeting it are
    // drawn), both in this layer's map coordinates.
    setMap(box, visible) {
      mapBox = box;
      view = visible;
      lastPaint = -Infinity;
    },
    update(now, active) {
      if (disposed || layer.destroyed) return false;
      if (!active || !mapBox || daylight <= 0.015) {
        lastNow = undefined;
        return false;
      }
      request();
      if (birdTexture && !birdTexture.destroyed && !frames) {
        frames = Array.from({ length: 4 }, (_, index) => new Texture({
          source: birdTexture.source, frame: new Rectangle(index * 128, 0, 128, 128),
        }));
      }
      // Download and atlas preparation do not consume visible flight time.
      if (!frames) {
        lastNow = undefined;
        return false;
      }
      // Cap an unobserved browser suspension so restoration never fast-forwards a flock across the
      // map. The shared clock advances at most once per frame timestamp.
      if (lastNow !== undefined && estateBirdSession.advancedAt !== now) {
        estateBirdSession.elapsed += Math.max(0, Math.min(80, now - lastNow));
      }
      estateBirdSession.advancedAt = now;
      lastNow = now;
      const elapsed = estateBirdSession.elapsed;
      if (elapsed - lastPaint < 1000 / 30) return false;
      lastPaint = elapsed;
      const { birdDelayMs, flapMs, passEveryMs } = estateAtmosphereTiming;
      let flight = estateBirdSession.flight;
      const flightEnd = flight ? flight.startedAt + flight.duration + (estateBirdCount - 1) * birdDelayMs : -Infinity;
      if (elapsed >= estateBirdSession.nextStart && elapsed >= flightEnd) {
        // Display-only randomness, sampled once per flight, independent of game seeds and saved state.
        flight = planFlight(mapBox, elapsed);
        estateBirdSession.flight = flight;
        estateBirdSession.nextStart = elapsed + Math.max(passEveryMs, flight.duration + restBetweenFlightsMs);
      }
      let changed = false;
      for (let index = 0; index < birds.length; index += 1) {
        const bird = birds[index];
        const local = flight ? elapsed - flight.startedAt - index * birdDelayMs : -1;
        const flying = Boolean(flight) && local >= 0 && local < flight.duration;
        let visible = false;
        let x = 0;
        let y = 0;
        let size = 0;
        if (flying) {
          const progress = local / flight.duration;
          x = flight.startX + (flight.endX - flight.startX) * progress;
          y = flight.startY + (flight.endY - flight.startY) * progress + index * flight.formationGap +
            Math.sin(progress * Math.PI) * flight.curve;
          size = Math.max(42, Math.min(46, flockReference * 0.115)) - index * 0.5;
          // Off screen a bird keeps flying; it is drawn again when it comes back into view.
          visible = !view || (x + size / 2 > view.left && x - size / 2 < view.right &&
            y + size / 2 > view.top && y - size / 2 < view.bottom);
        }
        if (bird.visible !== visible) changed = true;
        bird.visible = visible;
        if (!visible) continue;
        bird.texture = frames[Math.floor(local / flapMs + index) % 4];
        bird.position.set(x, y);
        bird.width = size;
        bird.height = size;
        bird.scale.x = Math.abs(bird.scale.x) * flight.direction;
        bird.alpha = 0.82;
        changed = true;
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

// The estate's rain.
// The harbour scene and the outdoor manager backgrounds read the same session.
const transitionMs = 8000;
const interval = () => (10 + Math.random() * 20) * 60000;

// Scene artwork and spoken lines switch at the midpoint of the same transition.
export const isRaining = (rain: number) => rain >= 0.5;

// Staff respond to the first drops and keep their coats on through a lull.
export const needsRainwear = (rain: number, wearing: boolean) => rain >= (wearing ? 0.09 : 0.17);

// A view-owned session: neither the world nor saved/game random sequences are
// involved. The application clock continues on other pages.
export function createEstateWeatherSession() {
  let started = false;
  let decided = false;
  let lastNow: number | undefined;
  let elapsed = 0;
  let rain = 0;
  let fromRain = 0;
  let targetRain = 0;
  let changeAt = 0;
  let nextChange = Infinity;
  let sunnyLock = false;
  function decide() {
    if (decided) return;
    decided = true;
    rain = targetRain = fromRain = sunnyLock || Math.random() < 0.8 ? 0 : 1;
  }
  return {
    // Settles the first weather while the opening screen still covers the map, so the map's first
    // frame already shows it. Fading the rain in after the reveal would redraw the cached terrain
    // in every frame of the fade. The clock stays stopped until start().
    prepare() {
      if (!started) decide();
    },
    start(now: number) {
      if (started) return;
      started = true;
      lastNow = now;
      decide();
      nextChange = sunnyLock ? Infinity : interval();
    },
    // The new-estate introduction keeps the sky clear without sampling. The
    // next independent sample follows the ordinary interval from release time.
    setSunnyLock(locked: boolean) {
      const next = Boolean(locked);
      if (next === sunnyLock) return;
      sunnyLock = next;
      if (next) {
        rain = targetRain = fromRain = 0;
        nextChange = Infinity;
      } else if (started) {
        nextChange = elapsed + interval();
      } else {
        // The lock forced a clear sky. The session has not begun, so it still draws its own.
        decided = false;
      }
    },
    pause() { lastNow = undefined; },
    update(now: number, foreground: boolean) {
      if (!started || !foreground) { lastNow = undefined; return; }
      const delta = lastNow === undefined ? 0 : Math.max(0, now - lastNow);
      lastNow = now;
      elapsed += delta;
      while (!sunnyLock && elapsed >= nextChange) {
        const nextRain = Math.random() < 0.8 ? 0 : 1;
        const scheduledAt = nextChange;
        nextChange += interval();
        // Every interval samples independently. Repeating the current weather
        // preserves its transition.
        if (nextRain === targetRain) continue;
        fromRain = targetRain;
        targetRain = nextRain;
        changeAt = scheduledAt;
      }
      const progress = Math.min(1, Math.max(0, (elapsed - changeAt) / transitionMs));
      const eased = progress * progress * (3 - 2 * progress);
      rain = fromRain + (targetRain - fromRain) * eased;
    },
    get rain() { return rain; },
  };
}

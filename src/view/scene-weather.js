import { Container, Sprite, Texture } from 'pixi.js';

const hour = 3600;
const minute = 60;

export const sceneVariants = ['dawn', 'sunset', 'night', 'rain-day', 'rain-night'];
export const sceneVariantPath = (path, variant) => variant === 'day' ? path
  : path.replace(/^art\/(.*)\.webp$/, 'art/scene-variants/$1-' + variant + '.webp');

export function inNightShift(second) {
  return second < 6 * hour || second >= 22 * hour;
}

export function sceneVariantAt({ second, sunrise, sunset }, rainy) {
  const night = second < sunrise - 30 * minute || second >= sunset + 35 * minute;
  if (rainy) return night ? 'rain-night' : 'rain-day';
  if (night) return 'night';
  if (second < sunrise + 75 * minute) return 'dawn';
  if (second >= sunset - 65 * minute) return 'sunset';
  return 'day';
}

export const sceneActorTints = {
  day: 0xffffff,
  dawn: 0xffe6d8,
  sunset: 0xffc396,
  night: 0x829aca,
  'rain-day': 0xb6cbd4,
  'rain-night': 0x8099b8,
};

const rainFrameMs = 1000 / 30;
const drift = 0.33;
const unitFraction = (number) => number - Math.floor(number);

// One sprite pool per visible scene. Regions use the scene's native coordinates
// so the mine opening and covered areas stay dry through cropping and resizing.
export function mountSceneRain(parent, { x = 0, y = 0, width, height, sheltered } = {}) {
  const layer = parent.addChild(new Container({ label: 'scene-rain' }));
  layer.eventMode = 'none';
  layer.visible = false;
  let drops;
  let lastFrame;
  let lastAmount;
  return (now, amount) => {
    if (amount < 0.02) {
      const wasVisible = layer.visible;
      layer.visible = false;
      return wasVisible;
    }
    const frame = Math.floor(now / rainFrameMs);
    if (layer.visible && frame === lastFrame && amount === lastAmount) return false;
    lastFrame = frame;
    lastAmount = amount;
    drops ??= Array.from({ length: Math.max(11, Math.round(width * height / 4500)) }, (_, index) => {
      const sprite = layer.addChild(new Sprite({ texture: Texture.WHITE, roundPixels: true }));
      const fraction = unitFraction(index * 0.61803398875);
      const length = 5 + Math.round(fraction * 9);
      sprite.tint = index % 3 === 0 ? 0xddeeff : 0x9fc4de;
      sprite.width = index % 3 === 0 ? 2 : 1;
      sprite.height = length;
      sprite.rotation = drift;
      return { sprite, length, fraction, start: unitFraction(index * 0.754877666) };
    });
    layer.visible = true;
    layer.alpha = Math.min(1, amount * 1.15);
    const seconds = frame * rainFrameMs / 1000;
    for (const { sprite, length, fraction, start } of drops) {
      const travel = unitFraction(start + seconds * (0.9 + fraction * 0.75));
      const dy = travel * (height + length);
      const dx = unitFraction(fraction - dy * drift / width) * width;
      const px = x + dx;
      const py = y + dy - length;
      sprite.visible = !sheltered?.(px, py, length);
      sprite.alpha = 0.22 + fraction * 0.35;
      sprite.position.set(Math.round(px), Math.round(py));
    }
    return true;
  };
}

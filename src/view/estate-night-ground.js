import { CanvasSource, Color, Sprite, Texture } from 'pixi.js';
import { estateBuildingNightLevel } from './estate-day-cycle.js';
import { estatePitchSin } from './estate-light-space.js';

const gradientSize = 64;
const lampColor = [1, 0.76, 0.38];

function makeLampGradient() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = gradientSize;
  const context = canvas.getContext('2d');
  const center = gradientSize / 2;
  const glow = context.createRadialGradient(center, center, 0, center, center, center);
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.89)');
  glow.addColorStop(0.34, 'rgba(255, 255, 255, 0.44)');
  glow.addColorStop(0.71, 'rgba(255, 255, 255, 0.13)');
  glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  context.fillStyle = glow;
  context.fillRect(0, 0, gradientSize, gradientSize);
  return new Texture({ source: new CanvasSource({ resource: canvas }) });
}

export function mountEstateNightGround(parent) {
  let texture;
  const color = new Color();
  const sites = new Map();

  function siteLights(id, { liveScene, x, y, unit }) {
    if (sites.has(id)) return sites.get(id);
    texture ??= makeLampGradient();
    const lights = liveScene.nightGroundLights.flatMap((lamp) => {
      const spread = Math.sqrt(Math.max(0, lamp.radius ** 2 - lamp.y ** 2));
      if (spread <= 0) return [];
      const ground = liveScene.artFromWorld(lamp.x, 0, lamp.z);
      const sprite = parent.addChild(new Sprite({ texture, blendMode: 'add', eventMode: 'none', visible: false }));
      sprite.anchor.set(0.5);
      sprite.position.set(x + (ground.x - 268) * unit, y + (ground.y - 160) * unit);
      const size = 2 * spread * liveScene.pixelsPerUnit * unit;
      sprite.width = size;
      sprite.height = size * estatePitchSin;
      sprite.tint = color.setValue(lamp.color ?? lampColor).toNumber();
      return [{ sprite, alpha: Math.min(0.48, 0.68 * (lamp.intensity ?? 0.45)) }];
    });
    sites.set(id, lights);
    return lights;
  }

  return {
    update(entries, day) {
      let changed = false;
      for (const { id, managerSite } of entries) {
        const night = estateBuildingNightLevel(day, id);
        const visible = night > 0.012 && Boolean(managerSite.liveScene?.ready);
        const lights = visible ? siteLights(id, managerSite) : sites.get(id) ?? [];
        for (const { sprite, alpha } of lights) {
          if (sprite.visible !== visible || (visible && sprite.alpha !== alpha * night)) {
            sprite.visible = visible;
            sprite.alpha = alpha * night;
            changed = true;
          }
        }
      }
      return changed;
    },
    destroy() {
      for (const lights of sites.values()) for (const { sprite } of lights) sprite.destroy();
      sites.clear();
      texture?.destroy(true);
    },
  };
}

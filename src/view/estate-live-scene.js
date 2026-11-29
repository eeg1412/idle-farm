import { Assets, Container } from 'pixi.js';
import { DirectionalLight, Model3D, Quaternion, Scene3DSource, View3D } from '@pixi/3d';
import buildings from '../content/estate-live-buildings.json' with { type: 'json' };
import { reportAssetLoadFailure } from './asset-url.js';
import { estateBuildingNightLevel } from './estate-day-cycle.js';
import { estateDaylight, linearToSrgb } from './estate-light-space.js';
import { estateNightGroundLights, mountEstateNightFixtures } from './estate-night-fixtures.js';

const artWidth = 536;
const artHeight = 320;
const worldUnitToMapWidth = 0.04;
export const estateLiveViewportPadding = 128;
const daylightColors = new WeakMap();
const axes = {
  x: { x: 1, y: 0, z: 0 },
  y: { x: 0, y: 1, z: 0 },
  z: { x: 0, y: 0, z: 1 },
};

function lightingColors(day) {
  let sample = daylightColors.get(day);
  if (!sample) {
    const peak = Math.max(...day.radiance);
    sample = {
      sky: day.sky.map(linearToSrgb),
      ground: day.bounce.map(linearToSrgb),
      sun: peak ? day.radiance.map(channel => linearToSrgb(channel / peak)) : [1, 1, 1],
      // The diffuse shader divides incident directional light by pi.
      intensity: peak * (day.strength ?? 1) * Math.PI,
    };
    daylightColors.set(day, sample);
  }
  return sample;
}

export function estateLiveBuildingAssetPaths() {
  return [...new Set(Object.values(buildings).map(({ file }) => file))];
}

function artPixelsPerUnit({ dist, fov }) {
  return artHeight / (2 * dist * Math.tan(fov / 2));
}

export function estateLiveArtUnit(id, mapWidth, registration = buildings[id]) {
  return mapWidth * worldUnitToMapWidth / artPixelsPerUnit(registration.camera);
}

// A figure-only view for a building drawn as a placeholder: the grid camera and shared scale with no
// building model, doors, night fixtures or ground lights; managers walk in it.
export const estateFigureRegistration = Object.freeze({
  camera: Object.freeze({ target: [0, 0.9, 0], yaw: Math.PI / 4, pitch: Math.PI / 6, dist: 9, fov: 0.7610127542247298 }),
  offsetY: 0,
});

export function estateLiveArtBounds(id) {
  return buildings[id].artBounds;
}

function newModel(source, path, scene) {
  if (!(source instanceof Scene3DSource)) throw new Error(`Invalid estate GLB: ${path}`);
  if (scene && !Object.hasOwn(source.scene, scene)) throw new Error(`Estate GLB ${path} is missing scene ${scene}`);
  return new Model3D({ source, scene, autoUpdate: false });
}

function loadSource(url) {
  // Pixi owns the shared materials, geometry and textures for the finite estate asset set.
  return Assets.load({ src: url, parser: 'glb' });
}

function hingeAxis(axis) {
  if (!Array.isArray(axis)) return axes[axis];
  const [x, y, z] = axis;
  const length = Math.hypot(x, y, z);
  return { x: x / length, y: y / length, z: z / length };
}

function bindDoors(model, doors, id) {
  return doors.flatMap(({ label, angle, axis = 'y', travel, hideAt }) => {
    const nodes = model.getChildrenByLabel(label, true);
    if (!nodes.length) throw new Error(`Estate GLB ${id} is missing door ${label}`);
    if (travel) {
      return nodes.map(node => ({ node, travel, hideAt,
        start: [node.position.x, node.position.y, node.position.z] }));
    }
    const direction = hingeAxis(axis);
    return nodes.map((node) => ({ node, angle, direction, closed: new Quaternion().copyFrom(node.quaternion) }));
  });
}

// The registered camera fixes the pitch, target and art pixels per unit. On the estate grid the map
// passes `yaw` (the element's facing; the registered yaw stays for authored art coordinates such as
// door passages) and `frameUnits` ([half width, half height] of the view in world units), so every
// model shares one scale and the view covers its footprint in every facing plus the manager's walk.
export function mountEstateLiveScene(art, options) {
  const { id } = options;
  const registration = options.registration ?? buildings[id];
  if (!registration) throw new Error(`Missing estate building registration: ${id}`);
  const { file, camera, offsetY = 0, doors = [], passage, defaultOpen = false } = registration;
  const figuresOnly = !file;
  const { dist, fov } = camera;
  // The grid passes its shared camera pitch; authored art points keep the registered pitch.
  const registeredPitch = camera.pitch;
  const pitch = options.pitch ?? registeredPitch;
  const sinRegisteredPitch = Math.sin(registeredPitch);
  const cosRegisteredPitch = Math.cos(registeredPitch);
  const registeredYaw = camera.yaw;
  const sinRegisteredYaw = Math.sin(registeredYaw);
  const cosRegisteredYaw = Math.cos(registeredYaw);
  let yaw = options.yaw ?? registeredYaw;
  let sinYaw = Math.sin(yaw);
  let cosYaw = Math.cos(yaw);
  const [targetX, targetY, targetZ] = Array.isArray(camera.target)
    ? camera.target : [camera.target.x, camera.target.y, camera.target.z];
  const sinPitch = Math.sin(pitch);
  const cosPitch = Math.cos(pitch);
  const pixelsPerUnit = artPixelsPerUnit(camera);
  const frameUnits = options.frameUnits;
  const viewWidth = frameUnits ? Math.ceil(2 * frameUnits[0] * pixelsPerUnit) : artWidth + 2 * estateLiveViewportPadding;
  const viewHeight = frameUnits ? Math.ceil(2 * frameUnits[1] * pixelsPerUnit) : artHeight + 2 * estateLiveViewportPadding;
  let modelBounds;
  const layer = new Container({ label: `estate-live-${id}`, eventMode: 'none' });
  const swing = new Quaternion();
  let hooks;
  let resolveAssetUrl = options.assetUrl;
  let requested = false;
  let error;
  let view;
  let sun;
  let nightFixtures;
  let daylight = estateDaylight;
  const ambient = { skyColor: 0xffffff, groundColor: 0xffffff };
  let doorParts = [];
  let wheel;
  let phase = 0;
  let openness = 0;

  function placeView(node) {
    const { unit } = hooks;
    node.position.set(0, offsetY * unit);
    node.scale.set(unit);
  }

  function poseDoors(parts) {
    for (const { node, angle, direction, closed, travel, start, hideAt } of parts) {
      if (travel) {
        node.visible = hideAt === undefined || openness < hideAt;
        if (node.visible) node.position.set(start[0] + openness * travel[0],
          start[1] + openness * travel[1], start[2] + openness * travel[2]);
        continue;
      }
      swing.setFromAxisAngle(direction, openness * angle);
      node.quaternion.copyFrom(closed.multiply(swing, swing));
    }
  }

  function applyDaylight(sourceSun, fixtures) {
    const sample = lightingColors(daylight);
    ambient.skyColor = sample.sky;
    ambient.groundColor = sample.ground;
    sourceSun.color = sample.sun;
    sourceSun.intensity = sample.intensity;
    // Convert the single map-space sun to the authored building's local axes.
    const [right, up, back] = daylight.direction;
    sourceSun.position.set(right * cosYaw + back * sinYaw, up, -right * sinYaw + back * cosYaw);
    sourceSun.lookAt({ x: 0, y: 0, z: 0 });
    fixtures.setLevel(estateBuildingNightLevel(daylight, id));
  }

  function aim(target) {
    const horizontal = dist * cosPitch;
    target.camera.position.set(targetX + horizontal * sinYaw, targetY + dist * sinPitch, targetZ + horizontal * cosYaw);
    target.camera.lookAt({ x: targetX, y: targetY, z: targetZ });
  }

  function install(source) {
    if (layer.destroyed) return;
    const model = figuresOnly ? undefined : newModel(source, file);
    let nextView;
    let nextFixtures;
    try {
      const modelDoors = model ? bindDoors(model, doors, id) : [];
      let wheelState;
      if (model && id === 'processing') {
        if (!model.player?.getAnimation('Water wheel')) throw new Error('The live mill GLB is missing its wheel clip');
        wheelState = model.player.getState('Water wheel');
        wheelState.gotoAndStop(phase * wheelState.animation.duration);
      }
      poseDoors(modelDoors);

      // Pixi clips the composed viewport against the target and sizes its texture in output pixels.
      nextView = new View3D({
        width: viewWidth, height: viewHeight, anchor: 0.5, composite: true, eventMode: 'none',
        environment: ambient,
      });
      if (hooks) placeView(nextView);
      // Extend depth for the paths outside the drawing while preserving the registered projection.
      const depthSpan = viewHeight / (pixelsPerUnit * sinPitch);
      nextView.camera.useOrthographic(viewWidth / (2 * pixelsPerUnit), Math.min(0.1, dist - depthSpan), dist + depthSpan);
      aim(nextView);
      const box = model?.getLocalBounds();
      const nextBounds = box && { min: { x: box.min.x, y: box.min.y, z: box.min.z }, max: { x: box.max.x, y: box.max.y, z: box.max.z } };
      const nextSun = new DirectionalLight();
      nextView.root.addChild(nextSun);
      if (model) nextView.root.addChild(model);
      nextFixtures = figuresOnly ? { setLevel() {}, destroy() {} } : mountEstateNightFixtures(nextView.root, id);
      applyDaylight(nextSun, nextFixtures);

      view = layer.addChild(nextView);
      modelBounds = nextBounds;
      sun = nextSun;
      nightFixtures = nextFixtures;
      doorParts = modelDoors;
      wheel = wheelState;
    } catch (failure) {
      nextView?.destroy({ children: true });
      nextFixtures?.destroy();
      model?.destroy({ children: true });
      throw failure;
    }
  }

  function notifyReady() {
    hooks?.onReady?.();
    hooks?.markDirty?.();
  }

  function fail(failure) {
    if (layer.destroyed) return;
    error = failure;
    hooks?.onError?.(failure);
    hooks?.markDirty?.();
    reportAssetLoadFailure();
  }

  function finishLoading(source) {
    try {
      install(source);
    } catch (failure) {
      fail(failure);
      return;
    }
    if (controller.ready) notifyReady();
  }

  function load() {
    if (requested || !hooks || layer.destroyed) return;
    requested = true;
    if (figuresOnly) {
      finishLoading(null);
      return;
    }
    let url;
    try {
      url = resolveAssetUrl(file);
    } catch (failure) {
      fail(failure);
      return;
    }
    if (Assets.cache.has(url)) finishLoading(Assets.get(url));
    else void loadSource(url).then(finishLoading, fail);
  }

  function worldFrom(x, y, elevationPixels, sin, cos, pitchSin, pitchCos, out) {
    const right = (x - artWidth / 2) / pixelsPerUnit;
    const down = (y - artHeight / 2 - offsetY) / pixelsPerUnit;
    const worldY = elevationPixels / pixelsPerUnit;
    const back = (down + (worldY - targetY) * pitchCos) / pitchSin;
    out.x = targetX + right * cos + back * sin;
    out.y = worldY;
    out.z = targetZ - right * sin + back * cos;
    return out;
  }

  const controller = {
    id,
    offsetY,
    pixelsPerUnit,
    hasDoor: doors.length > 0,
    passage,
    defaultOpen,
    shadow: registration.shadow,
    registeredYaw,
    registeredPitch,
    targetY,
    frameUnits,
    get yaw() { return yaw; },
    // Model-local bounds after loading: { min: {x,y,z}, max: {x,y,z} }.
    get modelBounds() { return modelBounds; },
    nightGroundLights: figuresOnly ? [] : estateNightGroundLights(id),
    get ready() { return Boolean(view && !view.destroyed); },
    get failed() { return Boolean(error); },
    get root() { return controller.ready ? view.root : undefined; },
    load,
    async loadModel(path, scene) {
      const url = resolveAssetUrl(path);
      const source = Assets.cache.has(url) ? Assets.get(url) : await loadSource(url);
      return newModel(source, path, scene);
    },
    // Authored 536×320 art coordinates under the registered camera (door passages, art masks),
    // including the registered y shift. Elevation is world y × PPU.
    worldFromArt(x, y, elevationPixels = 0, out = {}) {
      return worldFrom(x, y, elevationPixels, sinRegisteredYaw, cosRegisteredYaw, sinRegisteredPitch, cosRegisteredPitch, out);
    },
    // The same conversion under the current facing (points measured on the map).
    worldFromView(x, y, elevationPixels = 0, out = {}) {
      return worldFrom(x, y, elevationPixels, sinYaw, cosYaw, sinPitch, cosPitch, out);
    },
    // Turns the view to a new facing; lighting follows in the building's local axes.
    setYaw(nextYaw) {
      if (yaw === nextYaw) return false;
      yaw = nextYaw;
      sinYaw = Math.sin(yaw);
      cosYaw = Math.cos(yaw);
      if (!controller.ready) return false;
      aim(view);
      applyDaylight(sun, nightFixtures);
      hooks?.markDirty?.();
      return true;
    },
    artFromWorld(x, y, z, out = {}) {
      const deltaX = x - targetX;
      const deltaY = y - targetY;
      const deltaZ = z - targetZ;
      const right = deltaX * cosYaw - deltaZ * sinYaw;
      const back = deltaX * sinYaw + deltaZ * cosYaw;
      out.x = artWidth / 2 + right * pixelsPerUnit;
      out.y = artHeight / 2 + offsetY + (back * sinPitch - deltaY * cosPitch) * pixelsPerUnit;
      out.elevation = y * pixelsPerUnit;
      return out;
    },
    setDaylight(day) {
      if (daylight === day) return false;
      daylight = day;
      if (!controller.ready) return false;
      applyDaylight(sun, nightFixtures);
      return true;
    },
    // Positive x goes right and positive y goes down. The model's forward axis is +Z.
    yawForScreen(dx, dy, deltaElevationPixels = 0) {
      return yaw + Math.atan2(dx, (dy + deltaElevationPixels * cosPitch) / sinPitch);
    },
    setDoor(nextOpenness) {
      const value = Math.max(0, Math.min(1, nextOpenness));
      if (openness === value) return false;
      openness = value;
      if (!controller.ready || !doorParts.length) return false;
      poseDoors(doorParts);
      hooks?.markDirty?.();
      return true;
    },
    update(nextPhase) {
      if (phase === nextPhase) return false;
      phase = nextPhase;
      if (!controller.ready || !wheel) return false;
      wheel.gotoAndStop(phase * wheel.animation.duration);
      hooks?.markDirty?.();
      return true;
    },
    park() {
      hooks = undefined;
      layer.removeFromParent();
      return controller;
    },
    // A parked scene is reused only with the same view size; the facing can change in place.
    matches(nextFrame) {
      return (nextFrame?.[0] ?? null) === (frameUnits?.[0] ?? null) && (nextFrame?.[1] ?? null) === (frameUnits?.[1] ?? null);
    },
    attach(parent, nextOptions) {
      hooks = nextOptions;
      if (nextOptions.yaw !== undefined) controller.setYaw(nextOptions.yaw);
      resolveAssetUrl = nextOptions.assetUrl;
      parent.addChild(layer);
      if (controller.ready) {
        placeView(view);
        notifyReady();
      } else if (error) hooks.onError?.(error);
      return controller;
    },
    destroy() {
      hooks = undefined;
      layer.destroy({ children: true });
      nightFixtures?.destroy();
      view = undefined;
      sun = undefined;
      nightFixtures = undefined;
      doorParts = [];
      wheel = undefined;
    },
  };
  return controller.attach(art, options);
}

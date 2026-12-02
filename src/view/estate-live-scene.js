import { Assets, Color, Container, RenderTexture, Sprite, Texture } from 'pixi.js';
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
const viewWidth = artWidth + 2 * estateLiveViewportPadding;
const viewHeight = artHeight + 2 * estateLiveViewportPadding;
const lightingColor = new Color();
const axes = {
  x: { x: 1, y: 0, z: 0 },
  y: { x: 0, y: 1, z: 0 },
  z: { x: 0, y: 0, z: 1 },
};

const quantize = value => Math.round(value * 100) / 100;

// The lighting a building scene receives, quantized like the street lamps so a new
// sample redraws the scene only when an applied value changes.
function sampleLighting(day, id) {
  const peak = Math.max(...day.radiance);
  // The diffuse shader divides incident directional light by pi.
  const intensity = quantize(peak * (day.strength ?? 1) * Math.PI);
  const values = [
    lightingColor.setValue(day.sky.map(linearToSrgb)).toNumber(),
    lightingColor.setValue(day.bounce.map(linearToSrgb)).toNumber(),
    intensity,
    quantize(estateBuildingNightLevel(day, id)),
  ];
  // An unlit sun's color and direction do not reach the image.
  if (intensity > 0) {
    values.push(lightingColor.setValue(day.radiance.map(channel => linearToSrgb(channel / peak))).toNumber(),
      ...day.direction.map(quantize));
  }
  return values;
}

function sameLighting(a, b) {
  return a?.length === b.length && b.every((value, i) => value === a[i]);
}

export function estateLiveBuildingAssetPaths() {
  return [...new Set(Object.values(buildings).map(({ file }) => file))];
}

function artPixelsPerUnit({ dist, fov }) {
  return artHeight / (2 * dist * Math.tan(fov / 2));
}

export function estateLiveArtUnit(id, mapWidth) {
  return mapWidth * worldUnitToMapWidth / artPixelsPerUnit(buildings[id].camera);
}

export function estateLiveArtBounds(id) {
  return buildings[id].artBounds;
}

function newModel(source, path, scene) {
  if (!(source instanceof Scene3DSource)) throw new Error(`Invalid estate GLB: ${path}`);
  if (scene && !Object.hasOwn(source.scene, scene)) throw new Error(`Estate GLB ${path} is missing scene ${scene}`);
  return new Model3D({ source, scene, autoUpdate: false });
}

// Opening-task key of one GLB; every request of the same path shares it.
export function estateModelKey(path) {
  return `model:${path}`;
}

// GLBs being evicted before an opening retry. A new request waits for the eviction so it
// never receives the source that the eviction is about to destroy.
const unloadingSources = new Map();

export function unloadEstateLiveSource(url) {
  let unloading = unloadingSources.get(url);
  if (!unloading) {
    unloading = Assets.unload(url).catch(() => {}).finally(() => {
      if (unloadingSources.get(url) === unloading) unloadingSources.delete(url);
    });
    unloadingSources.set(url, unloading);
  }
  return unloading;
}

function loadSource(url) {
  // Pixi owns the shared materials, geometry and textures for the finite estate asset set.
  const unloading = unloadingSources.get(url);
  if (unloading) return unloading.then(() => Assets.load({ src: url, parser: 'glb' }));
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

export function mountEstateLiveScene(art, options) {
  const { id } = options;
  const registration = buildings[id];
  if (!registration) throw new Error(`Missing estate building registration: ${id}`);
  const { file, camera, offsetY = 0, doors = [], passage, defaultOpen = false } = registration;
  const { yaw, pitch, dist, fov } = camera;
  const [targetX, targetY, targetZ] = Array.isArray(camera.target)
    ? camera.target : [camera.target.x, camera.target.y, camera.target.z];
  const sinYaw = Math.sin(yaw);
  const cosYaw = Math.cos(yaw);
  const sinPitch = Math.sin(pitch);
  const cosPitch = Math.cos(pitch);
  const pixelsPerUnit = artPixelsPerUnit(camera);
  const layer = new Container({ label: `estate-live-${id}`, eventMode: 'none' });
  const swing = new Quaternion();
  // The map scrolls the composited result while the 3D camera stays in its own viewport.
  const viewRoot = options.renderer && new Container();
  const output = viewRoot && new Sprite({ anchor: 0.5, texture: Texture.EMPTY, eventMode: 'none', roundPixels: true });
  if (output) layer.addChild(output);
  let target;
  let outputDirty = true;
  let motion;
  let hooks;
  let resolveAssetUrl = options.assetUrl;
  let requested = false;
  let error;
  // A retry or a lost opening deadline makes earlier responses stale.
  let loadAttempt = 0;
  let pendingLoad;
  let tracked = false;
  let view;
  let sun;
  let nightFixtures;
  let daylight = estateDaylight;
  let appliedLighting;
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

  function invalidate() {
    outputDirty = true;
    // On the game map a hidden map scene is not composited; renderLiveScenes redraws its
    // dirty output in the frame that scrolls it into view.
    if (viewRoot && layer.parent?.visible === false) return;
    hooks?.markDirty?.();
  }

  function releaseOutput() {
    if (!target) return;
    output.texture = Texture.EMPTY;
    target.destroy(true);
    target = undefined;
    outputDirty = true;
  }

  function renderOutput() {
    if (!viewRoot || !controller.ready || !hooks) return;
    const { renderer, renderScale, unit } = hooks;
    const { resolution } = renderer;
    const width = Math.max(1, Math.round(viewWidth * unit * renderScale * resolution)) / resolution;
    const height = Math.max(1, Math.round(viewHeight * unit * renderScale * resolution)) / resolution;
    if (!target || target.source.resolution !== resolution || target.width !== width || target.height !== height) {
      releaseOutput();
      target = RenderTexture.create({ width, height, resolution, antialias: renderer.view.antialias, scaleMode: 'nearest' });
      output.texture = target;
      placeOutput();
      view.position.set(width / 2, height / 2);
      view.scale.set(width / viewWidth, height / viewHeight);
    }
    if (!outputDirty) return;
    renderer.render({ container: viewRoot, target, clear: true, clearColor: [0, 0, 0, 0] });
    outputDirty = false;
  }

  function placeOutput() {
    if (!output || !target) return;
    const { unit, renderScale } = hooks;
    output.position.y = offsetY * unit;
    // Blit one render-target pixel to one canvas pixel. Fractional resampling softens the pixel art.
    output.width = target.width / renderScale;
    output.height = target.height / renderScale;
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

  function applyDaylight(sourceSun, fixtures, lighting) {
    const [sky, ground, intensity, night, sunColor, right, up, back] = lighting;
    ambient.skyColor = sky;
    ambient.groundColor = ground;
    sourceSun.intensity = intensity;
    if (intensity > 0) {
      sourceSun.color = sunColor;
      // Convert the single map-space sun to the authored building's local axes.
      sourceSun.position.set(right * cosYaw + back * sinYaw, up, -right * sinYaw + back * cosYaw);
      sourceSun.lookAt({ x: 0, y: 0, z: 0 });
    }
    fixtures.setLevel(night);
  }

  function install(source) {
    if (layer.destroyed) return;
    const model = newModel(source, file);
    let nextView;
    let nextFixtures;
    try {
      const modelDoors = bindDoors(model, doors, id);
      let wheelState;
      if (id === 'processing') {
        if (!model.player?.getAnimation('Water wheel')) throw new Error('The live mill GLB is missing its wheel clip');
        wheelState = model.player.getState('Water wheel');
        wheelState.gotoAndStop(phase * wheelState.animation.duration);
      }
      poseDoors(modelDoors);

      // The editor draws directly into its existing composition. On the game map, the
      // private target has its own depth buffer and the map mask clips only the result.
      nextView = new View3D({
        width: viewWidth, height: viewHeight, anchor: 0.5, composite: !viewRoot, eventMode: 'none',
        environment: ambient,
      });
      if (hooks && !viewRoot) placeView(nextView);
      // Extend depth for the paths outside the drawing while preserving the registered projection.
      const depthSpan = viewHeight / (pixelsPerUnit * sinPitch);
      nextView.camera.useOrthographic(viewWidth / (2 * pixelsPerUnit), Math.min(0.1, dist - depthSpan), dist + depthSpan);
      const horizontal = dist * cosPitch;
      nextView.camera.position.set(targetX + horizontal * sinYaw, targetY + dist * sinPitch, targetZ + horizontal * cosYaw);
      nextView.camera.lookAt({ x: targetX, y: targetY, z: targetZ });
      const nextSun = new DirectionalLight();
      nextView.root.addChild(nextSun, model);
      nextFixtures = mountEstateNightFixtures(nextView.root, id);
      const lighting = sampleLighting(daylight, id);
      applyDaylight(nextSun, nextFixtures, lighting);

      view = (viewRoot || layer).addChild(nextView);
      sun = nextSun;
      nightFixtures = nextFixtures;
      doorParts = modelDoors;
      wheel = wheelState;
      appliedLighting = lighting;
    } catch (failure) {
      nextView?.destroy({ children: true });
      nextFixtures?.destroy();
      model.destroy({ children: true });
      throw failure;
    }
  }

  function notifyReady() {
    hooks?.onReady?.();
    outputDirty = true;
    // Readiness also refreshes map-level ground light, so it always requests a canvas frame.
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

  // While the opening screen shows, a visible building's request and installation form one
  // opening task. Its deadline or install error fails the task and this scene together.
  function loadTracked(opening, attempt) {
    tracked = true;
    let ran = false;
    const installCurrent = (source) => {
      if (attempt === loadAttempt && !error && !layer.destroyed && !view) install(source);
    };
    const request = () => {
      const url = resolveAssetUrl(file);
      return Assets.cache.has(url) ? installCurrent(Assets.get(url)) : loadSource(url).then(installCurrent);
    };
    void opening.track(estateModelKey(file), () => {
      ran = true;
      return request();
    }).then(() => {
      if (attempt !== loadAttempt || layer.destroyed) return;
      // Another holder of this key loaded the GLB; this scene installs its own model.
      if (!ran && !view) installCurrent(Assets.get(resolveAssetUrl(file)));
      if (controller.ready) notifyReady();
    }).catch((failure) => {
      if (attempt === loadAttempt) fail(failure);
    });
  }

  // A request that started off-screen joins the opening tasks once the building is visible.
  function adoptLoad(opening) {
    if (tracked || !pendingLoad || view || error) return;
    tracked = true;
    const attempt = loadAttempt;
    void opening.track(estateModelKey(file), () => pendingLoad.then(() => {
      if (error) throw error;
    })).catch((failure) => {
      if (attempt !== loadAttempt || view || error) return;
      loadAttempt += 1;
      fail(failure);
    });
  }

  function load(track = false) {
    if (!hooks || layer.destroyed) return;
    const opening = track && hooks.openingLoads?.active ? hooks.openingLoads : undefined;
    if (requested) {
      if (opening) adoptLoad(opening);
      return;
    }
    requested = true;
    const attempt = ++loadAttempt;
    if (opening) {
      loadTracked(opening, attempt);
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
    else {
      pendingLoad = loadSource(url).then((source) => {
        if (attempt === loadAttempt) finishLoading(source);
      }, (failure) => {
        if (attempt === loadAttempt) fail(failure);
      });
    }
  }

  const controller = {
    id,
    offsetY,
    pixelsPerUnit,
    hasDoor: doors.length > 0,
    passage,
    defaultOpen,
    shadow: registration.shadow,
    nightGroundLights: estateNightGroundLights(id),
    modelPath: file,
    get ready() { return Boolean(view && !view.destroyed); },
    get failed() { return Boolean(error); },
    // The door pose last requested through setDoor (0 closed, 1 open); read-only.
    get doorOpenness() { return openness; },
    get root() { return controller.ready ? view.root : undefined; },
    // The game map can prepare this scene's render target before it scrolls into view.
    get needsOutput() { return Boolean(viewRoot && hooks && controller.ready && !target); },
    get motion() { return motion; },
    set motion(value) { motion = value; },
    onMotionError(error) { hooks?.onMotionError?.(error); },
    onMotionReady() { hooks?.onMotionReady?.(); },
    invalidate,
    renderOutput,
    releaseOutput,
    load,
    // An opening retry after the failed GLB left the Assets cache.
    retry(track) {
      if (!error || layer.destroyed) return;
      error = undefined;
      requested = false;
      tracked = false;
      pendingLoad = undefined;
      load(track);
    },
    loadModel(path, scene) {
      const url = resolveAssetUrl(path);
      // The map can render this tick, so cached parts must mount beside the cached building.
      if (Assets.cache.has(url)) return newModel(Assets.get(url), path, scene);
      return loadSource(url).then(source => newModel(source, path, scene));
    },
    // An opening task covers the part request and `install`, so install errors fail the task.
    loadTrackedModel(path, scene, opening, install) {
      let ran = false;
      const request = () => {
        const url = resolveAssetUrl(path);
        if (Assets.cache.has(url)) return install(newModel(Assets.get(url), path, scene));
        return loadSource(url).then(source => install(newModel(source, path, scene)));
      };
      return opening.track(estateModelKey(path), () => {
        ran = true;
        return request();
      }).then(result => ran ? result : request());
    },
    // Native 536×320 art coordinates, including the registered y shift. Elevation is world y × PPU.
    worldFromArt(x, y, elevationPixels = 0, out = {}) {
      const right = (x - artWidth / 2) / pixelsPerUnit;
      const down = (y - artHeight / 2 - offsetY) / pixelsPerUnit;
      const worldY = elevationPixels / pixelsPerUnit;
      const back = (down + (worldY - targetY) * cosPitch) / sinPitch;
      out.x = targetX + right * cosYaw + back * sinYaw;
      out.y = worldY;
      out.z = targetZ - right * sinYaw + back * cosYaw;
      return out;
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
      daylight = day;
      if (!controller.ready) return false;
      const lighting = sampleLighting(day, id);
      if (sameLighting(appliedLighting, lighting)) return false;
      appliedLighting = lighting;
      applyDaylight(sun, nightFixtures, lighting);
      outputDirty = true;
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
      invalidate();
      return true;
    },
    update(nextPhase) {
      if (phase === nextPhase) return false;
      phase = nextPhase;
      if (!controller.ready || !wheel) return false;
      wheel.gotoAndStop(phase * wheel.animation.duration);
      invalidate();
      return true;
    },
    park() {
      hooks = undefined;
      layer.removeFromParent();
      return controller;
    },
    attach(parent, nextOptions) {
      hooks = nextOptions;
      resolveAssetUrl = nextOptions.assetUrl;
      parent.addChild(layer);
      if (controller.ready) {
        if (viewRoot) placeOutput();
        else placeView(view);
        notifyReady();
      } else if (error) hooks.onError?.(error);
      return controller;
    },
    destroy() {
      hooks = undefined;
      motion?.destroy();
      motion = undefined;
      releaseOutput();
      viewRoot?.destroy({ children: true });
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

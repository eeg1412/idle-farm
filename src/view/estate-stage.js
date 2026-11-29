import { Assets, Container } from 'pixi.js';
import { Container3D, DirectionalLight, Model3D, Quaternion, Scene3DSource, Sprite3D, View3D } from '@pixi/3d';
import buildings from '../content/estate-live-buildings.json' with { type: 'json' };
import { reportAssetLoadFailure } from './asset-url.js';
import { estateBuildingNightLevel } from './estate-day-cycle.js';
import { estateCellToMap, estateCellUnits, estateMapBox, estateMapToCell, estatePixelsPerUnit } from './estate-grid-view.js';
import { estateDaylight, estateGridYaw, estatePitchCos, estatePitchSin, linearToSrgb } from './estate-light-space.js';
import { estateNightGroundLights, mountEstateNightFixtures } from './estate-night-fixtures.js';

// The whole estate map's 3D content in one View3D with one isometric orthographic camera (yaw 45°,
// pitch 30°, a cell = 3.2 units). Town buildings, managers and later models are children of this
// scene, each building in its own local group (its model-local frame) placed and turned by the grid.
// The stage survives map rebuilds and window size changes (the page parks and re-attaches it): loaded
// models, motion parts, managers and their timing stay. Dragging and zooming move only the map layer
// that holds the View3D; each group's visibility follows the view rectangle.
const artWidth = 536;
const artHeight = 320;
const sinYaw = Math.sin(estateGridYaw);
const cosYaw = Math.cos(estateGridYaw);
// Space above the map box for models and people standing on the back rows (world units of height).
const headroomUnits = 12;
const daylightColors = new WeakMap();
const axes = { x: { x: 1, y: 0, z: 0 }, y: { x: 0, y: 1, z: 0 }, z: { x: 0, y: 0, z: 1 } };

function lightingColors(day) {
  let sample = daylightColors.get(day);
  if (!sample) {
    const peak = Math.max(...day.radiance);
    sample = {
      sky: day.sky.map(linearToSrgb),
      ground: day.bounce.map(linearToSrgb),
      sun: peak ? day.radiance.map((channel) => linearToSrgb(channel / peak)) : [1, 1, 1],
      // The diffuse shader divides incident directional light by pi.
      intensity: peak * (day.strength ?? 1) * Math.PI,
    };
    daylightColors.set(day, sample);
  }
  return sample;
}

function artPixelsPerUnit({ dist, fov }) {
  return artHeight / (2 * dist * Math.tan(fov / 2));
}

function newModel(source, path, scene) {
  if (!(source instanceof Scene3DSource)) throw new Error(`Invalid estate GLB: ${path}`);
  if (scene && !Object.hasOwn(source.scene, scene)) throw new Error(`Estate GLB ${path} is missing scene ${scene}`);
  return new Model3D({ source, scene, autoUpdate: false });
}

// Pixi owns the shared materials, geometry and textures; one source serves every model of a file.
function loadSource(url) {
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
    if (travel) return nodes.map((node) => ({ node, travel, hideAt, start: [node.position.x, node.position.y, node.position.z] }));
    const direction = hingeAxis(axis);
    return nodes.map((node) => ({ node, angle, direction, closed: new Quaternion().copyFrom(node.quaternion) }));
  });
}

export function createEstateStage({ assetUrl, markDirty }) {
  const layer = new Container({ label: 'estate-stage', eventMode: 'none' });
  layer.interactiveChildren = false;
  const ambient = { skyColor: 0xffffff, groundColor: 0xffffff };
  const view = layer.addChild(new View3D({ width: 1, height: 1, anchor: 0.5, composite: true, eventMode: 'none', environment: ambient }));
  const sun = new DirectionalLight();
  view.root.addChild(sun);
  const sites = new Map();
  const swing = new Quaternion();
  let side;
  let daylight = estateDaylight;
  let destroyed = false;

  function applyDaylight() {
    const sample = lightingColors(daylight);
    ambient.skyColor = sample.sky;
    ambient.groundColor = sample.ground;
    sun.color = sample.sun;
    sun.intensity = sample.intensity;
    // The sun is given in camera axes (right, up, toward the camera); convert to world axes.
    const [right, up, back] = daylight.direction;
    sun.position.set(right * cosYaw + back * sinYaw, up, -right * sinYaw + back * cosYaw);
    sun.lookAt({ x: 0, y: 0, z: 0 });
    for (const site of sites.values()) site.applyNight();
  }

  // The View3D covers the map box plus headroom above it, in map-layer pixels; the camera is fixed for
  // a map size, so panning and zooming never touch it.
  function setSide(nextSide) {
    if (side === nextSide) return;
    side = nextSide;
    const box = estateMapBox(side);
    const headroom = headroomUnits * estatePixelsPerUnit * estatePitchCos;
    const width = box.right - box.left;
    const height = box.bottom - box.top + headroom;
    view.width = width;
    view.height = height;
    view.position.set((box.left + box.right) / 2, (box.top + box.bottom - headroom) / 2);
    const center = side * estateCellUnits / 2;
    // The target sits above the ground center so that it projects onto the view's center.
    const targetY = headroom / 2 / (estatePixelsPerUnit * estatePitchCos);
    const dist = side * estateCellUnits * 2 + 40;
    const horizontal = dist * estatePitchCos;
    view.camera.useOrthographic(width / (2 * estatePixelsPerUnit), 0.1, dist * 2 + side * estateCellUnits * 2);
    view.camera.position.set(center + horizontal * sinYaw, targetY + dist * estatePitchSin, center + horizontal * cosYaw);
    view.camera.lookAt({ x: center, y: targetY, z: center });
    markDirty?.();
  }

  // One building (or a placeholder's figure-only site): a group in the scene holding its model,
  // doors, night fixtures, motion parts and manager. Registered art coordinates (door passages,
  // ground casters) convert through the registered camera into the group's local frame.
  function createSite(key, { variant, figuresOnly = false, onReady, onError }) {
    const group = new Container3D();
    group.visible = false;
    view.root.addChild(group);
    let registration = figuresOnly ? undefined : buildings[variant];
    let model;
    let bounds;
    let fixtures;
    let doorParts = [];
    let openness = 0;
    let requested = false;
    let ready = figuresOnly;
    let error;
    let placement;
    let signIcon;
    let angle = 0;
    let cosAngle = 1;
    let sinAngle = 0;
    const hooks = { onReady, onError };

    function poseDoors() {
      for (const { node, angle: doorAngle, direction, closed, travel, start, hideAt } of doorParts) {
        if (travel) {
          node.visible = hideAt === undefined || openness < hideAt;
          if (node.visible) node.position.set(start[0] + openness * travel[0], start[1] + openness * travel[1], start[2] + openness * travel[2]);
          continue;
        }
        swing.setFromAxisAngle(direction, openness * doorAngle);
        node.quaternion.copyFrom(closed.multiply(swing, swing));
      }
    }

    function install(source) {
      if (destroyed || site.destroyed) return;
      const next = newModel(source, registration.file);
      let nextFixtures;
      try {
        const nextDoors = bindDoors(next, registration.doors ?? [], variant);
        const box = next.getLocalBounds();
        bounds = { min: { x: box.min.x, y: box.min.y, z: box.min.z }, max: { x: box.max.x, y: box.max.y, z: box.max.z } };
        nextFixtures = mountEstateNightFixtures(group, variant);
        group.addChild(next);
        model = next;
        fixtures = nextFixtures;
        doorParts = nextDoors;
        poseDoors();
        ready = true;
        site.applyNight();
        if (placement) site.place(...placement);
      } catch (failure) {
        nextFixtures?.destroy();
        next.destroy({ children: true });
        throw failure;
      }
      hooks.onReady?.();
      markDirty?.();
    }

    function fail(failure) {
      if (destroyed || site.destroyed) return;
      error = failure;
      hooks.onError?.(failure);
      markDirty?.();
      reportAssetLoadFailure();
    }

    const site = {
      key,
      group,
      get variant() { return variant; },
      get ready() { return ready && !site.destroyed; },
      get failed() { return Boolean(error); },
      get root() { return ready ? group : undefined; },
      get modelBounds() { return bounds; },
      get passage() { return registration?.passage; },
      get hasDoor() { return Boolean(registration?.doors?.length); },
      get defaultOpen() { return Boolean(registration?.defaultOpen); },
      // Roll-up loading bays (every door travels) are the only doors that may stay up while the manager is out.
      get rollUpDoors() { return Boolean(registration?.doors?.length) && registration.doors.every((door) => door.travel); },
      get shadow() { return registration?.shadow; },
      get offsetY() { return registration?.offsetY ?? 0; },
      get nightGroundLights() { return figuresOnly ? [] : estateNightGroundLights(variant); },
      // Renamed for the map: whether the group is shown (it follows the view rectangle).
      get visible() { return group.visible; },
      setHooks(next) { Object.assign(hooks, next); if (ready) hooks.onReady?.(); else if (error) hooks.onError?.(error); },
      load() {
        if (requested || figuresOnly) return;
        requested = true;
        let url;
        try { url = assetUrl(registration.file); } catch (failure) { fail(failure); return; }
        const finish = (source) => { try { install(source); } catch (failure) { fail(failure); } };
        if (Assets.cache.has(url)) finish(Assets.get(url));
        else void loadSource(url).then(finish, fail);
      },
      async loadModel(path, scene) {
        const url = assetUrl(path);
        const source = Assets.cache.has(url) ? Assets.get(url) : await loadSource(url);
        return newModel(source, path, scene);
      },
      // Places the group so the model's bounding-box ground center sits on the footprint center
      // (x, y, w × h cells), turned clockwise by dir quarter turns.
      place(x, y, dir, w, h) {
        placement = [x, y, dir, w, h];
        angle = -dir * Math.PI / 2;
        cosAngle = Math.cos(angle);
        sinAngle = Math.sin(angle);
        const centerX = (x + w / 2) * estateCellUnits;
        const centerZ = (y + h / 2) * estateCellUnits;
        const boxX = bounds ? (bounds.min.x + bounds.max.x) / 2 : 0;
        const boxZ = bounds ? (bounds.min.z + bounds.max.z) / 2 : 0;
        group.position.set(centerX - (boxX * cosAngle + boxZ * sinAngle), 0, centerZ - (-boxX * sinAngle + boxZ * cosAngle));
        group.rotation.y = angle;
        markDirty?.();
      },
      setVisible(visible) {
        if (group.visible === visible) return false;
        group.visible = visible;
        return true;
      },
      // Local (group) point → map-layer point; elevation raises it on screen.
      mapFromLocal(x, y, z, out = {}) {
        const worldX = group.position.x + x * cosAngle + z * sinAngle;
        const worldZ = group.position.z - x * sinAngle + z * cosAngle;
        const point = estateCellToMap(worldX / estateCellUnits, worldZ / estateCellUnits);
        out.x = point.x;
        out.y = point.y - y * estatePixelsPerUnit * estatePitchCos;
        return out;
      },
      // Map-layer ground point → local (group) ground point.
      localFromMap(mapX, mapY, out = {}) {
        const cell = estateMapToCell(mapX, mapY);
        const dx = cell.x * estateCellUnits - group.position.x;
        const dz = cell.y * estateCellUnits - group.position.z;
        out.x = dx * cosAngle - dz * sinAngle;
        out.y = 0;
        out.z = dx * sinAngle + dz * cosAngle;
        return out;
      },
      // The local yaw (model forward +Z) that faces a screen direction (dx right, dy down).
      yawForScreen(dx, dy) {
        const cell = estateMapToCell(dx, dy);
        return Math.atan2(cell.x, cell.y) - angle;
      },
      // Authored 536×320 art coordinates under the registered camera → local (group) point.
      worldFromArt(x, y, elevationPixels = 0, out = {}) {
        const { camera, offsetY = 0 } = registration;
        const ppu = artPixelsPerUnit(camera);
        const [targetX, targetY, targetZ] = Array.isArray(camera.target)
          ? camera.target : [camera.target.x, camera.target.y, camera.target.z];
        const sin = Math.sin(camera.yaw);
        const cos = Math.cos(camera.yaw);
        const right = (x - artWidth / 2) / ppu;
        const down = (y - artHeight / 2 - offsetY) / ppu;
        const worldY = elevationPixels / ppu;
        const back = (down + (worldY - targetY) * Math.cos(camera.pitch)) / Math.sin(camera.pitch);
        out.x = targetX + right * cos + back * sin;
        out.y = worldY;
        out.z = targetZ - right * sin + back * cos;
        return out;
      },
      get registeredPixelsPerUnit() { return registration ? artPixelsPerUnit(registration.camera) : 1; },
      setDoor(nextOpenness) {
        const value = Math.max(0, Math.min(1, nextOpenness));
        if (openness === value) return false;
        openness = value;
        if (!doorParts.length) return false;
        poseDoors();
        markDirty?.();
        return true;
      },
      // New production models carry an empty 'sign_icon' node on their big board (asset list 1.3.2): the
      // current product icon hangs there as a sprite facing the camera, about 0.8 units across. Placeholder
      // buildings have no model, so the map does not call this for them; without the node it does nothing.
      setSignIcon(texture) {
        const anchor = model?.getChildByLabel('sign_icon', true);
        if (!anchor) return false;
        if (signIcon && (!texture || signIcon.iconTexture !== texture)) {
          signIcon.destroy();
          signIcon = undefined;
        }
        if (texture && !signIcon) {
          signIcon = anchor.addChild(new Sprite3D({ texture, billboardMode: 'spherical', pixelSize: 0.8 / Math.max(1, texture.width) }));
          signIcon.iconTexture = texture;
        }
        markDirty?.();
        return true;
      },
      applyNight() { fixtures?.setLevel(estateBuildingNightLevel(daylight, variant)); },
      // The merchant swaps between its open and closed stall models in place.
      setVariant(nextVariant) {
        if (figuresOnly || nextVariant === variant) return;
        variant = nextVariant;
        registration = buildings[variant];
        // Motion parts belong to the model being replaced; the map mounts the new variant's parts.
        site.motion?.destroy();
        site.motion = undefined;
        model?.destroy({ children: true });
        fixtures?.destroy();
        model = undefined;
        fixtures = undefined;
        doorParts = [];
        bounds = undefined;
        ready = false;
        requested = false;
        error = undefined;
        site.load();
      },
      destroy() {
        if (site.destroyed) return;
        site.destroyed = true;
        site.motion?.destroy();
        fixtures?.destroy();
        group.destroy({ children: true });
        sites.delete(key);
      },
    };
    sites.set(key, site);
    return site;
  }

  const stage = {
    layer,
    view,
    setSide,
    site(key) { return sites.get(key); },
    createSite,
    sites() { return sites.values(); },
    setDaylight(day) {
      if (daylight === day) return false;
      daylight = day;
      applyDaylight();
      return true;
    },
    attach(parent) {
      parent.addChild(layer);
      return stage;
    },
    park() {
      layer.removeFromParent();
      return stage;
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      stage.roaming?.destroy();
      for (const site of [...sites.values()]) site.destroy();
      layer.destroy({ children: true });
    },
    get destroyed() { return destroyed; },
  };
  applyDaylight();
  return stage;
}

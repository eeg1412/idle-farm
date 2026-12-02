import motion from '../content/estate-live-motion.json' with { type: 'json' };
import {
  ordersSwingAt, tasksSwingAt, warehouseChainLinks, warehouseWinchAt,
} from '../../assets/source/art/estate-ink/motion/live-poses.mjs';
import { estateMinePose } from './estate-mine-cycle.js';

const turn = Math.PI * 2;
const cycle = (time, period) => ((time % period) + period) % period / period;
const sheepStallYaw = Math.PI / 2;
const barnYardRoute = [
  [-1.06, 0.25, -0.87], [-0.40, 0.25, -0.92], [0.20, 0.25, -0.56],
  [0.20, 0.25, 0.55], [0.20, 0.125, 0.72], [0.20, 0.02, 0.90],
  [0.20, 0.01, 1.18], [-0.30, 0.03, 1.48],
];
const assetPaths = Object.values(motion.assets).map(({ path }) => path);
export const estateLiveMotionAssetPaths = () => assetPaths.slice();

function requiredNode(model, label) {
  const node = model.getChildByLabel(label, true);
  if (!node) throw new Error(`Missing "${label}" in ${model.label}`);
  return node;
}

// Continuous rigs of the current GLBs. A GLB without them keeps the whole-pose frames.
const swingRigs = { tasks: ['Tasks', tasksSwingAt], orders: ['Orders', ordersSwingAt] };
const morphRigs = new Set(['operations', 'field', 'livestock']);
const swingSample = {};
const winchSample = {};

function initRig(state, model, id, count) {
  if (morphRigs.has(id)) {
    const mesh = model.getChildByLabel('Motion', true);
    // Frame 0 is the base mesh, so frame k > 0 is morph target k - 1.
    if (mesh?.weights?.length !== count - 1) return false;
    state.weights = mesh.weights;
    state.weights.fill(0);
    state.blend = -1;
    state.blendAmount = 0;
    return true;
  }
  if (swingRigs[id]) {
    const [label, poseAt] = swingRigs[id];
    const swing = model.getChildByLabel(label + ' swing', true);
    if (!swing) return false;
    state.swing = swing;
    state.twist = requiredNode(model, label + ' twist');
    state.poseAt = poseAt;
    if (id === 'tasks') {
      // The glowing panes keep their per-frame textures; one set shows at a time.
      state.panes = Array.from({ length: count }, (_, i) => requiredNode(model, 'Tasks panes ' + i));
      for (let i = 1; i < count; i++) state.panes[i].visible = false;
      state.pane = 0;
    }
    return true;
  }
  if (id === 'warehouse') {
    const drum = model.getChildByLabel('Warehouse drum', true);
    if (!drum) return false;
    state.drum = drum;
    state.hoist = requiredNode(model, 'Warehouse hoist');
    state.hoistY = state.hoist.position.y;
    state.hook = requiredNode(model, 'Warehouse hook');
    state.links = Array.from({ length: warehouseChainLinks }, (_, i) => requiredNode(model, 'Chain link ' + i));
    state.shownLinks = -1;
    return true;
  }
  return false;
}

// Shows `phase` of a `count`-frame loop starting at frame `offset` as a blend of its two neighbours.
function blendFrames(state, phase, count, offset = 0) {
  const scaled = phase * count;
  const index = Math.min(count - 1, Math.max(0, Math.floor(scaled)));
  const amount = Math.min(1, Math.max(0, scaled - index));
  const from = offset + index;
  if (state.blend === from && state.blendAmount === amount) return false;
  const to = offset + (index + 1) % count;
  const { weights } = state;
  weights.fill(0);
  if (from) weights[from - 1] = 1 - amount;
  if (to) weights[to - 1] = amount;
  state.blend = from;
  state.blendAmount = amount;
  return true;
}

function updateSwing(state, phase) {
  if (state.phase === phase) return false;
  state.phase = phase;
  const { roll, twist } = state.poseAt(phase, swingSample);
  state.twist.rotation.y = twist;
  state.swing.rotation.z = roll;
  const { panes } = state;
  if (panes) {
    const pane = Math.min(panes.length - 1, Math.floor(phase * panes.length));
    if (pane !== state.pane) {
      panes[state.pane].visible = false;
      panes[pane].visible = true;
      state.pane = pane;
    }
  }
  return true;
}

function updateWinch(state, phase) {
  if (state.phase === phase) return false;
  state.phase = phase;
  const { drum, hookY, links, hook } = warehouseWinchAt(phase, winchSample);
  state.drum.rotation.x = drum;
  state.hoist.position.y = state.hoistY + hookY;
  state.hook.rotation.z = hook;
  if (links !== state.shownLinks) {
    for (let i = 0; i < state.links.length; i++) state.links[i].visible = i < links;
    state.shownLinks = links;
  }
  return true;
}

function updateRig(state, phase) {
  if (state.weights) return blendFrames(state, phase, state.frames);
  if (state.swing) return updateSwing(state, phase);
  return updateWinch(state, phase);
}

function sheepRoute(pasture) {
  const points = [...barnYardRoute, pasture];
  let length = 0;
  const segments = points.slice(1).map((point, i) => {
    const start = points[i];
    const delta = point.map((value, axis) => value - start[axis]);
    const span = Math.hypot(...delta);
    const end = length + span;
    const segment = { start, delta, span, begin: length, end };
    length = end;
    return segment;
  });
  return { segments, length };
}

function routePoint(route, distance) {
  const clamped = Math.max(0, Math.min(route.length, distance));
  const segment = route.segments.find(({ end }) => clamped <= end) ?? route.segments.at(-1);
  const amount = (clamped - segment.begin) / segment.span;
  return segment.start.map((value, axis) => value + segment.delta[axis] * amount);
}

function initMotion(model, placement, index) {
  const { id, position, yaw, scale, repeats } = placement;
  const state = { model, placement, index, frame: 0, elapsed: 0 };
  model.rotation.y = yaw;
  if (id === 'mine') {
    state.wheels = Array.from({ length: 4 }, (_, i) => requiredNode(model, 'Wheel ' + i));
    requiredNode(model, 'Mine cart');
    state.cargo = requiredNode(model, 'Cargo');
    model.position.set(...placement.trackStart);
    model.visible = false;
    state.cargoMaterial = state.cargo.material;
    state.cargoFade = state.cargoMaterial.clone({ alphaMode: 'blend', alpha: 0 });
    state.materials = [state.cargoFade];
    return state;
  }

  model.position.set(...position);
  model.scale.set(scale, scale, scale);
  const { frames, walkFrames = 0 } = motion.assets[id];
  state.frames = frames;
  state.walkFrames = walkFrames;
  state.rigged = initRig(state, model, id, frames + walkFrames);
  if (!state.rigged) {
    state.poses = Array.from({ length: frames + walkFrames }, (_, i) => requiredNode(model, 'Pose ' + i));
    for (let i = 1; i < state.poses.length; i++) state.poses[i].visible = false;
  }
  if (id === 'livestock') state.route = sheepRoute(position);
  if (repeats) {
    model.materials = material => material.clone({ alphaMode: 'blend', alpha: 0 });
    state.materials = [...new Set(model.materials)];
    // Async smoke starts hidden until the current schedule and animation sample are applied.
    model.visible = false;
  }
  return state;
}

function choosePose(state, phase, count = state.frames, offset = 0) {
  const { poses, frame } = state;
  const next = offset + Math.min(count - 1, Math.floor(phase * count));
  if (frame === next) return false;
  poses[frame].visible = false;
  poses[next].visible = true;
  state.frame = next;
  return true;
}

function turnTowards(from, to, amount) {
  const delta = to - from;
  return from + Math.atan2(Math.sin(delta), Math.cos(delta)) * amount;
}

function updateSheep(state, phase, herd) {
  const { model, placement, route, frames } = state;
  const progress = Math.max(0, Math.min(1, herd?.progress ?? 1));
  const walking = Boolean(herd?.walking);
  const direction = herd?.direction === -1 ? -1 : 1;
  const distance = progress * route.length;
  let changed = false;
  if (progress !== state.progress || walking !== state.walking || direction !== state.direction) {
    model.position.set(...routePoint(route, distance));
    if (walking) {
      const near = routePoint(route, distance - 0.22);
      const far = routePoint(route, distance + 0.22);
      // The sheep's head points along its local -X axis.
      const yaw = Math.atan2((far[2] - near[2]) * direction, (near[0] - far[0]) * direction);
      const travelled = direction === 1 ? distance : route.length - distance;
      const remaining = route.length - travelled;
      const initialYaw = direction === 1 ? sheepStallYaw : placement.yaw;
      const finalYaw = direction === 1 ? placement.yaw : sheepStallYaw;
      const initialTurnDistance = direction === 1 ? 0.90 : 0.28;
      const finalTurnDistance = direction === 1 ? 0.24 : 0.90;
      const travellingYaw = turnTowards(initialYaw, yaw, Math.min(1, travelled / initialTurnDistance));
      model.rotation.y = turnTowards(travellingYaw, finalYaw, 1 - Math.min(1, remaining / finalTurnDistance));
    } else {
      model.rotation.y = progress === 0 ? sheepStallYaw : placement.yaw;
    }
    state.progress = progress;
    state.walking = walking;
    state.direction = direction;
    changed = true;
  }

  const { walkFrames } = state;
  const pose = state.rigged ? blendFrames : choosePose;
  if (walking && walkFrames) {
    const travelled = direction === 1 ? distance : route.length - distance;
    return pose(state, cycle(travelled, placement.scale * 0.91), walkFrames, frames) || changed;
  }
  return pose(state, progress === 0 ? 0 : phase, frames) || changed;
}

function updateMine(state, phase) {
  const { model, placement: { trackStart, trackEnd, wheelRoll }, wheels, cargo, cargoMaterial, cargoFade } = state;
  const pose = estateMinePose(phase);
  if (model.visible === pose.visible && (!pose.visible ||
      (state.progress === pose.progress && state.cargoAmount === pose.cargo))) return false;
  model.visible = pose.visible;
  if (!pose.visible) return true;

  const { progress } = pose;
  model.position.set(trackStart[0] + (trackEnd[0] - trackStart[0]) * progress,
    trackStart[1] + (trackEnd[1] - trackStart[1]) * progress,
    trackStart[2] + (trackEnd[2] - trackStart[2]) * progress);
  for (const wheel of wheels) wheel.rotation.z = wheelRoll * progress;
  cargo.visible = pose.cargo > 0;
  if (cargo.visible) {
    const unloading = pose.cargo < 1;
    if (unloading) cargoFade.alpha = pose.cargo;
    cargo.material = unloading ? cargoFade : cargoMaterial;
  }
  state.progress = progress;
  state.cargoAmount = pose.cargo;
  return true;
}

function updateFish(model, { position, orbit }, time) {
  const angle = turn * cycle(time, 8.4);
  const { right, forward, lateralRadius, depthRadius } = orbit;
  const lateral = lateralRadius * Math.cos(angle);
  const depth = depthRadius * Math.sin(angle);
  const lateralSpeed = -lateralRadius * Math.sin(angle);
  const depthSpeed = depthRadius * Math.cos(angle);
  model.position.set(position[0] + right[0] * lateral + forward[0] * depth,
    position[1], position[2] + right[2] * lateral + forward[2] * depth);
  // The carp's head points along its local -X axis.
  const headingX = right[0] * lateralSpeed + forward[0] * depthSpeed;
  const headingZ = right[2] * lateralSpeed + forward[2] * depthSpeed;
  model.rotation.y = Math.atan2(headingZ, -headingX);
}

function updateSmoke(state, time, level) {
  const { model, index, materials, placement: { position, scale, period, repeats, drift } } = state;
  const wasVisible = model.visible;
  if (level === 0) {
    if (wasVisible) {
      model.visible = false;
      for (const material of materials) material.alpha = 0;
    }
    state.phase = undefined;
    return wasVisible;
  }
  const phase = cycle(time + index * period / repeats, period);
  const phaseChanged = state.phase !== phase;
  if (!phaseChanged && state.smokeLevel === level) return false;
  state.phase = phase;
  state.smokeLevel = level;
  const puffOpacity = 0.32 * Math.sin(Math.PI * phase);
  if (phaseChanged) choosePose(state, phase);
  model.visible = puffOpacity > 0.005;
  if (model.visible) {
    if (phaseChanged) {
      model.position.set(position[0] + drift[0] * phase, position[1] + drift[1] * phase, position[2] + drift[2] * phase);
      const size = scale * (0.53 + phase * 0.47);
      model.scale.set(size, size, size);
    }
    for (const material of materials) material.alpha = puffOpacity * level;
  }
  return wasVisible || model.visible;
}

function updateMotion(state, time, phase, now, herd, smokeLevel) {
  const { model, placement } = state;
  const { id, period } = placement;
  if (id === 'mine') return updateMine(state, phase);
  if (id === 'livestock') return updateSheep(state, phase, herd);
  if (id === 'smoke') return updateSmoke(state, time, smokeLevel);
  if (id === 'research-bubbles') {
    if (state.lastNow !== undefined) state.elapsed += Math.max(0, Math.min(80, now - state.lastNow));
    state.lastNow = now;
    return choosePose(state, cycle(state.elapsed / 1000, period));
  }
  if (id === 'fish') {
    updateFish(model, placement, time);
    choosePose(state, phase);
    return true;
  }
  const sample = period ? cycle(time, period) : phase;
  return state.rigged ? updateRig(state, sample) : choosePose(state, sample);
}

function destroyModel(model, materials = []) {
  if (!model.destroyed) model.destroy({ children: true });
  for (const material of materials) material.destroy();
}

// `trackModel(path, install)`, when given, loads one part as an opening task that includes its install.
export function mountEstateLiveMotion({ id, variant, root, loadModel, trackModel, markDirty, onError, onReady }) {
  const placements = id === 'merchant' && variant === 'merchant-closed' ? [] : motion.placements[id] ?? [];
  const paths = [...new Set(placements.map(placement => motion.assets[placement.id].path))];
  const states = [];
  let ready = placements.length === 0;
  let failed = false;
  let disposed = false;
  let smokeLevel = 0;
  let sample;

  function release() {
    for (const { model, materials } of states) destroyModel(model, materials);
    states.length = 0;
  }

  function install(model, placement, index) {
    if (disposed || failed || root.destroyed) {
      destroyModel(model);
      return;
    }
    model.label = `estate-live-motion-${placement.id}`;
    try {
      states.push(initMotion(model, placement, index));
    } catch (error) {
      destroyModel(model);
      throw error;
    }
  }

  function mount(placement, index) {
    try {
      const { path } = motion.assets[placement.id];
      if (trackModel) return trackModel(path, loaded => install(loaded, placement, index));
      const model = loadModel(path);
      if (model instanceof Promise) return model.then(loaded => install(loaded, placement, index));
      install(model, placement, index);
    } catch (error) {
      return Promise.reject(error);
    }
  }

  function finish() {
    if (disposed || root.destroyed) return;
    if (sample) for (const state of states) updateMotion(state, ...sample, smokeLevel);
    root.addChild(...states.map(({ model }) => model));
    ready = true;
    onReady?.();
    markDirty();
  }

  function fail(error) {
    if (disposed || root.destroyed) return;
    failed = true;
    release();
    onError?.(error);
    markDirty();
  }

  if (!ready) {
    const requests = placements.flatMap(placement =>
      Array.from({ length: placement.repeats ?? 1 }, (_, index) => mount(placement, index))).filter(Boolean);
    if (requests.length) void Promise.all(requests).then(finish).catch(fail);
    else {
      try {
        finish();
      } catch (error) {
        fail(error);
      }
    }
  }

  return {
    get ready() { return ready && !disposed; },
    get failed() { return failed; },
    // GLB paths of this building's parts.
    get paths() { return paths; },
    setSmokeLevel(level) {
      if (smokeLevel === level) return;
      smokeLevel = level;
      if (!sample || !ready || disposed) return;
      let changed = false;
      for (const state of states) {
        if (state.placement.id === 'smoke' && updateSmoke(state, sample[0], level)) changed = true;
      }
      if (changed) markDirty();
    },
    update(time, phase = 0, now = time * 1000, herd) {
      sample = [time, phase, now, herd];
      if (!ready || disposed) return false;
      let changed = false;
      for (const state of states) if (updateMotion(state, ...sample, smokeLevel)) changed = true;
      if (changed) markDirty();
      return changed;
    },
    pause() {
      for (const state of states) state.lastNow = undefined;
    },
    destroy() {
      if (disposed) return;
      disposed = true;
      release();
    },
  };
}

import { FlatMaterial, Geometry3D, Mesh3D } from '@pixi/3d';
import routes from '../content/estate-manager-routes.json' with { type: 'json' };
import { mountEstateManagerRaincoat } from './estate-manager-raincoat.js';
import { mountEstateMerchantTent } from './estate-merchant-tent.js';
import { estateMineCycleSeconds } from './estate-mine-cycle.js';
import { estateModelKey } from './estate-live-scene.js';

const artCenterX = 268;
const artCenterY = 160;
const managerHeight = 1.76;
const contactShadowLift = 0.003;
const poseCount = 8;
const reachPose = 7;
const campCenter = { x: 4.20, y: 0, z: -2.30 };
const campWorkSeconds = 1.8;
const flapSeconds = 0.52;
const bundleSeconds = 0.6;
const tentCrossingSeconds = 1.25;
const carrySpeed = 1.54;
const yardSpeed = 1.72;
const doorSeconds = 0.52;
const clearanceSeconds = 0.15;
const doorStartsOpening = -clearanceSeconds - doorSeconds;
const doorStandbyStarts = doorStartsOpening - 0.1;
const doorSettles = clearanceSeconds + doorSeconds;
const legacyDoorClearance = 0.55;
const herdTravelSeconds = 4.2;
const herdExitClearance = 0.55;
const herdEntryClearance = 0.65;
// At 2.5s the cart is already parked inside the tunnel with no visible mesh.
const mineHoldSeconds = 2.5;
const mineHoldPhase = mineHoldSeconds / estateMineCycleSeconds;
const minute = 60;
const hour = 60 * minute;
const civilDaySeconds = 24 * hour;
// The camp and walk occupy the grass east of the wagon, clear of its hitch.
const merchantYardRoute = [[0.675, 0.619], [0.692, 0.614], [0.696, 0.585], [0.694, 0.551]];
// Stay beyond the south and east rails as the route curves around the pasture.
const livestockYardRoute = [[1.20, 3.68], [2.78, 3.49], [4.34, 3.10], [4.94, 1.85], [5.00, 0.80]];
const roleFor = (id) => id === 'operations' ? 'estate' : id;
const managerPath = (role, gender) => `art/estate-live-managers/${role}-${gender}.glb`;
const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));

export function estateManagerAssetPaths() {
  return Object.keys(routes).flatMap((id) => ['male', 'female'].map((gender) => managerPath(roleFor(id), gender)));
}

function hashSite(id) {
  let value = 0;
  for (let i = 0; i < id.length; i += 1) value = (Math.imul(value, 31) + id.charCodeAt(i)) >>> 0;
  return value;
}

function randomForDay(sessionSeed, id, dayKey) {
  let state = hashSite(`${id}/${dayKey}/${sessionSeed}`);
  return (min, max) => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return min + (max - min) * (((value ^ (value >>> 14)) >>> 0) / 0x100000000);
  };
}

function sampleShift(sessionSeed, id, dayKey) {
  const random = randomForDay(sessionSeed, `${id}/shift`, dayKey);
  const start = Math.floor(random(9 * hour, 10 * hour));
  const end = Math.floor(random(18 * hour, 19 * hour));
  return { start, end, homeAt: end };
}

function moveStartInside(points, reachAt) {
  const start = points[0];
  const threshold = points[reachAt];
  const dx = start.x - threshold.x;
  const dz = start.z - threshold.z;
  const depth = Math.hypot(dx, dz);
  const minimumDepth = 0.74;
  if (depth > 0 && depth < minimumDepth) {
    start.x = threshold.x + dx * minimumDepth / depth;
    start.z = threshold.z + dz * minimumDepth / depth;
  }
}

function createPath({ id, route, site, camp }, width) {
  const { liveScene } = site;
  const exact = liveScene.passage;
  const artPoint = ([x, y, elevation = 0]) => liveScene.worldFromArt(x, y, elevation);
  const mapPoint = ([x, y]) => artPoint([
    artCenterX + (x * width + (site.mapShiftX ?? 0) - site.x) / site.unit,
    artCenterY + (y * width - site.y) / site.unit,
  ]);
  if (id === 'merchant') return measurePath([camp.apron, ...merchantYardRoute.map(mapPoint)]);

  const passage = exact ? exact.points.map(([x, y, z]) => ({ x, y, z })) : route.passage.map(artPoint);
  const apertureEnd = route.kind === 'mine' ? passage.length - 1
    : clamp(exact?.clearAt ?? route.clearAt ?? passage.length - 1, 0, passage.length - 1);
  if (liveScene.hasDoor && !exact) {
    const outerHandle = clamp(route.reachAt ?? apertureEnd, 0, apertureEnd);
    moveStartInside(passage, outerHandle);
  }
  const yard = id === 'livestock' && exact
    ? livestockYardRoute.map(([x, z]) => ({ x, y: 0, z }))
    : route.walk.map(mapPoint);
  const path = measurePath([...passage, ...yard], apertureEnd);
  if (liveScene.hasDoor || route.kind === 'mine') {
    const opening = clamp(exact?.reachAt ?? route.reachAt ?? (route.kind === 'mine' ? apertureEnd : 2),
      0, passage.length - 1);
    path.indoorDistance = measurePath(passage.slice(0, opening + 1)).total;
  }
  if (liveScene.hasDoor && !exact) {
    // The old screen-authored clearance markers predate physical leaves and wide headwear.
    path.apertureDistance = Math.min(path.total, path.apertureDistance + legacyDoorClearance);
  }
  return path;
}

function measurePath(world, apertureEnd) {
  let total = 0;
  let apertureDistance = 0;
  const legs = [];
  for (let i = 1; i < world.length; i += 1) {
    const start = world[i - 1];
    const end = world[i];
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const dz = end.z - start.z;
    const length = Math.hypot(dx, dy, dz);
    if (length > 0) {
      legs.push({ point: start, dx, dy, dz, start: total, length, yaw: Math.atan2(dx, dz) });
      total += length;
    }
    if (i === apertureEnd) apertureDistance = total;
  }
  return { legs, total, apertureDistance };
}

function merchantCamp(scene) {
  const yaw = scene.yawForScreen(0, 1);
  const { x, z } = campCenter;
  const onTentAxis = (distance, y = 0) => ({ x: x + Math.sin(yaw) * distance, y, z: z + Math.cos(yaw) * distance });
  const apron = onTentAxis(1.66);
  const interior = onTentAxis(-0.4, 0.046);
  const stash = { x: 1.30, y: 0, z: -1.92 };
  const bundle = { x: 1.25, y: 0.76, z: -1.40 };
  // Circle the back of the wagon, beyond its wheel and hitch, before approaching the tent.
  const cargoRoute = measurePath([stash, { x: 2.58, y: 0, z: -2.02 }, { x: 3.25, y: 0, z: -1.76 }, apron]);
  const emptyWalk = cargoRoute.total / yardSpeed;
  const loadedWalk = cargoRoute.total / carrySpeed;
  const duration = emptyWalk + loadedWalk + bundleSeconds + campWorkSeconds + 2 * flapSeconds + tentCrossingSeconds;
  return { yaw, apron, interior, stash, bundle, cargoRoute, emptyWalk, loadedWalk, duration };
}

function buildOuting({ route, path, speed, site }, start, secondToReturn, wanderFraction, clockOut,
  endDistance = path.total) {
  const duration = endDistance / speed;
  const passageTime = path.apertureDistance / speed;
  const departure = route.kind === 'mine' ? clearanceSeconds : 0;
  const arrival = departure + duration;
  const plannedReturn = Math.max(arrival, secondToReturn - start);
  const returnAt = Math.min(plannedReturn, clockOut - start);
  const wanderLength = Math.min(1.65, Math.max(0, endDistance - path.apertureDistance) * 0.55);
  const wanderDuration = Math.min(wanderLength / speed, (plannedReturn - arrival) / 2);
  const wanderStart = arrival + (plannedReturn - arrival - 2 * wanderDuration) * wanderFraction;
  // At clock-out, continue home from the current point even if the character is mid-stride.
  const wanderAge = returnAt - wanderStart;
  const returnDistance = wanderAge >= 0 && wanderAge < 2 * wanderDuration
    ? endDistance - Math.min(wanderAge, 2 * wanderDuration - wanderAge) * speed
    : clamp((returnAt - departure) * speed, 0, endDistance);
  const finish = returnAt + returnDistance / speed;
  const approach = Math.max(returnAt, finish - passageTime);
  const hasDoor = site.liveScene.hasDoor;
  return { start, departure, arrival, passageTime, returnAt, returnDistance, approach, endDistance,
    finish, wanderStart, wanderDuration, activeFrom: start + (hasDoor ? doorStandbyStarts : 0),
    activeUntil: start + finish + (hasDoor ? doorSettles : 0) };
}

function buildCartWindows(outings, shift) {
  const windows = [];
  let availableFrom = shift.start;
  function runUntil(second) {
    const cycles = Math.floor((Math.min(second, shift.end) - availableFrom) / estateMineCycleSeconds);
    if (cycles > 0) windows.push({ start: availableFrom, end: availableFrom + cycles * estateMineCycleSeconds });
  }
  for (const outing of outings) {
    const { start, departure, passageTime, approach, finish } = outing;
    runUntil(start + departure - clearanceSeconds);
    availableFrom = start + departure + passageTime + clearanceSeconds;
    runUntil(start + approach - clearanceSeconds);
    availableFrom = start + finish + clearanceSeconds;
  }
  runUntil(shift.end);
  return windows;
}

function buildMerchantSchedule(rig, shift, random, dayRate) {
  const morningEnd = shift.start + rig.camp.duration;
  const eveningStart = shift.end;
  const walkDistance = Math.min(rig.path.total, 3.0);
  const walkTime = walkDistance / rig.speed;
  const strolls = [];
  let start = morningEnd + (dayRate > 1 ? random(1, 3) : random(3, 12) * minute);
  while (start < eveningStart) {
    const turnAt = start + walkTime + (dayRate > 1 ? random(0.5, 1.5) : random(4, 12));
    const end = turnAt + walkTime;
    if (end > eveningStart) break;
    strolls.push({ start, turnAt, end });
    start += dayRate > 1 ? random(7, 11) : random(10, 28) * minute;
  }
  return { shift: { ...shift, homeAt: eveningStart + rig.camp.duration },
    morningEnd, eveningStart, walkDistance, walkTime, strolls };
}

function herdReturnTime(outings, preferredStart) {
  let start = preferredStart;
  function avoidCrossing(from, to) {
    const clearBy = from - herdEntryClearance;
    if (start < to && start + herdTravelSeconds > clearBy) start = clearBy - herdTravelSeconds;
  }
  // The keeper and the sheep share the ramp before their paths split in the yard.
  for (let i = outings.length - 1; i >= 0; i -= 1) {
    const outing = outings[i];
    avoidCrossing(outing.start + outing.approach - herdExitClearance,
      outing.start + outing.finish + herdEntryClearance);
    avoidCrossing(outing.start + outing.departure,
      outing.start + outing.departure + outing.passageTime + herdExitClearance);
  }
  return start;
}

function buildPreviewSchedule(rig, shift, random, dayRate) {
  const { id, path, route, speed, site } = rig;
  const settleTime = site.liveScene.hasDoor ? doorSettles : 0;
  const nightTime = civilDaySeconds / dayRate - shift.end;
  const start = shift.start + random(0.9, 3.2);
  // The two workshops exercise the two smoke cutoffs each preview day.
  const returnsAtClockOut = id === 'processing' || id === 'livestock' || id === 'mine'
    || (id !== 'refining' && random(0, 1) < 0.55);
  const rest = returnsAtClockOut ? 0 : random(0.6, 1.4);
  const available = shift.end - start - settleTime - rest - clearanceSeconds;
  // Keep the original speed and route through the doorway. Limit the yard reach
  // so every ordinary return, including the full door close, fits before midnight.
  const walkLimit = Math.min(nightTime - settleTime - clearanceSeconds,
    returnsAtClockOut ? available : available / 2, Math.max(7.5, path.apertureDistance / speed + 1.2));
  const endDistance = Math.min(path.total, speed * walkLimit);
  const walkTime = endDistance / speed;
  const returnAt = returnsAtClockOut ? shift.end : shift.end - walkTime - settleTime - rest;
  const outing = buildOuting(rig, start, returnAt, random(0.32, 0.68), shift.end, endDistance);
  const outings = [outing];
  const herd = id === 'livestock' ? {
    release: start + outing.passageTime + herdExitClearance,
    returnStart: herdReturnTime(outings, shift.end - random(5.5, 7.5)),
  } : undefined;
  const cartWindows = route.kind === 'mine' ? buildCartWindows(outings, shift) : undefined;
  return { shift: { ...shift, homeAt: Math.max(shift.end, outing.activeUntil) }, outings, herd, cartWindows };
}

function buildSchedule(rig, shift, random, dayRate) {
  if (rig.id === 'merchant') return buildMerchantSchedule(rig, shift, random, dayRate);
  if (dayRate > 1) return buildPreviewSchedule(rig, shift, random, dayRate);

  const walkTime = rig.path.total / rig.speed;
  const departureClearance = (rig.path.indoorDistance ?? 0) / rig.speed
    + (rig.route.kind === 'mine' ? clearanceSeconds : 0);
  const settleTime = rig.site.liveScene.hasDoor ? doorSettles : 0;
  let start = shift.start + random(1, 7) * minute;
  const outings = [];
  let herd;
  if (rig.id === 'livestock') {
    const escortLead = rig.path.apertureDistance / rig.speed + herdExitClearance;
    const release = shift.start + Math.max(random(18, 55), escortLead - doorStandbyStarts);
    herd = { release, returnStart: shift.end - random(18, 55) };
    const morningStart = release - escortLead;
    outings.push(buildOuting(rig, morningStart, release + herdTravelSeconds + random(10, 35),
      random(0.32, 0.68), shift.end));
    start = release + random(7, 25) * minute;
  }

  // Skip a departure only when the character would still be inside at clock-out.
  while (start + departureClearance < shift.end) {
    const outingLength = random(6, 18) * minute;
    const returnAt = start + outingLength - walkTime - settleTime;
    outings.push(buildOuting(rig, start, returnAt, random(0.32, 0.68), shift.end));
    start += outingLength + random(7, 27) * minute;
  }
  if (herd) herd.returnStart = herdReturnTime(outings, herd.returnStart);
  const cartWindows = rig.route.kind === 'mine' ? buildCartWindows(outings, shift) : undefined;
  const homeAt = Math.max(shift.end, outings.at(-1)?.activeUntil ?? shift.end);
  return { shift: { ...shift, homeAt }, outings, herd, cartWindows };
}

function initializeRig(rig, width) {
  const { phase } = rig;
  if (rig.id === 'merchant') rig.camp = merchantCamp(rig.site.liveScene);
  const path = createPath(rig, width);
  if (!path.legs.length) throw new Error(`No walkable path for the ${rig.id} manager`);
  Object.assign(rig, { path, speed: 1.06 + phase * 0.12 });
}

function herdAt(second, release, returnStart) {
  const direction = second < returnStart ? 1 : -1;
  const age = second - (direction === 1 ? release : returnStart);
  const fraction = clamp(age / herdTravelSeconds, 0, 1);
  return { progress: direction === 1 ? fraction : 1 - fraction, walking: age >= 0 && age < herdTravelSeconds, direction };
}

function createContactShadowArt() {
  const segments = 12;
  const positions = new Float32Array((1 + 2 * segments) * 3);
  const colors = new Float32Array((1 + 2 * segments) * 4).fill(1);
  const indices = new Uint16Array(9 * segments);
  for (let i = 0; i < segments; i += 1) {
    const angle = i * 2 * Math.PI / segments;
    const x = 0.37 * Math.cos(angle);
    const z = 0.33 * Math.sin(angle);
    const inner = i + 1;
    const outer = inner + segments;
    const nextInner = (i + 1) % segments + 1;
    const nextOuter = nextInner + segments;
    positions.set([0.58 * x, 0, 0.58 * z], 3 * inner);
    positions.set([x, 0, z], 3 * outer);
    colors[4 * outer + 3] = 0;
    indices.set([0, nextInner, inner, inner, nextInner, outer, outer, nextInner, nextOuter], 9 * i);
  }
  return {
    geometry: new Geometry3D({ positions, colors, indices }),
    material: new FlatMaterial({ baseColor: 0x3b3629, alpha: 0.26, alphaMode: 'blend', vertexColors: true }),
  };
}

function installRigArt(rig, actor, root, path, getContactShadowArt, attempt) {
  const { id, site: { liveScene: scene } } = rig;
  if (actor.destroyed) return;
  // A request that lost its opening deadline or preceded a retry no longer owns the rig.
  if (rig.destroyed || root.destroyed || scene.root !== root || rig.attempt !== attempt || rig.failed) {
    actor.destroy({ children: true });
    return;
  }
  let shadow, tent;
  try {
    const poses = Array.from({ length: poseCount },
      (_, index) => actor.getChildByLabel(`Pose ${index}`, true));
    if (poses.some((pose) => !pose)) throw new Error(`Missing manager poses in ${path}`);
    for (const [index, pose] of poses.entries()) pose.visible = index === 0;
    if (id === 'merchant') {
      // Cached versions may still include retired bedroll geometry alongside the eight poses.
      for (let index = poseCount; ; index += 1) {
        const retiredPose = actor.getChildByLabel(`Pose ${index}`, true);
        if (!retiredPose) break;
        retiredPose.visible = false;
      }
      const bedroll = actor.getChildByLabel('Camp Packed', true);
      if (bedroll) bedroll.visible = false;
    }
    const { min, max } = poses[0].getLocalBounds();
    const height = max.y - min.y;
    if (!Number.isFinite(height) || height <= 0) throw new Error(`Invalid manager bounds in ${path}`);
    const scale = managerHeight / height;
    actor.scale.set(scale);
    actor.visible = false;
    shadow = new Mesh3D({ ...getContactShadowArt(), visible: false, y: contactShadowLift, castShadow: false });
    if (id === 'merchant') tent = mountEstateMerchantTent(root);
    root.addChild(actor, shadow);
    Object.assign(rig, { actor, shadow, tent, poses, poseIndex: 0, scale });
  } catch (error) {
    tent?.destroy();
    shadow?.destroy();
    actor.destroy({ children: true });
    throw error;
  }
  scene.invalidate();
}

function mountRigArt(rig, getContactShadowArt, onLoad, opening) {
  const { id, site: { liveScene: scene }, gender, attempt } = rig;
  const path = managerPath(roleFor(id), gender);
  const root = scene.root;
  if (opening) {
    return scene.loadTrackedModel(path, 'Poses', opening,
      (loaded) => installRigArt(rig, loaded, root, path, getContactShadowArt, attempt)).then(() => onLoad(rig));
  }
  const actor = scene.loadModel(path, 'Poses');
  if (actor instanceof Promise) {
    return actor.then((loaded) => {
      installRigArt(rig, loaded, root, path, getContactShadowArt, attempt);
      onLoad(rig);
    });
  }
  installRigArt(rig, actor, root, path, getContactShadowArt, attempt);
}

function setVisible(node, visible) {
  if (!node || node.destroyed || node.visible === visible) return false;
  node.visible = visible;
  return true;
}

function setActorVisible(rig, visible) {
  const actorChanged = setVisible(rig.actor, visible);
  const shadowChanged = setVisible(rig.shadow, visible);
  return actorChanged || shadowChanged;
}

function hideRig(rig) {
  const actorChanged = setActorVisible(rig, false);
  return updateTent(rig, 0, 0) || actorChanged;
}

function actorIsReady(rig) {
  return Boolean(rig.actor && !rig.actor.destroyed);
}

function doorOpenness(part, schedule, defaultOpen) {
  const { passageTime, approach, finish } = schedule;
  const finishOpening = -clearanceSeconds;
  const closeInside = finish + clearanceSeconds;
  const departing = clamp(1 + (part - finishOpening) / doorSeconds, 0, 1);
  const closingInside = part >= closeInside + doorSeconds ? 0 : clamp(1 - (part - closeInside) / doorSeconds, 0, 1);
  // Former loading bays stay open for the entire outdoor part of the route.
  if (defaultOpen) return Math.min(departing, closingInside);
  const closeOutside = passageTime + clearanceSeconds;
  const finishReturnOpening = approach - clearanceSeconds;
  const outbound = Math.min(departing, clamp(1 - (part - closeOutside) / doorSeconds, 0, 1));
  const inbound = clamp(1 + (part - finishReturnOpening) / doorSeconds, 0, 1);
  return Math.min(closingInside, Math.max(outbound, inbound));
}

function herdDoorOpenness(second, herd) {
  if (!herd) return 0;
  const transition = second >= herd.returnStart - doorSettles ? herd.returnStart : herd.release;
  const age = second - transition;
  const opening = clamp(1 + (age + clearanceSeconds) / doorSeconds, 0, 1);
  const closing = clamp(1 - (age - herdTravelSeconds - clearanceSeconds) / doorSeconds, 0, 1);
  return Math.min(opening, closing);
}

function turnTowards(from, to, progress) {
  const delta = to - from;
  const ease = progress * progress * (3 - 2 * progress);
  return from + Math.atan2(Math.sin(delta), Math.cos(delta)) * ease;
}

function walkPoint(path, distance, returning, turnAtCorners = false) {
  let index = 0;
  while (index < path.legs.length - 1 && distance > path.legs[index].start + path.legs[index].length) {
    index += 1;
  }
  const leg = path.legs[index];
  const progress = clamp((distance - leg.start) / leg.length, 0, 1);
  const reverseYaw = returning ? Math.PI : 0;
  const next = path.legs[index + (returning ? -1 : 1)];
  const cornerDistance = leg.length * (returning ? progress : 1 - progress);
  const yaw = turnAtCorners && next && cornerDistance < 0.28
    ? turnTowards(leg.yaw + reverseYaw, next.yaw + reverseYaw, 1 - cornerDistance / 0.28)
    : leg.yaw + reverseYaw;
  return { x: leg.point.x + leg.dx * progress, y: leg.point.y + leg.dy * progress,
    z: leg.point.z + leg.dz * progress, yaw };
}

function walkPose(distance) {
  return 1 + Math.floor(Math.max(0, distance) / 0.86 * 6) % 6;
}

function displayActor(rig, distance, travelling, returning, endDistance = rig.path.total) {
  const { path } = rig;
  const gait = returning ? endDistance - distance : distance;
  rig.indoors = distance < (path.indoorDistance ?? 0);
  return placeActor(rig, walkPoint(path, distance, returning), travelling ? walkPose(gait) : 0);
}

function placeActor(rig, { x, y, z, yaw }, poseIndex, posture = 1) {
  const { actor, shadow, poses } = rig;
  const { position, rotation } = actor;
  let changed = setActorVisible(rig, true);
  if (position.x !== x || position.y !== y || position.z !== z) {
    position.set(x, y, z);
    shadow.position.set(x, y + contactShadowLift, z);
    changed = true;
  }
  if (rotation.y !== yaw) {
    rotation.y = yaw;
    changed = true;
  }
  if (actor.scale.y !== rig.scale * posture) {
    actor.scale.y = rig.scale * posture;
    changed = true;
  }
  if (rig.poseIndex !== poseIndex) {
    poses[rig.poseIndex].visible = false;
    rig.poseIndex = poseIndex;
    changed = true;
  }
  return changed;
}

function blendPoint(from, to, amount, yaw) {
  return { x: from.x + (to.x - from.x) * amount, y: from.y + (to.y - from.y) * amount,
    z: from.z + (to.z - from.z) * amount, yaw };
}

function bundleOnBack({ x, y, z, yaw }) {
  return { x: x - 0.28 * Math.sin(yaw), y: y + 1.12, z: z - 0.28 * Math.cos(yaw), yaw };
}

function updateTent(rig, progress, flap, bundle) {
  if (!rig.tent) return false;
  const { x, y, z } = campCenter;
  return rig.tent.update({ x, y, z, yaw: rig.camp.yaw, progress, flap, bundle: Boolean(bundle),
    bundleX: bundle?.x, bundleY: bundle?.y, bundleZ: bundle?.z, bundleYaw: bundle?.yaw });
}

function displayMerchantAtCamp(rig, elapsed, evening) {
  const { yaw, apron, interior, stash, cargoRoute, emptyWalk, loadedWalk, duration } = rig.camp;
  if (elapsed < 0 || elapsed >= duration) {
    const actorChanged = setActorVisible(rig, false);
    return updateTent(rig, 1, 0) || actorChanged;
  }

  let progress = 1;
  let flap = 0;
  let bundle;
  let point;
  let pose = 0;
  let posture = 1;
  const inward = yaw + Math.PI;
  const yardYaw = rig.path.legs[0].yaw;
  const firstLegYaw = cargoRoute.legs[0].yaw;
  const stashYaw = Math.atan2(rig.camp.bundle.x - stash.x, rig.camp.bundle.z - stash.z);

  function useCargoLane(amount, reversing, carrying) {
    progress = 0;
    const distance = (reversing ? 1 - amount : amount) * cargoRoute.total;
    point = walkPoint(cargoRoute, distance, reversing, true);
    pose = walkPose(amount * cargoRoute.total);
    const firstYaw = reversing ? (carrying ? inward : yardYaw) : firstLegYaw;
    const lastYaw = reversing ? stashYaw : (carrying ? inward : yardYaw);
    if (amount < 0.17) point.yaw = turnTowards(firstYaw, point.yaw, amount / 0.17);
    if (amount > 0.83) point.yaw = turnTowards(point.yaw, lastYaw, (amount - 0.83) / 0.17);
    if (carrying) bundle = bundleOnBack(point);
  }

  function moveBundle(amount, taking) {
    progress = 0;
    const lift = taking ? amount : 1 - amount;
    point = { ...stash, yaw: turnTowards(stashYaw, firstLegYaw, clamp(2 * amount - 1, 0, 1)) };
    pose = reachPose;
    bundle = blendPoint(rig.camp.bundle, bundleOnBack(point), lift, point.yaw);
  }

  function workOnTent(amount, pitching) {
    progress = pitching ? amount : 1 - amount;
    const reach = 0.33 * Math.min(1, 8 * amount, 8 * (1 - amount));
    point = { ...apron, x: apron.x - reach * Math.sin(yaw), z: apron.z - reach * Math.cos(yaw), yaw: inward };
    pose = reach > 0.08 ? reachPose : 0;
    if (progress < 0.15) {
      bundle = blendPoint(bundleOnBack(point), { ...campCenter, y: 0.13 }, progress / 0.15, yaw);
    }
  }

  function useFlap(amount, opening, inside) {
    flap = opening ? amount : 1 - amount;
    const facing = inside ? yaw : inward;
    point = { ...(inside ? interior : apron),
      yaw: opening ? facing : turnTowards(facing + Math.PI, facing, Math.min(1, amount / 0.65)) };
    posture = inside ? 0.61 : 1;
    pose = reachPose;
    rig.indoors = inside;
  }

  function crossFlap(amount, entering) {
    const depth = entering ? amount : 1 - amount;
    const facing = entering ? inward : yaw;
    // The merchant turns sideways under the opening so the wide hat clears the jambs.
    const sideStep = clamp(Math.min(depth / 0.16, (0.67 - depth) / 0.18), 0, 1);
    flap = 1;
    point = blendPoint(apron, interior, depth, turnTowards(facing, facing + Math.PI * 0.38, sideStep));
    pose = walkPose(amount * 2.06);
    // Lower the silhouette before reaching the opening and stand after clearing it.
    posture = 1 - 0.39 * Math.min(1, 5 * depth);
    rig.indoors = depth >= 0.54;
  }

  const stages = evening ? [
    [emptyWalk, (amount) => useCargoLane(amount, true, false)],
    [bundleSeconds, (amount) => moveBundle(amount, true)],
    [loadedWalk, (amount) => useCargoLane(amount, false, true)],
    [campWorkSeconds, (amount) => workOnTent(amount, true)],
    [flapSeconds, (amount) => useFlap(amount, true, false)],
    [tentCrossingSeconds, (amount) => crossFlap(amount, true)],
    [flapSeconds, (amount) => useFlap(amount, false, true)],
  ] : [
    [flapSeconds, (amount) => useFlap(amount, true, true)],
    [tentCrossingSeconds, (amount) => crossFlap(amount, false)],
    [flapSeconds, (amount) => useFlap(amount, false, false)],
    [campWorkSeconds, (amount) => workOnTent(amount, false)],
    [loadedWalk, (amount) => useCargoLane(amount, true, true)],
    [bundleSeconds, (amount) => moveBundle(amount, false)],
    [emptyWalk, (amount) => useCargoLane(amount, false, false)],
  ];
  for (const [length, run] of stages) {
    if (elapsed < length) {
      run(elapsed / length);
      break;
    }
    elapsed -= length;
  }

  const actorChanged = point ? placeActor(rig, point, pose, posture) : setActorVisible(rig, false);
  return updateTent(rig, progress, flap, bundle) || actorChanged;
}

function updateMerchant(rig, schedule, second) {
  const { shift, morningEnd, eveningStart, walkDistance, walkTime, strolls } = schedule;
  if (schedule.carryFrom !== undefined && second < schedule.carryFrom + rig.camp.duration) {
    return displayMerchantAtCamp(rig, second - schedule.carryFrom, true);
  }
  if (second < morningEnd) return displayMerchantAtCamp(rig, second - shift.start, false);
  if (second >= eveningStart) return displayMerchantAtCamp(rig, second - eveningStart, true);

  const stroll = strolls.find(({ start, end }) => second >= start && second < end);
  let changed;
  if (!stroll) changed = displayActor(rig, 0, false, false);
  else {
    const returning = second >= stroll.turnAt;
    const walked = (second - (returning ? stroll.turnAt : stroll.start)) * rig.speed;
    const distance = returning ? Math.max(0, walkDistance - walked) : Math.min(walkDistance, walked);
    const walking = returning || second < stroll.start + walkTime;
    changed = placeActor(rig, walkPoint(rig.path, distance, returning), walking ? walkPose(walked) : 0);
  }
  return updateTent(rig, 0, 0) || changed;
}

function updateRig(rig, schedule, part) {
  const { speed, site } = rig;
  const { departure, arrival, wanderStart, wanderDuration, returnAt, returnDistance, finish, endDistance } = schedule;
  if (part >= departure && part < arrival && part < returnAt) {
    return displayActor(rig, (part - departure) * speed, true, false);
  }
  if (part >= arrival && part < returnAt) {
    const wanderAge = part - wanderStart;
    if (wanderAge >= 0 && wanderAge < wanderDuration * 2) {
      const returning = wanderAge < wanderDuration;
      const inward = returning ? wanderAge : 2 * wanderDuration - wanderAge;
      return displayActor(rig, endDistance - inward * speed, true, returning, endDistance);
    }
    return displayActor(rig, endDistance, false, false);
  }
  if (part >= returnAt && part < finish) {
    const distance = Math.max(0, returnDistance - (part - returnAt) * speed);
    return displayActor(rig, distance, true, true, endDistance);
  }
  if (site.liveScene.hasDoor) {
    if (part >= doorStandbyStarts && part < departure) return displayActor(rig, 0, false, false);
    if (part >= finish && part < finish + doorSettles) return displayActor(rig, 0, false, true);
  }
  return setActorVisible(rig, false);
}

function updateDoorAndActor(rig, schedule, second) {
  const { liveScene } = rig.site;
  const ready = actorIsReady(rig);
  rig.indoors = false;
  if (rig.camp) return ready && updateMerchant(rig, schedule, second);

  const outing = schedule.outings.find(({ activeFrom, activeUntil }) => second >= activeFrom && second < activeUntil);
  const part = outing ? second - outing.start : 0;
  const managerDoor = liveScene.hasDoor && outing && ready
    ? doorOpenness(part, outing, liveScene.defaultOpen) : 0;
  const openness = Math.max(managerDoor, herdDoorOpenness(second, schedule.herd));
  if (liveScene.hasDoor && openness === 0) {
    const doorChanged = liveScene.setDoor(0);
    const actorChanged = ready && (outing ? updateRig(rig, outing, part) : setActorVisible(rig, false));
    return actorChanged || doorChanged;
  }
  const actorChanged = ready && (outing ? updateRig(rig, outing, part) : setActorVisible(rig, false));
  return (liveScene.hasDoor && liveScene.setDoor(openness)) || actorChanged;
}

function updateRainwear(rig, raining) {
  if (!actorIsReady(rig)) return false;
  const wearingCoat = rig.actor.visible && raining && !rig.indoors;
  if (wearingCoat) {
    rig.raincoat ??= mountEstateManagerRaincoat(rig.actor, { role: roleFor(rig.id), gender: rig.gender });
    rig.raincoat.setPose(rig.poseIndex);
  }
  const dryPoseChanged = setVisible(rig.poses[rig.poseIndex], !wearingCoat);
  if (rig.wearingCoat === wearingCoat) return dryPoseChanged;
  rig.wearingCoat = wearingCoat;
  rig.raincoat?.setVisible(wearingCoat);
  return dryPoseChanged || Boolean(rig.raincoat);
}

function destroyRig(rig) {
  rig.destroyed = true;
  const { actor, shadow, tent, raincoat } = rig;
  raincoat?.destroy();
  tent?.destroy();
  if (actor && !actor.destroyed) actor.destroy({ children: true });
  if (shadow && !shadow.destroyed) shadow.destroy();
}

export function mountEstateManagerRoaming({ sessionSeed }) {
  let rigs = new Map();
  let width;
  let destroyed = false;
  let contactShadowArt;
  const getContactShadowArt = () => contactShadowArt ??= createContactShadowArt();
  let mine;
  let livestock;
  let latestClock;
  let latestRaining = false;
  let shiftDay;
  const shifts = new Map();

  function reportFailure(rig, error, attempt = rig.attempt) {
    if (rig.destroyed || rig.attempt !== attempt) return;
    rig.failed = true;
    rig.site.onManagerError?.(error);
  }

  // Visible sites' managers belong to the opening tasks while the opening screen shows.
  function requestArt(rig) {
    if (rig.requested || rig.failed) return;
    rig.requested = true;
    const { attempt, site: { art, openingLoads } } = rig;
    const opening = art.visible && openingLoads?.active ? openingLoads : undefined;
    try {
      const pending = mountRigArt(rig, getContactShadowArt, poseLoadedRig, opening);
      if (pending) void pending.catch((error) => reportFailure(rig, error, attempt));
      else if (actorIsReady(rig)) rig.site.onManagerReady?.();
    } catch (error) {
      reportFailure(rig, error, attempt);
    }
  }

  function shiftForDay(siteId, dayKey) {
    if (shiftDay !== dayKey) {
      shifts.clear();
      shiftDay = dayKey;
    }
    if (!shifts.has(siteId)) shifts.set(siteId, sampleShift(sessionSeed, siteId, dayKey));
    return shifts.get(siteId);
  }

  function scheduleForDay(rig, clock) {
    if (!rig?.site.liveScene) return undefined;
    if (!rig.path) {
      if (rig.failed) return undefined;
      try {
        // Scene registration is available before its model or the character's model loads.
        initializeRig(rig, width);
      } catch (error) {
        reportFailure(rig, error);
        return undefined;
      }
    }
    const dayRate = clock.rate ?? 1;
    if (rig.scheduleDay !== clock.dayKey || rig.scheduleRate !== dayRate) {
      const civilShift = shiftForDay(rig.id, clock.dayKey);
      const shift = { start: civilShift.start / dayRate, end: civilShift.end / dayRate };
      const random = randomForDay(sessionSeed, rig.id, clock.dayKey);
      const schedule = buildSchedule(rig, shift, random, dayRate);
      schedule.civilShift = { ...civilShift, homeAt: civilShift.end + (schedule.shift.homeAt - shift.end) * dayRate };
      if (rig.camp && dayRate > 1 && (civilDaySeconds - 19 * hour) / dayRate < rig.camp.duration) {
        // An overnight tent return keeps playing after the preview crosses midnight.
        const priorKey = new Date((clock.cycleIndex - 1) * civilDaySeconds * 1000).toISOString().slice(0, 10);
        const priorEnd = sampleShift(sessionSeed, rig.id, priorKey).end;
        schedule.carryFrom = (priorEnd - civilDaySeconds) / dayRate;
      }
      rig.schedule = schedule;
      rig.scheduleDay = clock.dayKey;
      rig.scheduleRate = dayRate;
    }
    return rig.schedule;
  }

  function applyPose(rig, schedule, second, raining) {
    const moved = updateDoorAndActor(rig, schedule, second);
    const outfitChanged = updateRainwear(rig, raining);
    if (!moved && !outfitChanged) return false;
    rig.site.liveScene.invalidate();
    return true;
  }

  function poseLoadedRig(rig) {
    if (rig.destroyed || !actorIsReady(rig)) return;
    rig.site.onManagerReady?.();
    if (!rig.inView || !latestClock) return;
    const schedule = scheduleForDay(rig, latestClock);
    if (schedule) applyPose(rig, schedule, latestClock.second / (latestClock.rate ?? 1), latestRaining);
  }

  return {
    attach({ width: nextWidth, genders, sites }) {
      const previous = rigs;
      rigs = new Map();
      for (const [id, site] of Object.entries(sites)) {
        const role = roleFor(id);
        const route = routes[id] ?? routes[role];
        const gender = genders?.[role] ?? genders?.[id];
        if (!route || !gender) continue;
        const retained = previous.get(id);
        if (retained?.gender === gender && retained.site.liveScene === site.liveScene) {
          const oldSite = retained.site;
          retained.site = site;
          previous.delete(id);
          if (retained.path && (width !== nextWidth || oldSite.x !== site.x ||
              oldSite.y !== site.y || oldSite.unit !== site.unit || oldSite.mapShiftX !== site.mapShiftX)) {
            retained.path = undefined;
            retained.scheduleDay = undefined;
          }
          retained.inView = false;
          if (retained.failed) site.showManagerError?.();
          rigs.set(id, retained);
        } else {
          const phase = hashSite(id) % 997 / 997;
          rigs.set(id, { id, route, site, gender, phase, requested: false, attempt: 0 });
        }
      }
      for (const rig of previous.values()) destroyRig(rig);
      width = nextWidth;
      mine = rigs.get('mine');
      livestock = rigs.get('livestock');
    },
    isReady(siteId) {
      const rig = rigs.get(siteId);
      return !rig?.site.liveScene || rig.failed || rig.site.liveScene.failed || actorIsReady(rig);
    },
    getShift(siteId, clock) {
      return scheduleForDay(rigs.get(siteId), clock)?.civilShift ?? shiftForDay(siteId, clock.dayKey);
    },
    getLivestockHerd(clock) {
      const dayRate = clock.rate ?? 1;
      const second = clock.second / dayRate;
      const herd = scheduleForDay(livestock, clock)?.herd;
      if (herd) return herdAt(second, herd.release, herd.returnStart);
      const shift = shiftForDay('livestock', clock.dayKey);
      return herdAt(second, shift.start / dayRate + (dayRate > 1 ? 2 : 30),
        shift.end / dayRate - (dayRate > 1 ? 6 : 45));
    },
    getMinePhase(clock, fallbackPhase) {
      if (!mine) {
        const shift = shiftForDay('mine', clock.dayKey);
        return clock.second >= shift.start && clock.second < shift.end ? fallbackPhase : mineHoldPhase;
      }
      const second = clock.second / (clock.rate ?? 1);
      const windows = scheduleForDay(mine, clock)?.cartWindows;
      const window = windows?.find(({ start, end }) => second >= start && second < end);
      return window ? ((mineHoldSeconds + second - window.start) % estateMineCycleSeconds) / estateMineCycleSeconds
        : mineHoldPhase;
    },
    update(clock, visibleIds, raining = false) {
      if (destroyed) return false;
      latestClock = clock;
      latestRaining = raining;
      let changed = false;
      const second = clock.second / (clock.rate ?? 1);
      for (const rig of rigs.values()) {
        const { liveScene, art } = rig.site;
        const inRange = visibleIds.has(rig.id);
        rig.inView = inRange && art.visible;
        if (!inRange) {
          if (hideRig(rig)) {
            liveScene.invalidate();
            changed = true;
          }
          continue;
        }
        if (!liveScene?.ready) continue;
        const schedule = scheduleForDay(rig, clock);
        if (schedule) requestArt(rig);
        if (!rig.inView) {
          if (hideRig(rig)) {
            liveScene.invalidate();
            changed = true;
          }
          continue;
        }
        if (!schedule) {
          if (liveScene.hasDoor && liveScene.setDoor(0)) changed = true;
          continue;
        }
        if (applyPose(rig, schedule, second, raining)) changed = true;
      }
      return changed;
    },
    // While a dialog pauses the map during the opening, visible managers still load so the
    // opening can finish; posing waits for the next active update.
    requestOpeningArt(visibleIds) {
      if (destroyed) return;
      for (const rig of rigs.values()) {
        if (!visibleIds.has(rig.id) || !rig.site.art.visible || !rig.site.liveScene?.ready) continue;
        if (!rig.path && !rig.failed) {
          try {
            initializeRig(rig, width);
          } catch (error) {
            reportFailure(rig, error);
          }
        }
        if (rig.path) requestArt(rig);
      }
    },
    // Reloads managers whose failed GLB task is being retried.
    retryFailed(keys) {
      for (const rig of rigs.values()) {
        if (!rig.failed || !rig.requested || actorIsReady(rig)) continue;
        if (!keys.has(estateModelKey(managerPath(roleFor(rig.id), rig.gender)))) continue;
        rig.failed = false;
        rig.requested = false;
        rig.attempt += 1;
      }
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      for (const rig of rigs.values()) destroyRig(rig);
      rigs.clear();
      shifts.clear();
      contactShadowArt?.geometry.destroy(true);
      contactShadowArt?.material.destroy();
    },
  };
}

import { FlatMaterial, Geometry3D, Mesh3D } from '@pixi/3d';
import routes from '../content/estate-manager-routes.json' with { type: 'json' };
import { estateDaySchedule, estateDaySeconds } from './estate-day-cycle.js';
import { estateMineCycleSeconds } from './estate-mine-cycle.js';

const artCenterX = 268;
const artCenterY = 160;
const managerHeight = 1.76;
const contactShadowLift = 0.003;
const poseCount = 8;
const sleepPose = 8;
const merchantActionFrames = 12;
const enterSleepPose = sleepPose + 1;
const wakePose = enterSleepPose + merchantActionFrames;
const merchantPoseCount = wakePose + merchantActionFrames;
const merchantActionSeconds = 1.6;
const merchantTurnSeconds = 0.28;
const merchantCampSeconds = merchantActionSeconds + merchantTurnSeconds;
const doorSeconds = 0.52;
const clearanceSeconds = 0.15;
const doorStartsOpening = -clearanceSeconds - doorSeconds;
const doorStandbyStarts = doorStartsOpening - 0.1;
const legacyDoorClearance = 0.55;
const herdTravelSeconds = 4.2;
const herdExitClearance = 0.55;
const herdEntryClearance = 0.65;
// At 2.5s the cart is already parked inside the tunnel with no visible mesh.
const mineHoldSeconds = 2.5;
const mineHoldPhase = mineHoldSeconds / estateMineCycleSeconds;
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

function duskPhase(siteHash, day) {
  const seed = siteHash ^ Math.imul(day, 0x9e3779b9);
  const mixed = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 0x100000000;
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

// The building-local door passage (registered with the model or in estate-manager-routes.json) is
// followed by the day's grid walk: free or road cells around the building, given by the map as
// map-layer points and converted into the building's local frame on the shared stage. The routes
// file's map-space `walk` belonged to the retired fixed layout and is not read.
function createPath({ id, route, site }, day) {
  const { liveScene } = site;
  const exact = liveScene.passage;
  const artPoint = ([x, y, elevation = 0]) => liveScene.worldFromArt(x, y, elevation);
  const walkPoint = ([mapX, mapY]) => liveScene.localFromMap(mapX, mapY);
  const walkFrom = (point) => {
    if (!point) return undefined;
    const map = liveScene.mapFromLocal(point.x, 0, point.z);
    return [map.x, map.y];
  };
  const walk = (from) => (site.walkPoints?.(day, walkFrom(from)) ?? []).map(walkPoint);
  // The merchant starts and ends each day at the center of its sleeping ground.
  if (id === 'merchant') {
    const camp = (site.entryPoints?.() ?? []).map(walkPoint);
    return measurePath([...camp, ...walk(camp.at(-1))]);
  }

  // A placeholder building has no door: the manager enters and leaves at its front edge midpoint.
  const passage = site.entryPoints ? site.entryPoints().map(walkPoint)
    : exact ? exact.points.map(([x, y, z]) => ({ x, y, z })) : route.passage.map(artPoint);
  const apertureEnd = route.kind === 'mine' ? passage.length - 1
    : clamp(exact?.clearAt ?? route.clearAt ?? passage.length - 1, 0, passage.length - 1);
  if (liveScene.hasDoor && !exact) {
    const outerHandle = clamp(route.reachAt ?? apertureEnd, 0, apertureEnd);
    moveStartInside(passage, outerHandle);
  }
  // The walk starts at the free cell nearest the passage's outer end.
  const path = measurePath([...passage, ...walk(passage.at(-1))], apertureEnd);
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

function buildSchedule({ id, route, path, phase, speed, siteHash }, day) {
  const duration = path.total / speed;
  const passageTime = path.apertureDistance / speed;
  const start = estateDaySchedule.wake + phase * 2.2;
  const departure = route.kind === 'mine' ? clearanceSeconds : 0;
  const arrival = departure + duration;
  const arrivalBuffer = id === 'merchant' ? merchantCampSeconds : clearanceSeconds + doorSeconds;
  const latestReturn = estateDaySchedule.sleep - arrivalBuffer - duration;
  const latestDusk = Math.min(latestReturn, estateDaySchedule.returnHome + 5);
  // Shift the window earlier for long routes instead of pinning them to a shared cutoff.
  const earliestDusk = clamp(Math.min(estateDaySchedule.returnHome - 3, latestDusk - 3), start + arrival, latestDusk);
  const dusk = earliestDusk + (latestDusk - earliestDusk) * duskPhase(siteHash, day);
  const returnAt = Math.max(arrival, dusk - start);
  let cartStarts, cartParks;
  if (route.kind === 'mine') {
    // Run complete cart loops between the outbound and inbound crossings. At
    // both ends the cart is parked underground, leaving the shared track clear.
    const outsideWalk = duration - passageTime;
    cartStarts = passageTime + 2 * clearanceSeconds;
    const available = returnAt + outsideWalk - clearanceSeconds - cartStarts;
    const cycles = Math.max(0, Math.floor(available / estateMineCycleSeconds));
    cartParks = cartStarts + cycles * estateMineCycleSeconds;
  }
  const wanderLength = Math.min(1.65, (path.total - path.apertureDistance) * 0.55);
  const wanderDuration = Math.min(wanderLength / speed, (returnAt - arrival) / 2);
  const wanderStart = arrival + (returnAt - arrival - 2 * wanderDuration) * (0.32 + phase * 0.36);
  return { start, departure, arrival, passageTime, returnAt, approach: returnAt + duration - passageTime,
    finish: returnAt + duration, wanderStart, wanderDuration, cartStarts, cartParks };
}

function initializeRig(rig, day) {
  // Walking speed in the building's world units, so the on-screen pace matches across view scales.
  rig.speed = (1.06 + rig.phase * 0.12) * (rig.site.actorScale ?? 1);
  pathForDay(rig, day);
}

// The grid walk changes daily; the path is rebuilt at the day boundary, while every manager is indoors.
function pathForDay(rig, day) {
  if (rig.pathDay !== day) {
    rig.path = createPath(rig, day);
    rig.pathDay = day;
    const start = rig.path.legs[0]?.point;
    if (rig.camp && !rig.camp.destroyed && start) rig.camp.position.set(start.x, start.y, start.z);
  }
  return rig.path;
}

function scheduleForDay(rig, day) {
  if (rig?.speed === undefined) return undefined;
  // No free cell around the merchant's wagon and no passage: the manager stays out of view today.
  if (!pathForDay(rig, day).legs.length) return undefined;
  if (rig.scheduleDay !== day) {
    rig.schedule = buildSchedule(rig, day);
    rig.scheduleDay = day;
  }
  return rig.schedule;
}

function herdAt(second, keeper) {
  const release = keeper ? keeper.start + keeper.passageTime + herdExitClearance : estateDaySchedule.wake + 3.5;
  const returnStart = keeper
    ? keeper.start + Math.min(keeper.returnAt, keeper.approach - herdTravelSeconds - herdEntryClearance)
    : estateDaySchedule.returnHome;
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

async function mountRigArt(rig, markDirty, isDestroyed, getContactShadowArt) {
  const { id, site, gender } = rig;
  const path = managerPath(roleFor(id), gender);
  const scene = site.liveScene;
  const root = scene.root;
  const actor = await scene.loadModel(path, 'Poses');
  if (actor.destroyed) return;
  if (isDestroyed() || root.destroyed || scene.root !== root) {
    actor.destroy({ children: true });
    return;
  }
  let shadow, camp;
  try {
    const poses = Array.from({ length: id === 'merchant' ? merchantPoseCount : poseCount },
      (_, index) => actor.getChildByLabel(`Pose ${index}`, true));
    if (poses.some((pose) => !pose)) throw new Error(`Missing manager poses in ${path}`);
    for (const [index, pose] of poses.entries()) pose.visible = index === 0;
    const { min, max } = poses[0].getLocalBounds();
    const height = max.y - min.y;
    if (!Number.isFinite(height) || height <= 0) throw new Error(`Invalid manager bounds in ${path}`);
    // A building view drawn below the shared scale (temporary legacy models) scales its manager back up.
    const actorScale = rig.site.actorScale ?? 1;
    rig.actorScale = actorScale;
    actor.scale = managerHeight / height * actorScale;
    actor.visible = false;
    shadow = new Mesh3D({ ...getContactShadowArt(), visible: false, y: contactShadowLift, castShadow: false });
    shadow.scale.set(actorScale);
    if (id === 'merchant') {
      const packed = actor.getChildByLabel('Camp Packed', true);
      if (!packed) throw new Error(`Missing packed bedroll in ${path}`);
      const start = rig.path.legs[0]?.point;
      packed.removeFromParent();
      camp = packed;
      camp.label = 'estate-merchant-bedroll';
      if (start) camp.position.set(start.x, start.y, start.z);
      // The bedding and the lying manager lie across the sleeping ground: local yaw π/2 turns their
      // long axis along the building's local x, parallel to the stall front and the ground's long side.
      camp.rotation.y = Math.PI / 2;
      camp.scale.set(managerHeight / height * actorScale);
      camp.visible = false;
      root.addChild(camp);
    }
    root.addChild(actor, shadow);
    Object.assign(rig, { actor, shadow, camp, poses, poseIndex: 0, restAmount: 0 });
  } catch (error) {
    camp?.destroy({ children: true });
    shadow?.destroy();
    actor.destroy({ children: true });
    throw error;
  }
  markDirty?.();
}

function setVisible(node, visible) {
  if (!node || node.destroyed || node.visible === visible) return false;
  node.visible = visible;
  return true;
}

// A held manager (its building picked up for placement) fades out and stays hidden; released, it fades
// back in wherever the unpaused schedule puts it. The contact shadow material is shared by every
// manager, so a fading manager hides its shadow instead of fading it.
function setActorVisible(rig, visible) {
  const opacity = rig.opacity ?? 1;
  const actorChanged = setVisible(rig.actor, visible && opacity > 0);
  const shadowChanged = setVisible(rig.shadow, visible && opacity >= 1);
  return actorChanged || shadowChanged;
}

const fadeSeconds = 0.25;

// Fades by the materials' alpha (switching them to blending while partly transparent).
function applyOpacity(rig, opacity) {
  if (rig.opacity === opacity) return false;
  rig.opacity = opacity;
  rig.savedMaterials ??= new Map();
  for (const material of rig.actor?.materials ?? []) {
    if (!rig.savedMaterials.has(material)) {
      rig.savedMaterials.set(material, { mode: material.alphaMode, alpha: material.alpha ?? 1 });
    }
    const saved = rig.savedMaterials.get(material);
    material.alphaMode = opacity < 1 ? 'blend' : saved.mode;
    material.alpha = saved.alpha * opacity;
  }
  return true;
}

function advanceFade(rig, timeSeconds) {
  const target = rig.held ? 0 : 1;
  const last = rig.fadeAt ?? timeSeconds;
  rig.fadeAt = timeSeconds;
  const current = rig.opacity ?? 1;
  if (current === target) return false;
  const step = Math.max(0, timeSeconds - last) / fadeSeconds;
  const next = target > current ? Math.min(target, current + step) : Math.max(target, current - step);
  return applyOpacity(rig, next);
}

function hideRig(rig) {
  const actorChanged = setActorVisible(rig, false);
  return setVisible(rig.camp, false) || actorChanged;
}

function actorIsReady(rig) {
  return Boolean(rig.actor && !rig.actor.destroyed);
}

// Hinged doors open for the manager and close behind them on the way out and in. Only roll-up loading
// bays (doors that travel) with defaultOpen stay up for the whole outdoor part of the route.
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
  const inbound = Math.min(closingInside, clamp(1 + (part - finishReturnOpening) / doorSeconds, 0, 1));
  return Math.max(outbound, inbound);
}

function displayActor(rig, distance, travelling, returning, campPose) {
  const { actor, shadow, path, poses } = rig;
  let legIndex = 0;
  while (legIndex < path.legs.length - 1 && distance > path.legs[legIndex].start + path.legs[legIndex].length) {
    legIndex += 1;
  }
  const leg = path.legs[legIndex];
  const progress = clamp((distance - leg.start) / leg.length, 0, 1);
  const x = leg.point.x + leg.dx * progress;
  const y = leg.point.y + leg.dy * progress;
  const z = leg.point.z + leg.dz * progress;
  const yaw = campPose?.yaw ?? (leg.yaw + (returning ? Math.PI : 0));
  const gait = returning ? path.total - distance : distance;
  const gaitPose = travelling ? 1 + Math.floor(gait / (0.86 * (rig.actorScale ?? 1)) * 6) % 6 : 0;
  const poseIndex = campPose?.index ?? gaitPose;
  const { position, rotation } = actor;
  let changed = setActorVisible(rig, true);
  if (position.x !== x || position.y !== y || position.z !== z) {
    position.set(x, y, z);
    // The passage's sampled elevation follows the floor and steps below the boots.
    shadow.position.set(x, y + contactShadowLift, z);
    changed = true;
  }
  if (rotation.y !== yaw) {
    rotation.y = yaw;
    changed = true;
  }
  const restAmount = campPose?.restAmount ?? 0;
  if (rig.restAmount !== restAmount) {
    shadow.rotation.y = restAmount > 0 ? yaw : 0;
    const scale = rig.actorScale ?? 1;
    shadow.scale.set((1 + 0.35 * restAmount) * scale, scale, (1 + 2.1 * restAmount) * scale);
    rig.restAmount = restAmount;
    changed = true;
  }
  if (rig.poseIndex !== poseIndex) {
    poses[rig.poseIndex].visible = false;
    poses[poseIndex].visible = true;
    rig.poseIndex = poseIndex;
    changed = true;
  }
  return changed;
}

function turnTowards(from, to, progress) {
  const delta = to - from;
  const ease = progress * progress * (3 - 2 * progress);
  return from + Math.atan2(Math.sin(delta), Math.cos(delta)) * ease;
}

function merchantActionPose(firstPose, elapsed) {
  const progress = clamp(elapsed / merchantActionSeconds, 0, 1);
  return firstPose + Math.min(merchantActionFrames - 1, Math.floor(progress * merchantActionFrames));
}

function displayMerchantAtCamp(rig, part) {
  const campYaw = rig.camp.rotation.y;
  const outward = rig.path.legs[0].yaw;
  const evening = part - rig.schedule.finish;
  let index = sleepPose;
  let yaw = campYaw;
  let restAmount = 1;
  if (part >= -merchantCampSeconds && part < -merchantTurnSeconds) {
    const elapsed = part + merchantCampSeconds;
    index = merchantActionPose(wakePose, elapsed);
    restAmount = 1 - elapsed / merchantActionSeconds;
  } else if (part >= -merchantTurnSeconds && part < 0) {
    index = 0;
    yaw = turnTowards(campYaw, outward, 1 + part / merchantTurnSeconds);
    restAmount = 0;
  } else if (evening >= 0 && evening < merchantTurnSeconds) {
    index = 0;
    yaw = turnTowards(outward + Math.PI, campYaw, evening / merchantTurnSeconds);
    restAmount = 0;
  } else if (evening >= merchantTurnSeconds && evening < merchantCampSeconds) {
    const elapsed = evening - merchantTurnSeconds;
    index = merchantActionPose(enterSleepPose, elapsed);
    restAmount = elapsed / merchantActionSeconds;
  }
  return displayActor(rig, 0, false, false, { index, yaw, restAmount });
}

function updateRig(rig, part) {
  const { id, schedule, path, speed, site } = rig;
  const { departure, arrival, wanderStart, wanderDuration, returnAt, finish } = schedule;
  if (part >= departure && part < arrival) return displayActor(rig, (part - departure) * speed, true, false);
  if (part >= arrival && part < returnAt) {
    const wanderAge = part - wanderStart;
    if (wanderAge >= 0 && wanderAge < wanderDuration * 2) {
      const returning = wanderAge < wanderDuration;
      const inward = returning ? wanderAge : 2 * wanderDuration - wanderAge;
      return displayActor(rig, path.total - inward * speed, true, returning);
    }
    return displayActor(rig, path.total, false, false);
  }
  if (part >= returnAt && part < finish) {
    const distance = Math.max(0, path.total - (part - returnAt) * speed);
    return displayActor(rig, distance, true, true);
  }
  if (site.liveScene.hasDoor) {
    if (part >= doorStandbyStarts && part < departure) return displayActor(rig, 0, false, false);
    if (part >= finish && part < finish + clearanceSeconds + doorSeconds) return displayActor(rig, 0, false, true);
  }
  if (id === 'merchant') return displayMerchantAtCamp(rig, part);
  return setActorVisible(rig, false);
}

function updateDoorAndActor(rig, part) {
  const { liveScene } = rig.site;
  if (!actorIsReady(rig)) return liveScene.hasDoor && liveScene.setDoor(0);
  if (!liveScene.hasDoor) {
    const actorChanged = updateRig(rig, part);
    // The rolled-up bedroll is never shown: by day the sleeping ground is empty, and from the evening
    // until the merchant gets up the sleeping poses carry the bedding.
    const campChanged = rig.camp && setVisible(rig.camp, false);
    return actorChanged || campChanged;
  }

  // A model that arrives during opening gets one closed-door frame to establish its indoor pose.
  const staging = !rig.doorActorReady && part >= doorStartsOpening && part < 0;
  const openness = staging ? 0 : doorOpenness(part, rig.schedule, liveScene.defaultOpen && liveScene.rollUpDoors);
  rig.doorActorReady = true;
  if (openness === 0) {
    const doorChanged = liveScene.setDoor(0);
    return updateRig(rig, part) || doorChanged;
  }
  const actorChanged = updateRig(rig, part);
  return liveScene.setDoor(openness) || actorChanged;
}

export function mountEstateManagerRoaming({ genders, sites, dayTimeOffset = 0, markDirty }) {
  const rigs = [];
  const siteEntries = sites instanceof Map ? sites : Object.entries(sites);
  for (const [id, site] of siteEntries) {
    const role = roleFor(id);
    const route = site.route ?? routes[id] ?? routes[role];
    const gender = genders?.[role] ?? genders?.[id];
    if (route && gender) {
      const siteHash = hashSite(id);
      const phase = siteHash % 997 / 997;
      rigs.push({ id, route, site, gender, phase, siteHash, requested: false });
    }
  }
  let destroyed = false;
  let contactShadowArt;
  const isDestroyed = () => destroyed;
  const getContactShadowArt = () => contactShadowArt ??= createContactShadowArt();
  const mine = rigs.find(({ id }) => id === 'mine');
  const livestock = rigs.find(({ id }) => id === 'livestock');

  function reportFailure(rig, error) {
    if (isDestroyed()) return;
    rig.site.onManagerError?.(error);
    markDirty?.();
  }

  return {
    // Holding a building's manager fades them out (placement mode); releasing fades them back in.
    hold(id, held) {
      const rig = rigs.find((candidate) => candidate.id === id);
      if (!rig || rig.held === held) return;
      rig.held = held;
      markDirty?.();
    },
    // A moved or turned building walks a new route from the next frame on (its people stay in its frame).
    refreshSite(id) {
      const rig = rigs.find((candidate) => candidate.id === id);
      if (!rig) return;
      rig.pathDay = undefined;
      rig.scheduleDay = undefined;
    },
    getLivestockHerd(time) {
      if (livestock && !actorIsReady(livestock)) return { progress: 0, walking: false, direction: 1 };
      const elapsed = time + dayTimeOffset;
      const day = Math.floor(elapsed / estateDaySeconds);
      const second = elapsed - day * estateDaySeconds;
      return herdAt(second, scheduleForDay(livestock, day));
    },
    getMinePhase(time, fallbackPhase) {
      const elapsed = time + dayTimeOffset;
      const day = Math.floor(elapsed / estateDaySeconds);
      const second = elapsed - day * estateDaySeconds;
      const schedule = scheduleForDay(mine, day);
      if (!schedule) {
        const daytime = second >= estateDaySchedule.wake && second < estateDaySchedule.returnHome;
        return !mine && daytime ? fallbackPhase : mineHoldPhase;
      }
      const part = second - schedule.start;
      if (part < schedule.cartStarts || part >= schedule.cartParks) return mineHoldPhase;
      return ((mineHoldSeconds + part - schedule.cartStarts) % estateMineCycleSeconds) / estateMineCycleSeconds;
    },
    update(timeSeconds, visibleIds) {
      if (destroyed) return false;
      const elapsed = timeSeconds + dayTimeOffset;
      const day = Math.floor(elapsed / estateDaySeconds);
      const second = elapsed - day * estateDaySeconds;
      let changed = false;
      for (const rig of rigs) {
        if (!visibleIds.has(rig.id)) {
          if (hideRig(rig)) changed = true;
          continue;
        }
        const { liveScene, art } = rig.site;
        if (!liveScene?.ready) continue;
        if (!rig.requested) {
          rig.requested = true;
          try {
            initializeRig(rig, day);
            void mountRigArt(rig, markDirty, isDestroyed, getContactShadowArt)
              .catch((error) => reportFailure(rig, error));
          } catch (error) {
            reportFailure(rig, error);
          }
        }
        if (!art.visible) {
          if (hideRig(rig)) changed = true;
          continue;
        }
        const schedule = scheduleForDay(rig, day);
        if (!schedule) {
          if (liveScene.hasDoor && liveScene.setDoor(0)) changed = true;
          continue;
        }
        const part = second - schedule.start;
        // The schedule keeps running while held; only the opacity changes.
        if (actorIsReady(rig) && advanceFade(rig, timeSeconds)) changed = true;
        if (updateDoorAndActor(rig, part)) changed = true;
      }
      return changed;
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      for (const { actor, shadow, camp } of rigs) {
        if (camp && !camp.destroyed) camp.destroy({ children: true });
        if (actor && !actor.destroyed) actor.destroy({ children: true });
        if (shadow && !shadow.destroyed) shadow.destroy();
      }
      contactShadowArt?.geometry.destroy(true);
      contactShadowArt?.material.destroy();
    },
  };
}

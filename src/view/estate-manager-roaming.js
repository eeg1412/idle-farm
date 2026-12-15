import { FlatMaterial, Geometry3D, Mesh3D } from '@pixi/3d';
import routes from '../content/estate-manager-routes.json' with { type: 'json' };
import workplaces from '../content/estate-manager-workplaces.json' with { type: 'json' };
import {
  estateManagerActionDuration, estateManagerActionFrames, estateManagerActionName,
  estateManagerCarryFrameCount, estateManagerCarryKind, estateManagerWaterStops,
} from '../../assets/source/art/estate-managers/actions.mjs';
import {
  estateManagerEffectJumpLimit, estateManagerEffectParts, estateManagerRaincoatWave, mountEstateManagerRaincoat,
} from './estate-manager-raincoat.js';
import { merchantWaveAngleAt } from '../../assets/source/art/estate-managers/model.mjs';
import { mountEstateMerchantTent } from './estate-merchant-tent.js';
import { estateMineCycleSeconds } from './estate-mine-cycle.js';
import { estateLiveViewportPadding, estateModelKey } from './estate-live-scene.js';

const artCenterX = 268;
const artCenterY = 160;
const managerHeight = 1.76;
const contactShadowLift = 0.003;
const poseCount = 8;
const reachPose = 7;
const walkFrames = [1, 6, 5, 4, 3, 2];
// Each part of an action frame keeps position (3), quaternion (4) and scale (3).
const partTransformSize = 10;
const wavePoseCount = 3;
const waveFrames = [8, 9, 10, 9, 10, 9, 8];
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
const rainwearFadeSeconds = 0.48;
const roamingTurnSeconds = 0.45;
const workEdgeRest = 0.22;
const workplaceJoinTolerance = 0.01;
const sameWorkPointDistance = 0.000001;
const minimumLegLength = 0.000001;
// Each ordinary outing carries the role's tools and works with this probability.
const workChance = 0.5;
const minimumDestinationPause = 1;
const maximumDestinationPause = 2;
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

export function sampleShift(sessionSeed, id, dayKey) {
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
  path.firstYardPoint = yard[0];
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
    // Joined routes can repeat a vertex with rounding error; such a leg has no usable heading.
    if (length >= minimumLegLength) {
      legs.push({ point: start, dx, dy, dz, start: total, length, yaw: Math.atan2(dx, dz) });
      total += length;
    }
    if (i === apertureEnd) apertureDistance = total;
  }
  return { legs, total, apertureDistance };
}

function createIndoorPath(id, path) {
  const anchor = path.legs[0].point;
  // Go through the space between the stockroom dividers before turning behind them.
  // In the barn, branch east and behind the sheep's west-to-center route.
  const waypoints = id === 'warehouse' ? [[anchor.x, -0.50], [-0.85, -0.50]] : [[0.90, -1.38], [1.57, -1.38]];
  const indoor = measurePath([anchor, ...waypoints.map(([x, z]) => ({ x, y: anchor.y, z }))]);
  indoor.indoorDistance = Infinity;
  return indoor;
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
  return { yaw, roadYaw: scene.yawForScreen(-0.50, 1), apron, interior, stash, bundle,
    cargoRoute, emptyWalk, loadedWalk, duration };
}

function routeWalk(rig, start, from, to, fromYaw, toYaw) {
  return { start, end: start + Math.abs(to - from) / rig.speed, from, to, fromYaw, toYaw, returning: to < from };
}

function workplaceRoute(path, { kind, join, via, point: [x, y, z], yaw, stations }) {
  const yardStart = Math.max(path.apertureDistance, path.indoorDistance ?? 0);
  const target = { x, y, z, yaw };
  // The operations join follows the first map-authored yard point below the stairs.
  // The other joins use the shed path, the pasture's outer south lane, and the pond's east paving.
  const anchor = join === 'firstYardPoint' ? path.firstYardPoint : { x: join[0], y: join[1], z: join[2] };
  let distance;
  let bestError = workplaceJoinTolerance;
  for (const leg of path.legs) {
    const { start, length, point: origin, dx, dy, dz } = leg;
    if (start + length < yardStart) continue;
    const projection = ((anchor.x - origin.x) * dx + (anchor.y - origin.y) * dy +
      (anchor.z - origin.z) * dz) / length ** 2;
    const progress = clamp(projection, Math.max(0, (yardStart - start) / length), 1);
    const error = Math.hypot(anchor.x - origin.x - dx * progress, anchor.y - origin.y - dy * progress,
      anchor.z - origin.z - dz * progress);
    if (error <= bestError) {
      bestError = error;
      distance = start + length * progress;
    }
  }
  if (distance === undefined) return undefined;
  const points = [walkPoint(path, distance, false), ...via.map(([x, y, z]) => ({ x, y, z })), target];
  return { kind, distance, branch: measurePath(points), points, point: target, stations };
}

function workTravelDistance(from, to) {
  const distance = Math.abs(from - to);
  return distance < sameWorkPointDistance ? 0 : distance;
}

function pathPoints(path, from, to) {
  const lower = Math.min(from, to);
  const upper = Math.max(from, to);
  const interior = path.legs.map(({ start }) => start).filter((start) => start > lower && start < upper);
  if (from > to) interior.reverse();
  return [from, ...interior, to].map((distance) => walkPoint(path, distance, false));
}

function samePoint(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < minimumLegLength;
}

// Walk from one work point back along its branch to the shared part of the next branch.
// Branches that start at different places on the trunk meet through the trunk.
function transferPath(rig, from, to) {
  let shared = 0;
  if (workTravelDistance(from.distance, to.distance) === 0) {
    const limit = Math.min(from.points.length, to.points.length) - 1;
    while (shared < limit && samePoint(from.points[shared], to.points[shared])) shared += 1;
  }
  const back = from.points.slice(Math.max(0, shared - 1)).reverse();
  const trunk = shared ? [] : pathPoints(rig.path, from.distance, to.distance);
  return measurePath([...back, ...trunk, ...to.points.slice(shared)]);
}

function workAccessTime(rig, workplace, from) {
  const travel = workTravelDistance(from, workplace.distance) + workTravelDistance(0, workplace.branch.total);
  return travel / rig.speed || roamingTurnSeconds;
}

function buildWateringRoutine(rig, first, stations) {
  const steps = [];
  const returnPoints = [first];
  let age = 0;
  let last = first;
  const itinerary = [first, ...stations.map(({ point: [x, y, z], yaw, via = [] }) =>
    ({ x, y, z, yaw, via: via.map(([x, y, z]) => ({ x, y, z })) }))];
  for (const [index, point] of itinerary.entries()) {
    if (index > 0) {
      const path = measurePath([last, ...point.via, point]);
      returnPoints.push(...point.via, point);
      steps.push({ start: age, end: age + workEdgeRest, point: last });
      const walk = routeWalk(rig, age + workEdgeRest, 0, path.total, last.yaw, point.yaw);
      steps.push({ ...walk, path });
      steps.push({ start: walk.end, end: walk.end + workEdgeRest, point });
      age = walk.end + workEdgeRest;
    }
    const sourceStart = estateManagerWaterStops[index];
    const duration = estateManagerWaterStops[index + 1] - sourceStart;
    steps.push({ start: age, end: age + duration, kind: 'water', point, sourceStart });
    age += duration;
    last = point;
  }
  const path = measurePath(returnPoints);
  steps.push({ start: age, end: age + workEdgeRest, point: last });
  const back = routeWalk(rig, age + workEdgeRest, path.total, 0, last.yaw, first.yaw);
  steps.push({ ...back, path });
  return { duration: back.end, steps };
}

function workDuration(workplace) {
  return workplace.routine?.duration ?? estateManagerActionDuration[workplace.kind];
}

function actionIsReady(rig, kind) {
  // Every action starts and ends in the role's carrying stance, so its carry frames are required too.
  return rig.workPoseOffsets?.[kind] !== undefined && rig.carryPoseOffset !== undefined;
}

function workIsReady(rig, work) {
  return work.kinds.every((kind) => actionIsReady(rig, kind));
}

// A plan is an ordered list of one role's workplaces visited in a single outing.
function workPlan(rig, list) {
  const key = list.map(({ kind }) => kind).join('/');
  let plan = rig.workPlans.get(key);
  if (plan) return plan;
  const transfers = [];
  let seconds = 0;
  for (const [index, workplace] of list.entries()) {
    if (index > 0) {
      const transfer = transferPath(rig, list[index - 1], workplace);
      transfers.push(transfer);
      seconds += transfer.total / rig.speed || roamingTurnSeconds;
    }
    seconds += workDuration(workplace);
  }
  plan = { workplaces: list, kinds: list.map(({ kind }) => kind), transfers, seconds };
  rig.workPlans.set(key, plan);
  return plan;
}

function workMovements(rig, plan, fromDistance, toDistance, firstPoint, lastPoint) {
  const { path } = rig;
  const { workplaces: list, transfers } = plan;
  const first = list[0];
  const last = list.at(-1);
  const moves = [{ path, from: fromDistance, to: first.distance }, { path: first.branch, from: 0, to: first.branch.total }];
  for (const [index, workplace] of list.entries()) {
    if (index > 0) moves.push({ path: transfers[index - 1], from: 0, to: transfers[index - 1].total });
    moves.push({ point: workplace.point, kind: workplace.kind, routine: workplace.routine });
  }
  moves.push({ path: last.branch, from: last.branch.total, to: 0 }, { path, from: last.distance, to: toDistance });
  const movements = [];
  for (const move of moves) {
    if (!move.kind && workTravelDistance(move.from, move.to) === 0) continue;
    // Without a walk before an action, turn in place to face its work target.
    if (move.kind && (!movements.length || movements.at(-1).kind)) {
      movements.push({ point: movements.at(-1)?.point ?? firstPoint, toYaw: move.point.yaw });
    }
    movements.push(move);
  }
  if (movements.at(-1).kind) movements.push({ point: movements.at(-1).point, toYaw: lastPoint.yaw });
  return movements;
}

function appendTrip(rig, steps, movements, age, yaw, lastYaw) {
  const headingAtStart = (step) => step.point?.yaw ?? walkPoint(step.path, step.from, step.to < step.from, true).yaw;
  for (const [index, movement] of movements.entries()) {
    if (movement.path) {
      const next = movements[index + 1];
      const endYaw = next ? headingAtStart(next) : lastYaw;
      steps.push({ ...routeWalk(rig, age, movement.from, movement.to, yaw, endYaw), path: movement.path });
    } else {
      steps.push({ ...movement, start: age, end: age + (movement.kind ? workDuration(movement) : roamingTurnSeconds) });
    }
    const step = steps.at(-1);
    age = step.end;
    yaw = step.toYaw ?? step.point.yaw;
  }
  return age;
}

function buildWorkExcursion(rig, outing, plan, herd, random) {
  const { path } = rig;
  const first = plan.workplaces[0];
  const last = plan.workplaces.at(-1);
  const pauses = outing.steps.filter(({ from, to, start, end }) => from === to &&
    (!herd || (outing.start + start >= herd.release + herdTravelSeconds + herdExitClearance
      && outing.start + end <= herd.returnStart - herdEntryClearance)));
  const pairs = [];
  for (const begin of pauses) {
    const workEnds = begin.start + workAccessTime(rig, first, begin.to) + plan.seconds + 2 * workEdgeRest;
    const finish = pauses.find((pause) => pause.end >= workEnds + workAccessTime(rig, last, pause.to));
    if (finish) pairs.push({ begin, finish });
  }
  if (!pairs.length) return undefined;

  const { begin, finish } = pairs[Math.floor(random(0, pairs.length))];
  const firstPoint = walkPoint(path, begin.to, begin.returning, true);
  const lastPoint = walkPoint(path, finish.to, finish.returning, true);
  const movements = workMovements(rig, plan, begin.to, finish.to, firstPoint, lastPoint);
  const duration = workAccessTime(rig, first, begin.to) + plan.seconds + workAccessTime(rig, last, finish.to);
  // Keep the original poses and direction at the two outdoor pauses while replacing their intervening steps.
  const age = begin.start + (finish.end - begin.start - duration) / 2;
  const steps = [{ start: begin.start, end: age, point: firstPoint }];
  const end = appendTrip(rig, steps, movements, age, firstPoint.yaw, lastPoint.yaw);
  steps.push({ start: end, end: finish.end, point: lastPoint });
  return { kinds: plan.kinds, start: begin.start, end: finish.end, steps };
}

// Use the idle gap before the next outing for a complete work trip. The trip keeps the same
// departure, works first, then roams and returns by the ordinary rules.
function reserveWorkOuting(rig, ordinary, plan, next, schedule, random) {
  const { speed, indoorPath, site, route } = rig;
  const { start } = ordinary;
  const first = plan.workplaces[0];
  const last = plan.workplaces.at(-1);
  const { distance } = first;
  const departure = route.kind === 'mine' ? clearanceSeconds : 0;
  const outward = routeWalk(rig, departure, 0, distance);
  const workDone = outward.end + workAccessTime(rig, first, distance) + plan.seconds +
    workAccessTime(rig, last, distance) + 2 * workEdgeRest + clearanceSeconds;
  const stop = { start: outward.end, end: workDone, from: distance, to: distance, returning: false };
  const closeBy = Math.min(schedule.shift.end, next?.activeFrom ?? Infinity);
  const limit = closeBy - start - (site.liveScene.hasDoor ? doorSettles : 0);
  const outing = buildRoamingOuting(rig, start, schedule.shift.end, random, {
    resume: { age: workDone, distance, steps: [outward, stop] },
    homeBy: Math.min(limit, workDone + distance / speed + random(0, 60)),
    mayGoHomeAt: workDone,
  });
  if (!outing || outing.activeUntil > closeBy) return undefined;
  const { herd } = schedule;
  if (herd) {
    const indoorClearance = (indoorPath?.legs[0]?.length ?? 0) / speed;
    if (outing.activeFrom - indoorClearance < herd.release + herdTravelSeconds + herdExitClearance ||
        outing.activeUntil + indoorClearance > herd.returnStart - herdEntryClearance) return undefined;
  }
  const work = buildWorkExcursion(rig, outing, plan, herd, random);
  return work ? { ...outing, works: [work], carry: true, reserved: true } : undefined;
}

function scheduleWorkExcursions(rig, schedule, random, allowReservation) {
  const ready = rig.workplaces.filter(({ kind }) => actionIsReady(rig, kind));
  if (!ready.length) return;
  const { outings } = schedule;
  for (let index = 0; index < outings.length; index += 1) {
    if (random(0, 1) >= workChance) continue;
    const order = [...ready];
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random(0, i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    // Drop trailing actions until the rest fits. Failed fits leave the outing empty-handed.
    for (let count = order.length; count > 0; count -= 1) {
      const plan = workPlan(rig, order.slice(0, count));
      const outing = outings[index];
      const work = buildWorkExcursion(rig, outing, plan, schedule.herd, random);
      if (work) {
        outings[index] = { ...outing, works: [work], carry: true };
        break;
      }
      const reserved = allowReservation && reserveWorkOuting(rig, outing, plan, outings[index + 1], schedule, random);
      if (reserved) {
        outings[index] = reserved;
        break;
      }
    }
  }
}

function buildRoamingOuting(rig, start, clockOut, random, limits = {}) {
  const { route, path, speed, site } = rig;
  const departure = route.kind === 'mine' ? clearanceSeconds : 0;
  const passageTime = path.apertureDistance / speed;
  const threshold = path.indoorDistance ?? 0;
  const {
    yardEnd = path.total, homeBy = departure + 2 * threshold / speed + random(30, 90), alignReturn = false,
  } = limits;
  const mayGoHomeAt = limits.mayGoHomeAt ??
    (limits.homeBy === undefined ? departure + threshold / speed + random(25, 45) : Infinity);
  const yardStart = Math.max(path.apertureDistance, threshold);
  const yardSpan = yardEnd - yardStart;
  const innerStop = yardStart + Math.min(0.30, yardSpan * 0.18);
  const minimumLeg = Math.min(1.50, (yardEnd - innerStop) * 0.30);
  const turnBy = clockOut - start;
  // A reserved work trip resumes the ordinary roaming from its yard stop.
  const { resume } = limits;
  const steps = resume ? [...resume.steps] : [];
  let age = resume?.age ?? departure;
  let distance = resume?.distance ?? 0;
  let returning = false;

  function travelTo(destination) {
    const changedDirection = (destination < distance) !== returning;
    const fromYaw = changedDirection ? walkPoint(path, distance, returning, true).yaw : undefined;
    const walk = routeWalk(rig, age, distance, destination, fromYaw);
    steps.push(walk);
    distance = destination;
    age = walk.end;
    returning = walk.returning;
  }

  while (minimumLeg > 0) {
    const available = Math.min(turnBy - age, homeBy - age - distance / speed);
    if (available < minimumDestinationPause) break;
    const dwell = random(minimumDestinationPause, Math.min(maximumDestinationPause, available));
    const range = (turnBy - age - dwell) * speed;
    const first = Math.max(innerStop, distance - range);
    // Reserve the full stop and the direct journey home before choosing a point.
    const last = Math.min(yardEnd, distance + range, (distance + (homeBy - age - dwell) * speed) / 2);
    const inward = Math.max(0, Math.min(last, distance - minimumLeg) - first);
    const outwardStart = Math.max(first, distance + minimumLeg);
    const outward = Math.max(0, last - outwardStart);
    if (inward + outward === 0) break;
    const choice = random(0, inward + outward);
    travelTo(choice < inward ? first + choice : outwardStart + choice - inward);
    const end = age + dwell;
    steps.push({ start: age, end, from: distance, to: distance, returning });
    age = end;
    if (age >= mayGoHomeAt && random(0, 1) < 0.25) break;
  }

  // A late departure with no time for a yard stop stays home.
  if (!steps.length) return undefined;
  const returnAt = age;
  travelTo(0);
  const finish = age;
  // Preview roles that work to closing start their return at the end of the shift.
  if (alignReturn) start += clamp(turnBy - returnAt, 0, Math.max(0, homeBy - finish));
  const hasDoor = site.liveScene.hasDoor;
  return { steps, start, departure, passageTime, finish,
    approach: Math.max(returnAt, finish - passageTime),
    activeFrom: start + (hasDoor ? doorStandbyStarts : 0),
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
  const openFor = eveningStart - morningEnd;
  const preview = dayRate > 1;
  const blockCount = preview ? 1 : Math.max(1, Math.round(openFor / random(52, 63)));
  const blockDuration = openFor / blockCount;
  const motionSeed = Math.floor(random(0, 0x100000000));
  return { shift: { ...shift, homeAt: eveningStart + rig.camp.duration },
    morningEnd, eveningStart, blockCount, blockDuration, motionSeed, preview };
}

function buildMerchantBlock(rig, schedule, random) {
  const { blockDuration, preview } = schedule;
  const { roadYaw } = rig.camp;
  const dwell = random(minimumDestinationPause, maximumDestinationPause);
  const walkBudget = preview ? blockDuration * 0.42 : blockDuration;
  const distance = Math.min(rig.path.total, random(1.6, 3), (walkBudget - dwell) * rig.speed / 2);
  const stroll = [];
  if (distance > 0.5) {
    const freeTime = blockDuration - 2 * distance / rig.speed - dwell;
    const leave = preview ? freeTime * random(0.60, 0.80) : freeTime / 2 + random(-2, 2);
    const outward = routeWalk(rig, leave, 0, distance, roadYaw);
    const end = outward.end + dwell;
    const fromYaw = walkPoint(rig.path, distance, false, true).yaw;
    stroll.push(outward, { start: outward.end, end, from: distance, to: distance, returning: false },
      routeWalk(rig, end, distance, 0, fromYaw, roadYaw));
  }

  const waves = [];
  function waveBetween(from, to) {
    const lead = Math.min(random(0.35, 0.70), Math.max(0.35, to - from - 1.15));
    const available = to - from - lead - 0.15;
    if (available < 0.9) return;

    // Fit complete waves to the interval so a partial slot at the end does not become a long idle.
    const count = Math.max(1, Math.round((available + 0.67) / 2.07));
    const gap = count > 1 ? clamp((available - count * random(1.27, 1.53)) / (count - 1), 0.45, 0.90) : 0;
    const duration = Math.min(1.6, (available - (count - 1) * gap) / count);
    const spare = available - count * duration - (count - 1) * gap;
    const first = from + lead + Math.min(spare / 2, 0.70 - lead);
    for (let index = 0; index < count; index += 1) {
      const start = first + index * (duration + gap);
      waves.push({ start, end: start + duration });
    }
  }

  if (stroll.length) {
    waveBetween(0, stroll[0].start);
    waveBetween(stroll.at(-1).end, blockDuration);
  } else {
    waveBetween(0, blockDuration);
  }
  return { stroll, waves };
}

function merchantMotionAt(rig, schedule, second) {
  const { morningEnd, blockCount, blockDuration, motionSeed } = schedule;
  const elapsed = second - morningEnd;
  const index = Math.min(blockCount - 1, Math.floor(elapsed / blockDuration));
  // Only the current block is needed when the map reopens or the clock jumps.
  if (schedule.motionBlock !== index) {
    const random = randomForDay(motionSeed, 'merchant/motion', index);
    schedule.motion = buildMerchantBlock(rig, schedule, random);
    schedule.motionBlock = index;
  }
  const { stroll, waves } = schedule.motion;
  const part = Math.max(0, elapsed - index * blockDuration);
  const step = intervalAt(stroll, part, 'start', 'end');
  if (step) return displayRouteStep(rig, step, part);
  const wave = intervalAt(waves, part, 'start', 'end');
  const progress = wave ? (part - wave.start) / (wave.end - wave.start) : 0;
  const point = { ...rig.camp.apron, yaw: rig.camp.roadYaw };
  if (wave && rig.wavePose !== undefined) {
    const moved = placeActor(rig, point, rig.wavePose);
    return setWaveAngle(rig, merchantWaveAngleAt(progress)) || moved;
  }
  const frame = Math.min(waveFrames.length - 1, Math.floor(progress * waveFrames.length));
  return placeActor(rig, point, wave ? waveFrames[frame] : 0);
}

// Same quaternion as merchantWaveForearmRotation(angle), written in place each frame.
function setWaveAngle(rig, angle) {
  if (rig.waveAngle === angle) return false;
  rig.waveAngle = angle;
  rig.waveArm.quaternion.set(0, 0, -Math.sin(angle / 2), Math.cos(angle / 2));
  return true;
}

function herdReturnTime(rig, outings, preferredStart) {
  let start = preferredStart;
  function avoidCrossing(from, to) {
    const clearBy = from - herdEntryClearance;
    if (start < to && start + herdTravelSeconds > clearBy) start = clearBy - herdTravelSeconds;
  }
  // The keeper must be clear of the shared ramp and its indoor approach before the flock enters.
  const indoorClearance = (rig.indoorPath?.legs[0]?.length ?? 0) / rig.speed;
  for (let i = outings.length - 1; i >= 0; i -= 1) {
    const outing = outings[i];
    avoidCrossing(outing.start + outing.approach - herdExitClearance,
      outing.start + outing.finish + indoorClearance + herdEntryClearance);
    avoidCrossing(outing.start + outing.departure - indoorClearance,
      outing.start + outing.departure + outing.passageTime + herdExitClearance);
  }
  return start;
}

function buildIndoorGaps(rig, { shift, outings, herd }, random) {
  const path = rig.indoorPath;
  const parked = walkPoint(path, path.total, false);
  const incomingYaw = walkPoint(rig.path, 0, true).yaw;
  const outgoingYaw = walkPoint(rig.path, 0, false).yaw;
  const travel = path.total / rig.speed;
  const nearDoor = 0;
  const nearDoorYaw = walkPoint(path, nearDoor, true, true).yaw;
  const crossings = herd ? [herd.release, herd.returnStart].sort((a, b) => a - b) : [];
  const gaps = [];
  // In a compressed day the approach can begin indoors before the shutter opens.
  let start = Math.min(shift.start, (outings[0]?.start ?? Infinity) - travel);
  let fromYard = false;
  // Tools are picked up and put down at the parked spot, so the walks next to a working outing carry them.
  let previousOuting;

  function append(end, toYard, nextOuting) {
    const arrival = fromYard ? routeWalk(rig, start, 0, path.total, incomingYaw) : undefined;
    const departure = toYard ? routeWalk(rig, end - travel, path.total, 0, parked.yaw, outgoingYaw) : undefined;
    const idleUntil = Math.min(departure?.start ?? end, shift.end);
    const visits = [];
    let visitFrom = arrival?.end ?? start;

    function visitUntil(until) {
      const begin = visitFrom + random(1.5, 3.3);
      const approach = routeWalk(rig, 0, path.total, nearDoor, parked.yaw);
      const leave = approach.end + random(1.1, 1.9);
      const retreat = routeWalk(rig, leave, nearDoor, path.total, nearDoorYaw);
      const active = retreat.end;
      if (begin + active > until) return;
      const period = active + random(4.5, 8.5);
      const repeats = Math.floor((until - begin - active) / period);
      visits.push({ start: begin, end: begin + repeats * period + active, period,
        steps: [approach, { start: approach.end, end: leave, from: nearDoor, to: nearDoor, returning: true }, retreat] });
    }

    for (const crossing of crossings) {
      const holdFrom = crossing - herdEntryClearance;
      const holdUntil = crossing + herdTravelSeconds + herdExitClearance;
      if (holdUntil <= visitFrom || holdFrom >= idleUntil) continue;
      visitUntil(holdFrom);
      visitFrom = holdUntil;
    }
    visitUntil(idleUntil);
    gaps.push({ start, end, arrival, departure, visits, parked, previousOuting, nextOuting });
  }

  for (const outing of outings) {
    append(outing.start, true, outing);
    start = outing.start + outing.finish;
    fromYard = true;
    previousOuting = outing;
  }
  const doorClear = Math.max(shift.end, start, herd ? herd.returnStart + herdTravelSeconds : 0);
  append(Math.max(start + travel, doorClear + doorSettles), false);
  return gaps;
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
  const yardStart = Math.max(path.apertureDistance, path.indoorDistance ?? 0);
  const yardEnd = Math.max(yardStart, Math.min(path.total, speed * walkLimit));
  const homeBy = returnsAtClockOut ? nightTime + shift.end - start - settleTime - clearanceSeconds
    : shift.end - start - settleTime - rest;
  const outing = buildRoamingOuting(rig, start, shift.end, random, { yardEnd, homeBy, alignReturn: returnsAtClockOut });
  const outings = outing ? [outing] : [];
  const herd = id === 'livestock' ? {
    release: outing ? outing.start + outing.passageTime + herdExitClearance : start + herdExitClearance,
    returnStart: herdReturnTime(rig, outings, shift.end - random(5.5, 7.5)),
  } : undefined;
  const cartWindows = route.kind === 'mine' ? buildCartWindows(outings, shift) : undefined;
  return { shift: { ...shift, homeAt: Math.max(shift.end, outing?.activeUntil ?? shift.end) }, outings, herd, cartWindows };
}

function buildSchedule(rig, shift, random, dayRate) {
  if (rig.id === 'merchant') return buildMerchantSchedule(rig, shift, random, dayRate);
  if (dayRate > 1) return buildPreviewSchedule(rig, shift, random, dayRate);

  const departureClearance = (rig.path.indoorDistance ?? 0) / rig.speed
    + (rig.route.kind === 'mine' ? clearanceSeconds : 0);
  let start = shift.start + random(2, 5) * minute;
  const outings = [];
  let herd;
  if (rig.id === 'livestock') {
    const escortLead = rig.path.apertureDistance / rig.speed + herdExitClearance;
    const release = shift.start + Math.max(random(18, 55), escortLead - doorStandbyStarts);
    herd = { release, returnStart: shift.end - random(18, 55) };
    const morning = buildRoamingOuting(rig, release - escortLead, shift.end, random);
    if (morning) {
      outings.push(morning);
      start = morning.activeUntil + random(2, 5) * minute;
    }
  }

  // Do not open the passage again after the last full yard stop that fits before clock-out.
  while (start + departureClearance < shift.end) {
    const outing = buildRoamingOuting(rig, start, shift.end, random);
    if (!outing) break;
    outings.push(outing);
    start = outing.activeUntil + random(2, 5) * minute;
  }
  if (herd) herd.returnStart = herdReturnTime(rig, outings, herd.returnStart);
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
  if (rig.shiftDoor) rig.indoorPath = createIndoorPath(rig.id, path);
  rig.workplaces = workplaces[rig.id]?.map((workplace) => workplaceRoute(path, workplace)).filter(Boolean);
  rig.workPlans = new Map();
  for (const workplace of rig.workplaces ?? []) {
    if (workplace.stations?.length) workplace.routine = buildWateringRoutine(rig, workplace.point, workplace.stations);
  }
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
  let shadow, tent, wavePose, waveArm;
  try {
    const poses = Array.from({ length: poseCount },
      (_, index) => actor.getChildByLabel(`Pose ${index}`, true));
    if (id === 'merchant') {
      for (let index = 1; index <= wavePoseCount; index += 1) {
        poses.push(actor.getChildByLabel(`Wave ${index}`, true));
      }
      // Cached versions may still include retired bedroll geometry alongside the eight poses.
      for (let index = poseCount; ; index += 1) {
        const retiredPose = actor.getChildByLabel(`Pose ${index}`, true);
        if (!retiredPose) break;
        retiredPose.visible = false;
      }
      const bedroll = actor.getChildByLabel('Camp Packed', true);
      if (bedroll) bedroll.visible = false;
      // Jointed wave: the arm turns at the elbow every frame. Older GLBs without it keep Wave 1-3.
      const [waveBase, waveUpper, waveForearm] = ['Wave base', 'Wave upper', 'Wave forearm']
        .map((label) => actor.getChildByLabel(label, true));
      if (waveBase && waveUpper && waveForearm) {
        waveBase.addChild(waveUpper, waveForearm);
        wavePose = poses.length;
        poses.push(waveBase);
      } else {
        for (const node of [waveBase, waveUpper, waveForearm]) if (node) node.visible = false;
      }
      waveArm = wavePose === undefined ? undefined : waveForearm;
    }
    if (poses.some((pose) => !pose)) throw new Error(`Missing manager poses in ${path}`);
    for (const [index, pose] of poses.entries()) pose.visible = index === 0;
    const workPoseOffsets = {};
    const workPoseLabels = [];
    const authoredPoses = new Map();
    // Pre-action cached GLBs and partial action sets can still use the original walks.
    if (workplaces[id]) {
      for (const frame of actor.getChildrenByLabel(/^Action /, true)) {
        frame.visible = false;
        authoredPoses.set(frame.label, frame);
      }
    }
    function appendFrames(kind, count) {
      const labels = Array.from({ length: count }, (_, frame) => estateManagerActionName(kind, frame));
      const frames = labels.map((label) => authoredPoses.get(label));
      if (frames.some((frame) => !frame)) return undefined;
      const offset = poses.length;
      for (const [index, frame] of frames.entries()) {
        workPoseLabels[poses.length] = labels[index];
        poses.push(frame);
      }
      return offset;
    }
    for (const { kind } of workplaces[id] ?? []) {
      workPoseOffsets[kind] = appendFrames(kind, estateManagerActionFrames[kind].length);
    }
    // Frame 0 holds the role's tools while standing; frames 1-6 match the ordinary walk frames 1-6.
    const carryKind = workplaces[id] ? estateManagerCarryKind[roleFor(id)] : undefined;
    const carryPoseOffset = carryKind ? appendFrames(carryKind, estateManagerCarryFrameCount) : undefined;
    // Authored part transforms stay untouched here; the displayed frame is rewritten from them.
    const poseTransforms = [];
    for (const index of workPoseLabels.keys()) {
      if (workPoseLabels[index] !== undefined) poseTransforms[index] = snapshotFrame(poses[index]);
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
    Object.assign(rig, { actor, shadow, tent, poses, poseIndex: 0, scale, workPoseOffsets, workPoseLabels, carryPoseOffset,
      poseTransforms, poseMatches: new Map(), blendedPose: undefined, poseNext: undefined, poseBlend: 0,
      wavePose, waveArm, waveAngle: undefined,
      // Effect parts are found by their GLB mesh names; the action frames share these geometries.
      effectGeometries: new Set(estateManagerEffectParts.map((name) => actor.source?.geometry?.[name]).filter(Boolean)) });
    // The ordinary timeline is available during preload. Only complete art can reserve an extended trip.
    if (workPoseLabels.length) rig.scheduleDay = undefined;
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
  if (!visible) {
    rig.rainwearProgress = undefined;
    rig.rainwearSecond = undefined;
  }
  const actorChanged = setVisible(rig.actor, visible);
  const shadowChanged = setVisible(rig.shadow, visible);
  return actorChanged || shadowChanged;
}

function hideRig(rig) {
  const actorChanged = setActorVisible(rig, false);
  const fadeChanged = updateRainwearFade(rig);
  return updateTent(rig, 0, 0) || actorChanged || fadeChanged;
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

function shiftDoorOpenness(second, { shift, outings, herd }) {
  const last = outings?.at(-1);
  const managerClear = last ? last.start + last.finish : -Infinity;
  const herdClear = herd ? herd.returnStart + herdTravelSeconds : -Infinity;
  const clear = Math.max(managerClear, herdClear);
  const closeAt = clear > shift.end ? clear + clearanceSeconds : shift.end;
  const opening = clamp((second - shift.start) / doorSeconds, 0, 1);
  const closing = clamp(1 - (second - closeAt) / doorSeconds, 0, 1);
  return Math.min(opening, closing);
}

function smoothStep(progress) {
  return progress * progress * (3 - 2 * progress);
}

function turnTowards(from, to, progress) {
  const delta = to - from;
  return from + Math.atan2(Math.sin(delta), Math.cos(delta)) * smoothStep(progress);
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

function walkPhase(distance) {
  return Math.max(0, distance) / 0.86 * walkFrames.length;
}

function walkPose(distance) {
  // Play the authored poses in reverse so the lifted foot swings forward.
  return walkFrames[Math.floor(walkPhase(distance)) % walkFrames.length];
}

function displayRouteStep(rig, step, part, path = rig.path, poseOffset = 0) {
  const { start, end, from, to, returning, fromYaw, toYaw } = step;
  const progress = (part - start) / (end - start);
  const distance = from + (to - from) * progress;
  const point = walkPoint(path, distance, returning, true);
  const turnTime = Math.min(roamingTurnSeconds, (end - start) / 2);
  if (fromYaw !== undefined && part - start < turnTime) {
    point.yaw = turnTowards(fromYaw, point.yaw, (part - start) / turnTime);
  }
  if (toYaw !== undefined && end - part < turnTime) {
    point.yaw = turnTowards(point.yaw, toYaw, 1 - (end - part) / turnTime);
  }
  if (from === to) return displayPathActor(rig, distance, point, poseOffset, path);
  // Only tool-carrying walk frames have part transforms; whole-body walk poses still switch per step.
  const phase = walkPhase(returning ? path.total - distance : distance);
  const stride = Math.floor(phase);
  const pose = poseOffset + walkFrames[stride % walkFrames.length];
  const next = poseOffset + walkFrames[(stride + 1) % walkFrames.length];
  return displayPathActor(rig, distance, point, pose, path, next, phase - stride);
}

function displayPathActor(rig, distance, point, pose, path = rig.path, nextPose, blend = 0) {
  rig.indoors = distance < (path.indoorDistance ?? 0);
  return placeActor(rig, point, pose, 1, nextPose, blend);
}

function snapshotFrame(frame) {
  const parts = frame.children;
  const transforms = new Float64Array(parts.length * partTransformSize);
  for (const [index, { position: p, quaternion: q, scale: s }] of parts.entries()) {
    transforms.set([p.x, p.y, p.z, q.x, q.y, q.z, q.w, s.x, s.y, s.z], index * partTransformSize);
  }
  return transforms;
}

function restsInPlace(transforms, offset) {
  return transforms[offset] === 0 && transforms[offset + 1] === 0 && transforms[offset + 2] === 0
    && transforms[offset + 3] === 0 && transforms[offset + 4] === 0 && transforms[offset + 5] === 0
    && transforms[offset + 6] === 1 && transforms[offset + 7] === 1 && transforms[offset + 8] === 1
    && transforms[offset + 9] === 1;
}

// Frames blend when they list the same parts in the same order. Parts drawn in place
// (the walking boots) may differ: both rest at the origin, so the shown frame keeps its own.
function framesMatch(rig, from, to) {
  const a = rig.poseTransforms[from];
  const b = rig.poseTransforms[to];
  if (!a || !b || a.length !== b.length) return false;
  const partsA = rig.poses[from].children;
  const partsB = rig.poses[to].children;
  if (partsA.length * partTransformSize !== a.length || partsB.length * partTransformSize !== b.length) return false;
  for (let index = 0; index < partsA.length; index += 1) {
    const geometry = partsA[index].geometry;
    if (!geometry) return false;
    if (geometry === partsB[index].geometry) continue;
    const offset = index * partTransformSize;
    if (!partsB[index].geometry || !restsInPlace(a, offset) || !restsInPlace(b, offset)) return false;
  }
  return true;
}

function framesBlend(rig, from, to) {
  if (!rig.poseTransforms) return false;
  const key = from * 65536 + to;
  let match = rig.poseMatches.get(key);
  if (match === undefined) {
    match = framesMatch(rig, from, to);
    rig.poseMatches.set(key, match);
  }
  return match;
}

function writeFrame(rig, index, nextIndex, amount) {
  const parts = rig.poses[index].children;
  const a = rig.poseTransforms[index];
  const b = rig.poseTransforms[nextIndex] ?? a;
  for (let part = 0, o = 0; part < parts.length; part += 1, o += partTransformSize) {
    const { position, quaternion, scale, geometry } = parts[part];
    const share = rig.effectGeometries.has(geometry) && Math.hypot(b[o] - a[o], b[o + 1] - a[o + 1], b[o + 2] - a[o + 2])
      > estateManagerEffectJumpLimit ? 0 : amount;
    position.set(a[o] + (b[o] - a[o]) * share, a[o + 1] + (b[o + 1] - a[o + 1]) * share,
      a[o + 2] + (b[o + 2] - a[o + 2]) * share);
    // Normalized linear blend along the shorter arc.
    const sign = a[o + 3] * b[o + 3] + a[o + 4] * b[o + 4] + a[o + 5] * b[o + 5] + a[o + 6] * b[o + 6] < 0 ? -1 : 1;
    const qx = a[o + 3] + (sign * b[o + 3] - a[o + 3]) * share;
    const qy = a[o + 4] + (sign * b[o + 4] - a[o + 4]) * share;
    const qz = a[o + 5] + (sign * b[o + 5] - a[o + 5]) * share;
    const qw = a[o + 6] + (sign * b[o + 6] - a[o + 6]) * share;
    const length = Math.sqrt(qx * qx + qy * qy + qz * qz + qw * qw) || 1;
    quaternion.set(qx / length, qy / length, qz / length, qw / length);
    scale.set(a[o + 7] + (b[o + 7] - a[o + 7]) * share, a[o + 8] + (b[o + 8] - a[o + 8]) * share,
      a[o + 9] + (b[o + 9] - a[o + 9]) * share);
  }
}

function restoreFrame(rig, index) {
  const parts = rig.poses[index].children;
  const transforms = rig.poseTransforms[index];
  for (let part = 0, o = 0; part < parts.length; part += 1, o += partTransformSize) {
    const { position, quaternion, scale } = parts[part];
    position.set(transforms[o], transforms[o + 1], transforms[o + 2]);
    quaternion.set(transforms[o + 3], transforms[o + 4], transforms[o + 5], transforms[o + 6]);
    scale.set(transforms[o + 7], transforms[o + 8], transforms[o + 9]);
  }
}

// Shows the frame at `index` moved `amount` of the way towards `nextIndex`. A frame left
// behind or shown without a blend gets its authored transforms back.
function blendPose(rig, index, nextIndex, amount) {
  if (!(amount > 0) || nextIndex === undefined || nextIndex === index || !framesBlend(rig, index, nextIndex)) {
    rig.poseNext = undefined;
    rig.poseBlend = 0;
    if (rig.blendedPose === undefined) return false;
    restoreFrame(rig, rig.blendedPose);
    rig.blendedPose = undefined;
    return true;
  }
  if (rig.blendedPose === index && rig.poseNext === nextIndex && rig.poseBlend === amount) return false;
  if (rig.blendedPose !== undefined && rig.blendedPose !== index) restoreFrame(rig, rig.blendedPose);
  writeFrame(rig, index, nextIndex, amount);
  rig.blendedPose = index;
  rig.poseNext = nextIndex;
  rig.poseBlend = amount;
  return true;
}

function displayIndoor(rig, schedule, second) {
  const gap = intervalAt(schedule.indoorGaps, second, 'start', 'end');
  if (!gap) return setActorVisible(rig, false);
  const carry = rig.carryPoseOffset ?? 0;
  if (gap.arrival && second < gap.arrival.end) {
    return displayRouteStep(rig, gap.arrival, second, rig.indoorPath, outingCarries(gap.previousOuting) ? carry : 0);
  }
  if (gap.departure && second >= gap.departure.start) {
    return displayRouteStep(rig, gap.departure, second, rig.indoorPath, outingCarries(gap.nextOuting) ? carry : 0);
  }
  const visit = intervalAt(gap.visits, second, 'start', 'end');
  if (visit) {
    const age = (second - visit.start) % visit.period;
    const step = intervalAt(visit.steps, age, 'start', 'end');
    if (step) return displayRouteStep(rig, step, age, rig.indoorPath);
  }
  rig.indoors = true;
  return placeActor(rig, gap.parked, 0);
}

function placeActor(rig, { x, y, z, yaw }, poseIndex, posture = 1, nextPose, blend = 0) {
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
  if (blendPose(rig, poseIndex, nextPose, blend)) changed = true;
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
  const { yaw, roadYaw, apron, interior, stash, cargoRoute, emptyWalk, loadedWalk, duration } = rig.camp;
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
  const firstLegYaw = cargoRoute.legs[0].yaw;
  const stashYaw = Math.atan2(rig.camp.bundle.x - stash.x, rig.camp.bundle.z - stash.z);

  function useCargoLane(amount, reversing, carrying) {
    progress = 0;
    const distance = (reversing ? 1 - amount : amount) * cargoRoute.total;
    point = walkPoint(cargoRoute, distance, reversing, true);
    pose = walkPose(amount * cargoRoute.total);
    const firstYaw = reversing ? (carrying ? inward : roadYaw) : firstLegYaw;
    const lastYaw = reversing ? stashYaw : (carrying ? inward : roadYaw);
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
    const stroke = 4 * Math.PI * amount;
    const reach = 0.11 * Math.sin(Math.PI * amount) + 0.11 * (1 - Math.cos(stroke));
    point = { ...apron, x: apron.x - reach * Math.sin(yaw), z: apron.z - reach * Math.cos(yaw),
      yaw: inward + 0.12 * Math.sin(stroke) };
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
  const { shift, morningEnd, eveningStart } = schedule;
  if (schedule.carryFrom !== undefined && second < schedule.carryFrom + rig.camp.duration) {
    return displayMerchantAtCamp(rig, second - schedule.carryFrom, true);
  }
  if (second < morningEnd) return displayMerchantAtCamp(rig, second - shift.start, false);
  if (second >= eveningStart) return displayMerchantAtCamp(rig, second - eveningStart, true);

  const changed = merchantMotionAt(rig, schedule, second);
  return updateTent(rig, 0, 0) || changed;
}

function displayWorkStep(rig, step, part) {
  if (step.routine) {
    const age = part - step.start;
    const routine = intervalAt(step.routine.steps, age, 'start', 'end');
    return routine ? displayWorkStep(rig, routine, age) : placeActor(rig, step.point, rig.carryPoseOffset);
  }
  // Every walk, turn and stand within a work trip holds the role's tools.
  const poseOffset = rig.carryPoseOffset;
  if (step.path) return displayRouteStep(rig, step, part, step.path, poseOffset);
  if (step.toYaw !== undefined) {
    const yaw = turnTowards(step.point.yaw, step.toYaw, (part - step.start) / (step.end - step.start));
    return placeActor(rig, { ...step.point, yaw }, poseOffset);
  }
  if (!step.kind) return placeActor(rig, step.point, poseOffset);
  const frameStarts = estateManagerActionFrames[step.kind];
  const elapsed = (step.sourceStart ?? 0) + (part - step.start);
  let frame = 0;
  let end = frameStarts.length;
  while (frame + 1 < end) {
    const middle = (frame + end) >>> 1;
    if (frameStarts[middle] <= elapsed) frame = middle;
    else end = middle;
  }
  // Blend towards the next authored frame; the last frame is the held standing pose.
  const offset = rig.workPoseOffsets[step.kind];
  const nextStart = frameStarts[frame + 1];
  const blend = nextStart === undefined ? 0
    : clamp((elapsed - frameStarts[frame]) / (nextStart - frameStarts[frame]), 0, 1);
  return placeActor(rig, step.point, offset + frame, 1, offset + frame + 1, blend);
}

// Sweeping and watering are not done in the rain. Feeding and fishing continue.
const rainAvoidingKinds = new Set(['sweep', 'water']);

function avoidsRain(outing) {
  return Boolean(outing.works?.some(({ kinds }) => kinds.some((kind) => rainAvoidingKinds.has(kind))));
}

// The weather is a session sample, so each working outing reads it once when first shown
// from the doorway and keeps the result in the day's schedule.
function decideRain(outing, second, raining, hasDoor) {
  if (outing.rainSkip !== undefined) return;
  if (second < (hasDoor ? outing.activeFrom : outing.start + outing.departure)) return;
  outing.rainSkip = raining && avoidsRain(outing);
}

// A rain-skipped reserved trip was never part of the ordinary day, so it does not happen.
function skippedTrip(outing) {
  return outing?.reserved && outing.rainSkip === true;
}

function outingCarries(outing) {
  return Boolean(outing?.carry && outing.rainSkip !== true);
}

function updateRig(rig, schedule, part) {
  const { departure, finish, steps, works } = schedule;
  // A rain-skipped ordinary outing keeps its original empty-handed roaming.
  const working = outingCarries(schedule);
  const work = working && intervalAt(works, part, 'start', 'end');
  const workStep = work && workIsReady(rig, work) && intervalAt(work.steps, part, 'start', 'end');
  if (workStep) return displayWorkStep(rig, workStep, part);
  // A working outing holds the tools from the doorway out and back again.
  const pose = working && works.every((planned) => workIsReady(rig, planned)) ? rig.carryPoseOffset : 0;
  const step = intervalAt(steps, part, 'start', 'end');
  if (step) return displayRouteStep(rig, step, part, rig.path, pose);
  if (rig.site.liveScene.hasDoor) {
    if (part >= doorStandbyStarts && part < departure) {
      return displayPathActor(rig, 0, walkPoint(rig.path, 0, false), pose);
    }
    if (part >= finish && part < finish + doorSettles) {
      return displayPathActor(rig, 0, walkPoint(rig.path, 0, true), pose);
    }
  }
  return setActorVisible(rig, false);
}

function intervalAt(intervals, second, startKey, endKey) {
  let first = 0;
  let end = intervals.length;
  while (first < end) {
    const middle = (first + end) >>> 1;
    if (intervals[middle][startKey] <= second) first = middle + 1;
    else end = middle;
  }
  const interval = intervals[first - 1];
  return interval && second < interval[endKey] ? interval : undefined;
}

function updateDoorAndActor(rig, schedule, second, raining) {
  const { liveScene } = rig.site;
  const ready = actorIsReady(rig);
  rig.indoors = false;
  if (rig.camp) return ready && updateMerchant(rig, schedule, second);

  let outing = intervalAt(schedule.outings, second, 'activeFrom', 'activeUntil');
  if (outing) decideRain(outing, second, raining, liveScene.hasDoor);
  // A skipped trip leaves the manager indoors with the door closed, as if it were not scheduled.
  const skipped = skippedTrip(outing);
  if (skipped) outing = undefined;
  const part = outing ? second - outing.start : 0;
  if (rig.shiftDoor) {
    const doorChanged = liveScene.setDoor(shiftDoorOpenness(second, schedule));
    if (skipped) {
      rig.indoors = true;
      const parked = schedule.indoorGaps?.[0]?.parked;
      return doorChanged || (ready && (parked ? placeActor(rig, parked, 0) : setActorVisible(rig, false)));
    }
    const onOuting = outing && part >= outing.departure && part < outing.finish;
    const actorChanged = ready && (onOuting ? updateRig(rig, outing, part) : displayIndoor(rig, schedule, second));
    return doorChanged || actorChanged;
  }
  const openness = liveScene.hasDoor && outing && ready
    ? doorOpenness(part, outing, liveScene.defaultOpen) : 0;
  if (liveScene.hasDoor && openness === 0) {
    const doorChanged = liveScene.setDoor(0);
    const actorChanged = ready && (outing ? updateRig(rig, outing, part) : setActorVisible(rig, false));
    return actorChanged || doorChanged;
  }
  const actorChanged = ready && (outing ? updateRig(rig, outing, part) : setActorVisible(rig, false));
  return (liveScene.hasDoor && liveScene.setDoor(openness)) || actorChanged;
}

function updateRainwear(rig, raining, second) {
  if (!actorIsReady(rig) || !rig.actor.visible) return false;
  const target = raining && !rig.indoors ? 1 : 0;
  const progress = rig.rainwearProgress ?? target;
  const elapsed = clamp(second - (rig.rainwearSecond ?? second), 0, 0.1);
  const step = elapsed / rainwearFadeSeconds;
  const next = progress + clamp(target - progress, -step, step);
  rig.rainwearProgress = next;
  rig.rainwearSecond = second;

  const previousMesh = rig.raincoat?.mesh;
  if (next > 0) {
    rig.raincoat ??= mountEstateManagerRaincoat(rig.actor, { role: roleFor(rig.id), gender: rig.gender });
    if (rig.poseIndex === rig.wavePose) {
      rig.raincoat.setWaveAngle(rig.waveAngle ?? 0);
      rig.raincoat.setPose(estateManagerRaincoatWave);
    } else {
      const blending = rig.blendedPose === rig.poseIndex && rig.poseBlend > 0;
      rig.raincoat.setPose(rig.workPoseLabels[rig.poseIndex] ?? rig.poseIndex,
        blending ? rig.workPoseLabels[rig.poseNext] : undefined, blending ? rig.poseBlend : 0);
    }
  }
  rig.raincoat?.setVisible(next > 0);
  const dryPoseChanged = setVisible(rig.poses[rig.poseIndex], next < 1);
  return dryPoseChanged || previousMesh !== rig.raincoat?.mesh;
}

function fadeNode(rig, node, opacity) {
  if (!node?.visible) return false;
  let changed = false;
  if (node instanceof Mesh3D) {
    const saved = rig.fadingMeshes.get(node);
    const original = saved ?? node.material;
    const alpha = original.alpha * opacity;
    let blend = rig.fadeMaterials.get(original);
    if (!blend) {
      blend = original.clone({ alphaMode: 'blend', alpha });
      rig.fadeMaterials.set(original, blend);
    } else if (blend.alpha !== alpha) {
      blend.alpha = alpha;
      changed = true;
    }
    if (!saved) {
      rig.fadingMeshes.set(node, original);
      node.material = blend;
      changed = true;
    }
  }
  for (const child of node.children) {
    if (fadeNode(rig, child, opacity)) changed = true;
  }
  return changed;
}

function updateRainwearFade(rig) {
  if (!actorIsReady(rig)) return false;
  const rainwear = smoothStep(rig.rainwearProgress ?? 0);
  if (!rig.actor.visible || rainwear === 0 || rainwear === 1) {
    if (!rig.fadingMeshes?.size) return false;
    for (const [mesh, original] of rig.fadingMeshes) mesh.material = original;
    rig.fadingMeshes.clear();
    return true;
  }
  // The outfits use distinct source materials, so their cloned alphas are independent.
  rig.fadeMaterials ??= new Map();
  rig.fadingMeshes ??= new Map();
  const clothesChanged = fadeNode(rig, rig.poses[rig.poseIndex], 1 - rainwear);
  const coatChanged = fadeNode(rig, rig.raincoat?.mesh, rainwear);
  return clothesChanged || coatChanged;
}

function destroyRig(rig) {
  rig.destroyed = true;
  const { actor, shadow, tent, raincoat } = rig;
  raincoat?.destroy();
  tent?.destroy();
  if (actor && !actor.destroyed) actor.destroy({ children: true });
  if (shadow && !shadow.destroyed) shadow.destroy();
  if (rig.fadeMaterials) {
    for (const blend of rig.fadeMaterials.values()) blend.destroy();
  }
}

// The development panel inserts a work trip into the current schedule. The ordinary
// door, actor and herd code then plays it like any planned work.
let mountDevelopmentManagerPlayback, carryDevelopmentOutings;
if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) {
  const shiftOuting = (outing, delta) => ({ ...outing, start: outing.start + delta,
    activeFrom: outing.activeFrom + delta, activeUntil: outing.activeUntil + delta, development: true });

  const shiftStep = (step, delta) => ({ ...step, start: step.start + delta, end: step.end + delta });

  // Back-to-back outings keep room for the indoor walk and the door.
  const outingGap = (rig) => 1 + (rig.indoorPath ? 2 * rig.indoorPath.total / rig.speed : 0);

  // Postpone later outings only as far as needed to follow the inserted work.
  function postponeFollowing(rig, outings, from) {
    for (let index = Math.max(1, from); index < outings.length; index += 1) {
      const delta = outings[index - 1].activeUntil + outingGap(rig) - outings[index].activeFrom;
      if (delta <= 0) break;
      outings[index] = shiftOuting(outings[index], delta);
    }
  }

  function afterWorks(works, at) {
    for (const work of works) {
      if (at >= work.start && at < work.end) at = work.end;
    }
    return at;
  }

  // Start the work at the next yard stop shown by the outing and delay every later step.
  function insertIntoOuting(rig, outing, part, plan) {
    const works = outing.works ?? [];
    const earliest = afterWorks(works, Math.max(part, outing.departure));
    for (const [pauseIndex, pause] of outing.steps.entries()) {
      if (pause.from !== pause.to || pause.end <= earliest) continue;
      const at = afterWorks(works, Math.max(earliest, pause.start));
      if (at >= pause.end) continue;
      const point = walkPoint(rig.path, pause.to, pause.returning, true);
      const steps = [];
      const movements = workMovements(rig, plan, pause.to, pause.to, point, point);
      const end = appendTrip(rig, steps, movements, at, point.yaw, point.yaw);
      const delta = end - at;
      const shiftedSteps = outing.steps.map((step, index) => {
        if (index === pauseIndex && step.start < at) return { ...step, end: step.end + delta };
        return step.start >= at ? shiftStep(step, delta) : step;
      });
      const shiftedWorks = works.map((work) => work.start < at ? work
        : { ...shiftStep(work, delta), steps: work.steps.map((step) => shiftStep(step, delta)) });
      shiftedWorks.push({ kinds: plan.kinds, start: at, end, steps, development: true });
      shiftedWorks.sort((a, b) => a.start - b.start);
      return { ...outing, steps: shiftedSteps, works: shiftedWorks, carry: true, rainSkip: false, finish: outing.finish + delta,
        approach: outing.approach + delta, activeUntil: outing.activeUntil + delta, development: true };
    }
    return undefined;
  }

  // End the outing at the current spot and take the ordinary walk home from there.
  function returnHomeNow(rig, outing, part, step) {
    const { path, site } = rig;
    const index = outing.steps.indexOf(step);
    const pause = step.from === step.to;
    const progress = pause ? 0 : (part - step.start) / (step.end - step.start);
    const distance = step.from + (step.to - step.from) * progress;
    const returning = pause ? step.returning : step.to < step.from;
    const current = pause ? { ...step, end: part } : { ...step, end: part, to: distance, toYaw: undefined };
    const fromYaw = returning ? undefined : walkPoint(path, distance, false, true).yaw;
    const home = routeWalk(rig, part, distance, 0, fromYaw);
    const finish = home.end;
    return { ...outing, steps: [...outing.steps.slice(0, index), current, home], finish,
      approach: Math.max(part, finish - outing.passageTime),
      activeUntil: outing.start + finish + (site.liveScene.hasDoor ? doorSettles : 0), development: true };
  }

  // At home, leave on a reserved work trip as soon as the previous outing has cleared the door.
  function reserveNow(rig, schedule, second, plan, previous) {
    const { indoorPath, speed, site } = rig;
    const standby = site.liveScene.hasDoor ? doorStandbyStarts : 0;
    const indoorTravel = indoorPath ? indoorPath.total / speed : 0;
    const earliest = previous ? previous.activeUntil + outingGap(rig) : -Infinity;
    const start = Math.max(second + indoorTravel, earliest) - standby;
    const random = randomForDay(rig.phase, `${rig.id}/development`, String(second));
    const outing = reserveWorkOuting(rig, { start }, plan, undefined,
      { shift: { end: Infinity }, herd: schedule.herd }, random);
    if (!outing) return undefined;
    // The request was accepted in dry weather, so the trip does not read the rain again.
    return { ...outing, works: outing.works.map((work) => ({ ...work, development: true })),
      development: true, rainSkip: false };
  }

  function insertionFits(rig, { shift, herd }, outings) {
    const indoorClearance = (rig.indoorPath?.legs[0]?.length ?? 0) / rig.speed;
    return outings.every((outing) => {
      if (!outing.development) return true;
      // The shift door opens at clock-in; outings before it cannot pass.
      if (rig.shiftDoor && outing.start + outing.departure < shift.start + doorSeconds) return false;
      if (!herd) return true;
      const returnFrom = herd.returnStart - herdEntryClearance;
      if (outing.activeFrom - indoorClearance < herd.returnStart + herdTravelSeconds + herdExitClearance &&
          outing.activeUntil + indoorClearance > returnFrom) return false;
      const outFrom = herd.release + herdTravelSeconds + herdExitClearance;
      return (outing.works ?? []).every(({ start, end, development }) => !development ||
        (outing.start + start >= outFrom && outing.start + end <= returnFrom));
    });
  }

  function refreshSchedule(rig, schedule) {
    const { shift, civilShift, outings } = schedule;
    shift.homeAt = Math.max(shift.end, outings.at(-1)?.activeUntil ?? shift.end);
    if (civilShift) civilShift.homeAt = civilShift.end + (shift.homeAt - shift.end) * (rig.scheduleRate ?? 1);
    if (rig.indoorPath) {
      schedule.indoorGaps = buildIndoorGaps(rig, schedule,
        randomForDay(rig.phase, `${rig.id}/development-indoor`, String(outings.length)));
    }
  }

  function insertWork(rig, schedule, second, kind, raining) {
    if (raining && rainAvoidingKinds.has(kind)) return false;
    const workplace = rig.workplaces?.find((candidate) => candidate.kind === kind);
    if (!workplace || !actionIsReady(rig, kind) || !schedule.outings) return false;
    const plan = workPlan(rig, [workplace]);
    const outings = schedule.outings.slice();
    let index = outings.findIndex((outing) => outing.activeFrom > second);
    if (index === -1) index = outings.length;
    // A rain-skipped reserved trip never left the house; the new trip replaces it.
    if (skippedTrip(outings[index - 1])) {
      outings.splice(index - 1, 1);
      index -= 1;
    }
    let previous = outings[index - 1];
    const part = previous && second - previous.start;
    const outside = previous && second < previous.activeUntil && part < previous.finish;
    const carrying = outingCarries(previous);
    // Wait for the empty-handed manager to leave the doorway, then turn back from the yard.
    if (outside && !carrying && part < previous.departure) return undefined;
    const inserted = outside && carrying ? insertIntoOuting(rig, previous, part, plan) : undefined;
    if (inserted) {
      outings[index - 1] = inserted;
      postponeFollowing(rig, outings, index);
    } else {
      if (outside && !carrying) {
        const step = intervalAt(previous.steps, part, 'start', 'end');
        if (!step) return undefined;
        // Tools are only picked up indoors, so an empty-handed outing goes home first.
        if (!(step.to === 0 && step.to < step.from)) {
          previous = returnHomeNow(rig, previous, part, step);
          outings[index - 1] = previous;
        }
      }
      // At home, or on the way home: leave again with the tools once the door is clear.
      const outing = reserveNow(rig, schedule, second, plan, previous);
      if (!outing) return false;
      outings.splice(index, 0, outing);
      postponeFollowing(rig, outings, index + 1);
    }
    if (!insertionFits(rig, schedule, outings)) return false;
    schedule.outings = outings;
    refreshSchedule(rig, schedule);
    return true;
  }

  // A trip running past midnight continues at the original pace in the next day's schedule.
  carryDevelopmentOutings = (rig, previous, schedule, dayLength) => {
    const carried = previous.outings.filter((outing) => outing.development && outing.activeUntil > dayLength)
      .map((outing) => shiftOuting(outing, -dayLength));
    if (!carried.length) return;
    schedule.outings.unshift(...carried);
    postponeFollowing(rig, schedule.outings, carried.length);
    schedule.shift.homeAt = Math.max(schedule.shift.end, schedule.outings.at(-1).activeUntil);
  };

  mountDevelopmentManagerPlayback = () => {
    let pending;
    return {
      queue(rig, kind) {
        if (pending || !rig?.site.liveScene || rig.failed || rig.site.liveScene.failed ||
            !workplaces[rig.id]?.some((workplace) => workplace.kind === kind) ||
            (actorIsReady(rig) && !actionIsReady(rig, kind))) return false;
        return new Promise((resolve) => { pending = { rig, kind, resolve }; });
      },
      clear() {
        pending?.resolve(false);
        pending = undefined;
      },
      forget(rig) {
        if (pending?.rig !== rig) return;
        pending.resolve(false);
        pending = undefined;
      },
      reportUnavailable(rig) {
        if (pending?.rig === rig && (rig.failed || rig.site.liveScene.failed)) {
          pending.resolve(false);
          pending = undefined;
        }
      },
      update(rig, schedule, second, raining) {
        if (pending?.rig !== rig || !schedule || !rig.inView || !actorIsReady(rig)) return;
        const { kind, resolve } = pending;
        const inserted = insertWork(rig, schedule, second, kind, raining);
        // Undefined keeps the request until the manager leaves the doorway.
        if (inserted === undefined) return;
        pending = undefined;
        resolve(inserted);
      },
    };
  };
}

// Read-only queries for tapping a manager on the map. They read the pose and schedule the last
// update left and never change a rig, its schedule or the scene.
const chatArtWidth = 2 * artCenterX;
const chatArtHeight = 2 * artCenterY;
// Candidate box around the actor, in world units from the foot point: one manager height to each
// side, above the head and below the feet, so held tools and work poses stay inside it. Only
// points inside the box are tested against the drawn pixels.
const chatReach = managerHeight;
const chatFoot = {};
const chatHead = {};
const chatBox = {};
const chatCandidates = [];

// The candidate box of a shown manager in terrain coordinates (the map site's x/y space), or false.
function chatTarget(rig, out) {
  const { actor, site } = rig;
  const scene = site.liveScene;
  if (!rig.inView || !actorIsReady(rig) || !actor.visible || !scene?.ready || !site.art.visible) return false;
  const { x, y, z } = actor.position;
  const posture = rig.scale ? actor.scale.y / rig.scale : 1;
  scene.artFromWorld(x, y, z, chatFoot);
  scene.artFromWorld(x, y + managerHeight * posture, z, chatHead);
  // The scene is drawn only within its padded viewport; a manager outside it is not on screen.
  const pad = estateLiveViewportPadding;
  if (chatFoot.x < -pad || chatFoot.x > chatArtWidth + pad || chatHead.y > chatArtHeight + pad ||
      chatFoot.y < -pad) return false;
  const { unit } = site;
  const pixels = scene.pixelsPerUnit * unit;
  const footX = site.x + (chatFoot.x - artCenterX) * unit;
  const footY = site.y + (chatFoot.y - artCenterY) * unit;
  const headY = site.y + (chatHead.y - artCenterY) * unit;
  out.left = footX - chatReach * pixels;
  out.right = footX + chatReach * pixels;
  out.top = Math.min(headY, footY) - chatReach * pixels;
  out.bottom = Math.max(headY, footY) + chatReach * pixels;
  out.centerX = footX;
  out.centerY = (headY + footY) / 2;
  return true;
}

function merchantWavingAt(rig, schedule, second) {
  const { morningEnd, eveningStart, blockCount, blockDuration, motionSeed } = schedule;
  if (schedule.carryFrom !== undefined && second < schedule.carryFrom + rig.camp.duration) return false;
  if (second < morningEnd || second >= eveningStart) return false;
  const elapsed = second - morningEnd;
  const index = Math.min(blockCount - 1, Math.floor(elapsed / blockDuration));
  // The same seeded block the display builds; computed here without storing it.
  const motion = schedule.motionBlock === index ? schedule.motion
    : buildMerchantBlock(rig, schedule, randomForDay(motionSeed, 'merchant/motion', index));
  const part = Math.max(0, elapsed - index * blockDuration);
  if (intervalAt(motion.stroll, part, 'start', 'end')) return false;
  return Boolean(intervalAt(motion.waves, part, 'start', 'end'));
}

// The merchant strolls and waves between pitching the tent in the morning and packing it up.
function merchantStrollingAt(rig, schedule, second) {
  const { morningEnd, eveningStart } = schedule;
  if (schedule.carryFrom !== undefined && second < schedule.carryFrom + rig.camp.duration) return false;
  return second >= morningEnd && second < eveningStart;
}

// The schedule time (seconds from the outing's start) at which an outing first takes the manager
// outdoors: its first outward walk crosses the indoor part of the path (the start of the walk for
// sites without one). A carried work trip that begins earlier counts from its start. The walk
// part is kept on the outing, as the rain decision is.
function outdoorPart(rig, outing) {
  if (outing.outdoorPart === undefined) {
    const threshold = rig.path?.indoorDistance ?? 0;
    let part = outing.finish;
    for (const step of outing.steps ?? []) {
      if (step.to <= step.from || step.to < threshold) continue;
      part = step.from >= threshold ? step.start
        : step.start + (threshold - step.from) / (step.to - step.from) * (step.end - step.start);
      break;
    }
    outing.outdoorPart = part;
  }
  const work = outingCarries(outing) ? outing.works?.[0] : undefined;
  return work && work.start < outing.outdoorPart ? work.start : outing.outdoorPart;
}

// The work kind a manager is performing: the whole work segment of a working outing counts,
// including its walks and turns. Walks take the next action's kind, the walk back the last one.
function chatWorkKind(rig, schedule, second) {
  const outing = schedule.outings && intervalAt(schedule.outings, second, 'activeFrom', 'activeUntil');
  if (!outing || skippedTrip(outing) || !outingCarries(outing)) return undefined;
  const part = second - outing.start;
  const work = outing.works && intervalAt(outing.works, part, 'start', 'end');
  if (!work || !workIsReady(rig, work)) return undefined;
  const step = intervalAt(work.steps, part, 'start', 'end');
  const index = step ? work.steps.indexOf(step) : -1;
  if (index >= 0) {
    for (let next = index; next < work.steps.length; next += 1) {
      if (work.steps[next].kind) return work.steps[next].kind;
    }
    for (let previous = index - 1; previous >= 0; previous -= 1) {
      if (work.steps[previous].kind) return work.steps[previous].kind;
    }
  }
  return work.kinds[0];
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
  let development;
  if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) development = mountDevelopmentManagerPlayback();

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

  function fallbackHerd(shift, dayRate) {
    return { release: shift.start + (dayRate > 1 ? 2 : 30), returnStart: shift.end - (dayRate > 1 ? 6 : 45) };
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
      if (rig.workplaces?.length) {
        scheduleWorkExcursions(rig, schedule, randomForDay(sessionSeed, `${rig.id}/work`, clock.dayKey), dayRate === 1);
      }
      if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__ && rig.schedule?.outings &&
          rig.scheduleRate === dayRate && rig.scheduleCycle + 1 === clock.cycleIndex) {
        carryDevelopmentOutings(rig, rig.schedule, schedule, civilDaySeconds / dayRate);
      }
      if (rig.indoorPath) schedule.indoorGaps = buildIndoorGaps(rig, schedule, random);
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
      rig.scheduleCycle = clock.cycleIndex;
    }
    return rig.schedule;
  }

  function applyPose(rig, schedule, second, raining) {
    if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) development.update(rig, schedule, second, raining);
    const moved = updateDoorAndActor(rig, schedule, second, raining);
    const outfitChanged = updateRainwear(rig, raining, second);
    const faded = updateRainwearFade(rig);
    if (!moved && !outfitChanged && !faded) return false;
    rig.site.liveScene.invalidate();
    return true;
  }

  function applyShiftDoor(rig, schedule, clock, second) {
    if (!schedule) {
      const dayRate = clock.rate ?? 1;
      const civilShift = shiftForDay(rig.id, clock.dayKey);
      const shift = { start: civilShift.start / dayRate, end: civilShift.end / dayRate };
      schedule = { shift, herd: rig.id === 'livestock' ? fallbackHerd(shift, dayRate) : undefined };
    }
    return rig.site.liveScene.setDoor(shiftDoorOpenness(second, schedule));
  }

  // The manager drawn at this terrain point. Managers whose candidate boxes hold the point are
  // tried nearest body center first; the first whose own pixels show there wins. A manager hidden
  // behind its building, another manager or a doorway shows no pixel there. `probe.wait` reads the
  // pixel back at once (taps); otherwise the answer of an earlier asynchronous read is used
  // (hover). `probe.covered(site, x, y, wait)`, when given, reports map layers drawn over the
  // manager's scene at the point; true or undefined (unknown) hides the manager there.
  function findManagerAt(x, y, probe) {
    if (destroyed) return undefined;
    chatCandidates.length = 0;
    for (const rig of rigs.values()) {
      if (!chatTarget(rig, chatBox)) continue;
      if (x < chatBox.left || x > chatBox.right || y < chatBox.top || y > chatBox.bottom) continue;
      chatCandidates.push({ rig, distance: Math.hypot(x - chatBox.centerX, y - chatBox.centerY) });
    }
    if (chatCandidates.length > 1) chatCandidates.sort((a, b) => a.distance - b.distance);
    const wait = Boolean(probe?.wait);
    let found;
    for (const { rig } of chatCandidates) {
      const { site } = rig;
      if (site.liveScene.probe(x - site.x, y - site.y, rig.actor, wait) !== true) continue;
      if (probe?.covered && probe.covered(site, x, y, wait) !== false) continue;
      found = rig;
      break;
    }
    chatCandidates.length = 0;
    return found;
  }

  function poseLoadedRig(rig) {
    if (rig.destroyed || !actorIsReady(rig)) return;
    rig.site.onManagerReady?.();
    if (!rig.inView || !rig.site.art.visible || !latestClock) return;
    const schedule = scheduleForDay(rig, latestClock);
    if (schedule) applyPose(rig, schedule, latestClock.second / (latestClock.rate ?? 1), latestRaining);
  }

  const controller = {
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
            if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) development.forget(retained);
            retained.path = undefined;
            retained.scheduleDay = undefined;
          }
          retained.inView = false;
          if (retained.failed) site.showManagerError?.();
          rigs.set(id, retained);
        } else {
          const phase = hashSite(id) % 997 / 997;
          const shiftDoor = id === 'warehouse' || id === 'livestock';
          rigs.set(id, { id, route, site, gender, phase, shiftDoor, requested: false, attempt: 0 });
        }
      }
      for (const rig of previous.values()) {
        if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) development.forget(rig);
        destroyRig(rig);
      }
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
      let herd = scheduleForDay(livestock, clock)?.herd;
      if (!herd) {
        const shift = shiftForDay('livestock', clock.dayKey);
        herd = fallbackHerd({ start: shift.start / dayRate, end: shift.end / dayRate }, dayRate);
      }
      return herdAt(second, herd.release, herd.returnStart);
    },
    getMinePhase(clock, fallbackPhase) {
      if (!mine) {
        const shift = shiftForDay('mine', clock.dayKey);
        return clock.second >= shift.start && clock.second < shift.end ? fallbackPhase : mineHoldPhase;
      }
      const second = clock.second / (clock.rate ?? 1);
      const windows = scheduleForDay(mine, clock)?.cartWindows;
      const window = windows && intervalAt(windows, second, 'start', 'end');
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
        if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) development.reportUnavailable(rig);
        const inRange = visibleIds.has(rig.id);
        rig.inView = inRange && art.visible;
        if (!inRange) {
          if (hideRig(rig)) {
            liveScene.invalidate();
            changed = true;
          }
          continue;
        }
        if (!liveScene || (!liveScene.ready && !rig.shiftDoor)) continue;
        const schedule = scheduleForDay(rig, clock);
        if (schedule && liveScene.ready) requestArt(rig);
        if (!rig.inView || !liveScene.ready) {
          if (rig.shiftDoor && applyShiftDoor(rig, schedule, clock, second)) changed = true;
          if (hideRig(rig)) {
            liveScene.invalidate();
            changed = true;
          }
          continue;
        }
        if (!schedule) {
          const doorChanged = rig.shiftDoor ? applyShiftDoor(rig, schedule, clock, second)
            : liveScene.hasDoor && liveScene.setDoor(0);
          if (doorChanged) changed = true;
          continue;
        }
        if (applyPose(rig, schedule, second, raining)) changed = true;
      }
      return changed;
    },
    // While a dialog pauses the map during the opening, visible managers still load so the
    // opening can finish; posing waits for the next active update.
    requestOpeningArt(visibleIds, clock = latestClock) {
      if (destroyed) return;
      latestClock = clock;
      for (const rig of rigs.values()) {
        const { art, liveScene } = rig.site;
        if (!visibleIds.has(rig.id) || !liveScene) continue;
        if (rig.shiftDoor && clock) {
          applyShiftDoor(rig, scheduleForDay(rig, clock), clock, clock.second / (clock.rate ?? 1));
        }
        if (!art.visible || !liveScene.ready) continue;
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
    // Whether a shown manager's visible pixels cover this terrain point (hover and hit testing).
    // `probe` is { wait, covered } as findManagerAt describes.
    hasManagerAt(x, y, probe) {
      return Boolean(findManagerAt(x, y, probe));
    },
    // The manager tapped at this terrain point: { id, role, gender, activity, raining }, or undefined.
    // `activity` is the work kind (sweep/water/feed/fish) or 'wave' while performing it.
    managerAt(x, y, probe) {
      const rig = findManagerAt(x, y, probe);
      if (!rig) return undefined;
      const second = latestClock ? latestClock.second / (latestClock.rate ?? 1) : undefined;
      const schedule = rig.schedule;
      let activity;
      if (schedule && second !== undefined) {
        activity = rig.camp ? (merchantWavingAt(rig, schedule, second) ? 'wave' : undefined)
          : chatWorkKind(rig, schedule, second);
      }
      return { id: rig.id, role: roleFor(rig.id), gender: rig.gender, activity, raining: latestRaining };
    },
    // Calls visit(id, role, gender, x, headY) for every shown manager standing outside its building
    // (doorstep and yard included) and not in a work segment; the merchant counts while strolling or
    // waving. x is the feet's center and headY the top of the head, in terrain coordinates.
    // include(role), when given, skips other managers before any placement work. outdoorSeconds
    // (schedule seconds, default 0) skips managers who stepped outdoors less than that long ago by
    // the schedule: the outing's first crossing of the doorway, or the merchant leaving the tent
    // to stroll. Returning to idle after work later in the same outing is not delayed.
    forEachIdleOutdoors(visit, include, outdoorSeconds = 0) {
      if (destroyed || !latestClock) return;
      const second = latestClock.second / (latestClock.rate ?? 1);
      for (const rig of rigs.values()) {
        const { schedule, site } = rig;
        if (rig.indoors || !schedule || (include && !include(roleFor(rig.id))) || !chatTarget(rig, chatBox)) continue;
        if (rig.camp) {
          if (!merchantStrollingAt(rig, schedule, second) || second < schedule.morningEnd + outdoorSeconds) continue;
        } else {
          if (chatWorkKind(rig, schedule, second)) continue;
          if (outdoorSeconds > 0) {
            const outing = schedule.outings && intervalAt(schedule.outings, second, 'activeFrom', 'activeUntil');
            if (!outing || second < outing.start + outdoorPart(rig, outing) + outdoorSeconds) continue;
          }
        }
        visit(rig.id, roleFor(rig.id), rig.gender, chatBox.centerX, site.y + (chatHead.y - artCenterY) * site.unit);
      }
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) development.clear();
      for (const rig of rigs.values()) destroyRig(rig);
      rigs.clear();
      shifts.clear();
      contactShadowArt?.geometry.destroy(true);
      contactShadowArt?.material.destroy();
    },
  };
  if (typeof __DEV_TEST_MODE__ !== 'undefined' && __DEV_TEST_MODE__) {
    controller.playDevelopmentManagerAction = (siteId, kind) => development.queue(rigs.get(siteId), kind);
    controller.cancelDevelopmentManagerActions = () => development.clear();
  }
  return controller;
}

// The harbour reuses the original daily clock, outing planner, door timings,
// weather rules and work excursions. Only the paths and the model poses differ.
// Coordinates are local studs measured from the centre of a management house.
export function harborRoutine(id, sessionSeed) {
  const point = (x, z) => ({ x, y: .19, z });
  const bay = id === 'livestock' || id === 'warehouse';
  const pier = ['field', 'livestock', 'fish', 'mine'].includes(id);
  const lane = pier ? 8.1 : 9.6;
  const side = ['fish', 'orders', 'refining', 'tasks', 'operations', 'mine'].includes(id) ? -1 : 1;
  const inside = point(0, 1.95);
  const apron = point(0, lane);
  const path = measurePath([inside, point(0, 6.55), apron, point(side * 6.8, lane)], 1);
  path.indoorDistance = 2.55;
  path.firstYardPoint = apron;
  const speed = (1.06 + (hashSite(id) % 997 / 997) * .12) * 1.82;
  const rig = {
    id, speed, path, route: routes[id], site: { liveScene: { hasDoor: true } },
    workPlans: new Map(), workPoseOffsets: {}, carryPoseOffset: 0,
    workplaces: [],
  };
  if (bay) rig.indoorPath = measurePath([inside, point(0, 3.23), point(1.02, 3.23)]);
  const position = (x, z) => [x, .19, z];
  function job(kind, x, z, yaw, stations) {
    const work = workplaceRoute(path, {
      kind, join: 'firstYardPoint', via: [position(x, lane)], point: position(x, z), yaw, stations,
    });
    if (!work) return;
    if (stations) work.routine = buildWateringRoutine(rig, work.point, stations);
    rig.workPoseOffsets[kind] = 0;
    rig.workplaces.push(work);
  }
  if (id === 'operations') job('sweep', 4.1, 8.65, Math.PI / 2);
  if (id === 'field') job('water', -2.6, 7.43, Math.PI, [-4.6, -6.6].map(x => ({
    point: position(x, 7.43), yaw: Math.PI,
  })));
  if (id === 'livestock') job('feed', -3.65, 8.28, Math.PI);
  if (id === 'fish') {
    job('feed', -2.1, 8.85, 0);
    job('fish', 3.5, 8.91, 0);
  }
  const entry = measurePath([inside, apron]);
  if (id === 'merchant') {
    rig.path = measurePath([apron, point(-6.3, lane)]);
    rig.camp = { duration: entry.total / speed + doorSettles * 2, apron, roadYaw: 0 };
  }
  const restActions = { tasks: 'write', orders: 'write', warehouse: 'carry', research: 'inspect',
    processing: 'tinker', refining: 'inspect', mine: 'dig' };
  let day, rate, schedule;
  function plan(clock) {
    day = clock.dayKey;
    rate = clock.rate ?? 1;
    const shift = sampleShift(sessionSeed, id, day);
    const random = randomForDay(sessionSeed, id, day);
    schedule = buildSchedule(rig, { start: shift.start / rate, end: shift.end / rate }, random, rate);
    if (rig.workplaces.length) {
      scheduleWorkExcursions(rig, schedule, randomForDay(sessionSeed, id + '/work', day), rate === 1);
    }
    if (bay) schedule.indoorGaps = buildIndoorGaps(rig, schedule, random);
  }
  function standing(p, action = '', progress = 0) {
    return { ...p, yaw: p.yaw ?? 0, action, progress, walk: 0, stride: 0 };
  }
  function stepPose(step, age, route, carrying = false) {
    const dt = age - step.start;
    const duration = step.end - step.start;
    const progress = clamp(dt / duration, 0, 1);
    if (step.routine) {
      const sub = intervalAt(step.routine.steps, dt, 'start', 'end');
      if (sub) return stepPose(sub, dt, route, true);
    }
    if (step.point) {
      const hold = standing(step.point, step.kind || 'carry', step.kind
        ? ((step.sourceStart ?? 0) + dt) / estateManagerActionDuration[step.kind] : progress);
      if (step.toYaw !== undefined) hold.yaw = turnTowards(hold.yaw, step.toYaw, progress);
      return hold;
    }
    const track = step.path ?? route;
    const distance = step.from + (step.to - step.from) * progress;
    const p = walkPoint(track, distance, step.returning, true);
    const turn = Math.min(roamingTurnSeconds, duration / 2);
    if (step.fromYaw !== undefined && dt < turn) p.yaw = turnTowards(step.fromYaw, p.yaw, dt / turn);
    if (step.toYaw !== undefined && duration - dt < turn) p.yaw = turnTowards(p.yaw, step.toYaw, 1 - (duration - dt) / turn);
    const action = carrying ? 'carry' : '';
    if (step.from === step.to) {
      return standing(p, action || (track === path && distance > path.apertureDistance + 1
        ? (restActions[id] ?? '') : ''), progress);
    }
    return { ...p, action, progress, walk: Math.min(1, dt * 8, (duration - dt) * 8),
      stride: step.returning ? track.total - distance : distance };
  }
  function merchant(second) {
    const { shift, morningEnd, eveningStart, blockDuration, blockCount, motionSeed } = schedule;
    if (second < shift.start || second >= shift.homeAt) return { door: 0 };
    if (second < morningEnd || second >= eveningStart) {
      const returning = second >= eveningStart;
      const part = second - (returning ? eveningStart : shift.start);
      const move = routeWalk(rig, doorSettles, returning ? entry.total : 0, returning ? 0 : entry.total);
      const door = clamp(Math.min(part, rig.camp.duration - part) / doorSeconds, 0, 1);
      const pose = stepPose(move, clamp(part, move.start, move.end), entry);
      return { door, pose };
    }
    const index = Math.min(blockCount - 1, Math.floor((second - morningEnd) / blockDuration));
    if (schedule.motionBlock !== index) {
      schedule.motionBlock = index;
      schedule.motion = buildMerchantBlock(rig, schedule, randomForDay(motionSeed, 'merchant/motion', index));
    }
    const part = second - morningEnd - index * blockDuration;
    const step = intervalAt(schedule.motion.stroll, part, 'start', 'end');
    const wave = intervalAt(schedule.motion.waves, part, 'start', 'end');
    const pose = step ? stepPose(step, part, rig.path) : wave
      ? standing(apron, 'wave', (part - wave.start) / (wave.end - wave.start)) : standing(apron);
    return { door: 0, pose };
  }
  function indoor(second) {
    const gap = intervalAt(schedule.indoorGaps, second, 'start', 'end');
    if (!gap) return;
    if (gap.arrival && second < gap.arrival.end) return stepPose(gap.arrival, second, rig.indoorPath);
    if (gap.departure && second >= gap.departure.start) return stepPose(gap.departure, second, rig.indoorPath);
    const visit = intervalAt(gap.visits, second, 'start', 'end');
    if (visit) {
      const age = (second - visit.start) % visit.period;
      const step = intervalAt(visit.steps, age, 'start', 'end');
      if (step) return stepPose(step, age, rig.indoorPath);
    }
    return standing(gap.parked);
  }
  return function sample(clock, raining) {
    if (day !== clock.dayKey || rate !== (clock.rate ?? 1)) plan(clock);
    const second = clock.second / rate;
    if (rig.camp) return merchant(second);
    const result = { door: bay ? shiftDoorOpenness(second, schedule) : 0, shift: schedule.shift };
    if (schedule.herd) result.herd = herdAt(second, schedule.herd.release, schedule.herd.returnStart);
    if (schedule.cartWindows) {
      const w = intervalAt(schedule.cartWindows, second, 'start', 'end');
      result.cart = w ? ((mineHoldSeconds + second - w.start) % estateMineCycleSeconds) / estateMineCycleSeconds : mineHoldPhase;
    }
    const outing = intervalAt(schedule.outings, second, 'activeFrom', 'activeUntil');
    if (outing) decideRain(outing, second, raining, true);
    const age = outing ? second - outing.start : 0;
    if (!outing || skippedTrip(outing) || (bay && (age < outing.departure || age >= outing.finish))) {
      if (bay && result.door > 0) result.pose = indoor(second);
      return result;
    }
    if (!bay) result.door = doorOpenness(age, outing, rig.route.kind === 'open');
    const carry = outingCarries(outing);
    const trip = carry && intervalAt(outing.works, age, 'start', 'end');
    const work = trip && intervalAt(trip.steps, age, 'start', 'end');
    const step = work || intervalAt(outing.steps, age, 'start', 'end');
    result.pose = step ? stepPose(step, age, path, carry) :
      standing({ ...inside, yaw: age >= outing.finish ? Math.PI : 0 }, carry ? 'carry' : '');
    return result;
  };
}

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
const walkFrames = [1, 6, 5, 4, 3, 2];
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

function buildRoamingOuting(rig, start, clockOut, random, limits = {}) {
  const { route, path, speed, site } = rig;
  const departure = route.kind === 'mine' ? clearanceSeconds : 0;
  const passageTime = path.apertureDistance / speed;
  const threshold = path.indoorDistance ?? 0;
  const {
    yardEnd = path.total, homeBy = departure + 2 * threshold / speed + random(30, 90), alignReturn = false,
  } = limits;
  const mayGoHomeAt = limits.homeBy === undefined ? departure + threshold / speed + random(25, 45) : Infinity;
  const yardStart = Math.max(path.apertureDistance, threshold);
  const yardSpan = yardEnd - yardStart;
  const innerStop = yardStart + Math.min(0.30, yardSpan * 0.18);
  const minimumLeg = Math.min(1.50, (yardEnd - innerStop) * 0.30);
  const turnBy = clockOut - start;
  const steps = [];
  let age = departure;
  let distance = 0;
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
  const frame = Math.min(waveFrames.length - 1, Math.floor(progress * waveFrames.length));
  return placeActor(rig, { ...rig.camp.apron, yaw: rig.camp.roadYaw }, wave ? waveFrames[frame] : 0);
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

  function append(end, toYard) {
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
    gaps.push({ start, end, arrival, departure, visits, parked });
  }

  for (const outing of outings) {
    append(outing.start, true);
    start = outing.start + outing.finish;
    fromYard = true;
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
    }
    if (poses.some((pose) => !pose)) throw new Error(`Missing manager poses in ${path}`);
    for (const [index, pose] of poses.entries()) pose.visible = index === 0;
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

function walkPose(distance) {
  // Play the authored poses in reverse so the lifted foot swings forward.
  return walkFrames[Math.floor(Math.max(0, distance) / 0.86 * walkFrames.length) % walkFrames.length];
}

function displayRouteStep(rig, step, part, path = rig.path) {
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
  const pose = from === to ? 0 : walkPose(returning ? path.total - distance : distance);
  return displayPathActor(rig, distance, point, pose, path);
}

function displayPathActor(rig, distance, point, pose, path = rig.path) {
  rig.indoors = distance < (path.indoorDistance ?? 0);
  return placeActor(rig, point, pose);
}

function displayIndoor(rig, schedule, second) {
  const gap = intervalAt(schedule.indoorGaps, second, 'start', 'end');
  if (!gap) return setActorVisible(rig, false);
  if (gap.arrival && second < gap.arrival.end) return displayRouteStep(rig, gap.arrival, second, rig.indoorPath);
  if (gap.departure && second >= gap.departure.start) return displayRouteStep(rig, gap.departure, second, rig.indoorPath);
  const visit = intervalAt(gap.visits, second, 'start', 'end');
  if (visit) {
    const age = (second - visit.start) % visit.period;
    const step = intervalAt(visit.steps, age, 'start', 'end');
    if (step) return displayRouteStep(rig, step, age, rig.indoorPath);
  }
  rig.indoors = true;
  return placeActor(rig, gap.parked, 0);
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

function updateRig(rig, schedule, part) {
  const { departure, finish, steps } = schedule;
  const step = intervalAt(steps, part, 'start', 'end');
  if (step) return displayRouteStep(rig, step, part);
  if (rig.site.liveScene.hasDoor) {
    if (part >= doorStandbyStarts && part < departure) {
      return displayPathActor(rig, 0, walkPoint(rig.path, 0, false), 0);
    }
    if (part >= finish && part < finish + doorSettles) {
      return displayPathActor(rig, 0, walkPoint(rig.path, 0, true), 0);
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

function updateDoorAndActor(rig, schedule, second) {
  const { liveScene } = rig.site;
  const ready = actorIsReady(rig);
  rig.indoors = false;
  if (rig.camp) return ready && updateMerchant(rig, schedule, second);

  const outing = intervalAt(schedule.outings, second, 'activeFrom', 'activeUntil');
  const part = outing ? second - outing.start : 0;
  if (rig.shiftDoor) {
    const doorChanged = liveScene.setDoor(shiftDoorOpenness(second, schedule));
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
    rig.raincoat.setPose(rig.poseIndex);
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
    }
    return rig.schedule;
  }

  function applyPose(rig, schedule, second, raining) {
    const moved = updateDoorAndActor(rig, schedule, second);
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

  function poseLoadedRig(rig) {
    if (rig.destroyed || !actorIsReady(rig)) return;
    rig.site.onManagerReady?.();
    if (!rig.inView || !rig.site.art.visible || !latestClock) return;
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
          const shiftDoor = id === 'warehouse' || id === 'livestock';
          rigs.set(id, { id, route, site, gender, phase, shiftDoor, requested: false, attempt: 0 });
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

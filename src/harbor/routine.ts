// Daily routines of the harbour's staff: shifts, outings, door timings, weather rules,
// work excursions, the mine cart cycle and the workshop smoke level.
import routes from '../content/estate-manager-routes.json' with { type: 'json' };
import { estateManagerActionDuration, estateManagerWaterStops } from '../../assets/source/art/estate-managers/actions.mjs';
import { inspectionKind, maxInspectionSeconds, planInspection, type Parcel } from './inspection-trip.ts';
import type { PassageBook } from './passage-book.ts';

const inboundSeconds = 2;
const insideSeconds = 1;
const outboundSeconds = 2;
const unloadSeconds = 0.3;
const estateMineCycleSeconds = inboundSeconds + insideSeconds + outboundSeconds + unloadSeconds;

const smokeLeadSeconds = 2;
const smokeHoldSeconds = 2;
const smokeFadeSeconds = 1.35;

export function workshopSmokeLevel(clock: any, shift: any) {
  if (!shift) return 0;
  const rate = clock.rate ?? 1;
  const fadeInAt = shift.start - smokeLeadSeconds * rate;
  const fadeOutAt = Math.max(shift.end, shift.homeAt) + smokeHoldSeconds * rate;
  const fade = smokeFadeSeconds * rate;
  const previousFade = (shift.overnightHomeAt ?? -Infinity) + smokeHoldSeconds * rate + fade;
  const level = clamp(Math.max((previousFade - clock.second) / fade,
    Math.min((clock.second - fadeInAt) / fade, (fadeOutAt + fade - clock.second) / fade)), 0, 1);
  return level * level * (3 - 2 * level);
}

const doorSeconds = 0.52;
const clearanceSeconds = 0.15;
const doorStartsOpening = -clearanceSeconds - doorSeconds;
const doorStandbyStarts = doorStartsOpening - 0.1;
const doorSettles = clearanceSeconds + doorSeconds;

const roamingTurnSeconds = 0.45;
const workEdgeRest = 0.22;
const workplaceJoinTolerance = 0.01;
const sameWorkPointDistance = 0.000001;
const minimumLegLength = 0.000001;
// Prepare the usual work option independently; an available inspection takes priority.
const workChance = 0.5;
const inspectionChance = 2 / 3;
const minimumDestinationPause = 1;
const maximumDestinationPause = 2;
const herdTravelSeconds = 4.2;
const herdExitClearance = 0.55;
const herdEntryClearance = 0.65;
// At 2.5s the cart is already parked inside the tunnel with no visible mesh.
const mineHoldSeconds = 2.5;
const mineHoldPhase = mineHoldSeconds / estateMineCycleSeconds;
const minute = 60;
// A two-stop loop spans at most 2 * (336 + 414) studs before detours.
// Budget ~13 min at the slowest pace plus 7 min for aisles and traffic,
// then allow for the full stay at both stops.
// This only bounds catch-up work. A running inspection has no time limit.
const inspectionLookback = 20 * minute + 2 * maxInspectionSeconds;
const hour = 60 * minute;
const civilDaySeconds = 24 * hour;

const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));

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

function measurePath(world, apertureEnd?): any {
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

function routeWalk(rig, start, from, to, fromYaw?, toYaw?) {
  return { start, end: start + Math.abs(to - from) / rig.speed, from, to, fromYaw, toYaw, returning: to < from };
}

function workplaceRoute(path, { kind, join, via, point: [x, y, z], yaw, stations }): any {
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
  const moves: any[] = [{ path, from: fromDistance, to: first.distance }, { path: first.branch, from: 0, to: first.branch.total }];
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

function buildRoamingOuting(rig, start, clockOut, random, limits: any = {}) {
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
    availableFrom = Math.max(shift.start, start + departure + passageTime + clearanceSeconds);
    runUntil(start + approach - clearanceSeconds);
    availableFrom = Math.max(shift.start, start + finish + clearanceSeconds);
  }
  runUntil(shift.end);
  return windows;
}

const merchantSpotSpacing = 1.6;
const merchantSpotAttempts = 8;

// Waving spot k of the day. Spot k is where block k starts and block k-1 ends.
// Each spot has its own seed and depends only on the spot before it, so the
// chain is extended on demand and a jump ahead replays the same positions.
function merchantSpots(rig, seed) {
  const { left, right, back, front } = rig.camp.area;
  const spots = [];
  return function spotAt(k) {
    while (spots.length <= k) {
      const previous = spots.at(-1);
      const random = randomForDay(seed, 'merchant/spot', spots.length);
      let best;
      let bestDistance = -1;
      for (let attempt = 0; attempt < merchantSpotAttempts; attempt += 1) {
        const candidate = { x: random(left, right), y: .19, z: random(back, front) };
        const distance = previous ? Math.hypot(candidate.x - previous.x, candidate.z - previous.z) : Infinity;
        if (distance > bestDistance) {
          best = candidate;
          bestDistance = distance;
        }
        if (distance >= merchantSpotSpacing) break;
      }
      // Rarely every draw lands too close. The far corner of the lawn is always
      // at least half its diagonal (3.3 studs) away.
      if (bestDistance < merchantSpotSpacing) {
        best = { x: previous.x < (left + right) / 2 ? right : left, y: .19,
          z: previous.z < (back + front) / 2 ? front : back };
      }
      spots.push(best);
    }
    return spots[k];
  };
}

// Doorway to a waving spot: out of the door, along the front of the sign, then
// straight into the lawn. The return uses the same path in reverse.
function merchantWalk(rig, spot) {
  const path = measurePath([...rig.camp.approach, spot], 1);
  return { path, duration: path.total / rig.speed + doorSettles * 2,
    doorCloses: doorSettles + path.apertureDistance / rig.speed + clearanceSeconds };
}

function buildMerchantSchedule(rig, shift, random, dayRate) {
  const preview = dayRate > 1;
  const motionSeed = Math.floor(random(0, 0x100000000));
  const spotAt = merchantSpots(rig, motionSeed);
  const opening = merchantWalk(rig, spotAt(0));
  const morningEnd = shift.start + opening.duration;
  const blockCount = preview ? 1 : Math.max(1, Math.round((shift.end - morningEnd) / random(52, 63)));
  const closing = merchantWalk(rig, spotAt(blockCount));
  // A compressed day is about a minute long. Start packing up early enough
  // that the walk home and the door close finish before midnight.
  const eveningStart = preview ? Math.max(morningEnd,
    Math.min(shift.end, civilDaySeconds / dayRate - closing.duration - clearanceSeconds)) : shift.end;
  const blockDuration = (eveningStart - morningEnd) / blockCount;
  return { shift: { ...shift, homeAt: eveningStart + closing.duration },
    morningEnd, eveningStart, blockCount, blockDuration, motionSeed, preview, spotAt, opening, closing };
}

function buildMerchantBlock(rig, schedule, random, index) {
  const { blockDuration, preview, spotAt } = schedule;
  const { roadYaw } = rig.camp;
  const from = spotAt(index);
  const to = spotAt(index + 1);
  // Midway through the block, walk straight to the next spot and wave there.
  const path = measurePath([from, to]);
  const freeTime = Math.max(0, blockDuration - path.total / rig.speed);
  const leave = preview ? freeTime * random(0.60, 0.80) : clamp(freeTime / 2 + random(-2, 2), 0, freeTime);
  const stroll = [{ ...routeWalk(rig, leave, 0, path.total, roadYaw, roadYaw), path }];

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

  waveBetween(0, stroll[0].start);
  waveBetween(stroll[0].end, blockDuration);
  return { stroll, waves, from, to };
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

  function append(end, toYard, nextOuting?) {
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

function herdAt(second, release, returnStart) {
  const direction = second < returnStart ? 1 : -1;
  const age = second - (direction === 1 ? release : returnStart);
  const fraction = clamp(age / herdTravelSeconds, 0, 1);
  return { progress: direction === 1 ? fraction : 1 - fraction, walking: age >= 0 && age < herdTravelSeconds, direction };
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

// The harbour reuses the original daily clock, outing planner, door timings,
// weather rules and work excursions. Only the paths and the model poses differ.
// Coordinates are local studs measured from the centre of a management house.
export function harborRoutine(id: string, sessionSeed: number, book?: PassageBook) {
  const point = (x, z) => ({ x, y: .19, z });
  const bay = id === 'livestock' || id === 'warehouse';
  const pier = ['field', 'livestock', 'fish', 'mine'].includes(id);
  const lane = pier ? 8.1 : 9.6;
  const side = ['fish', 'orders', 'refining', 'tasks', 'operations', 'mine', 'house'].includes(id) ? -1 : 1;
  const inside = point(0, 1.95);
  const apron = point(0, lane);
  // At these six storefronts the stroll heads toward a crossing eight
  // studs away. Keep 2.75 studs clear even with an inspector on the stripe.
  const nearCrossing = ['research', 'operations', 'warehouse', 'processing', 'tasks', 'refining'].includes(id);
  const path = measurePath([inside, point(0, 6.55), apron, point(side * (nearCrossing ? 5.25 : 6.8), lane)], 1);
  path.indoorDistance = 2.55;
  path.firstYardPoint = apron;
  const speed = (1.06 + (hashSite(id) % 997 / 997) * .12) * 1.82;
  const rig: any = {
    id, speed, path, route: routes[id], site: { liveScene: { hasDoor: true } },
    workPlans: new Map(), workPoseOffsets: {}, carryPoseOffset: 0,
    workplaces: [],
  };
  if (bay) rig.indoorPath = measurePath([inside, point(0, 3.23), point(1.02, 3.23)]);
  const position = (x, z): any => [x, .19, z];
  function job(kind, x, z, yaw, stations?) {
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
  if (id === 'merchant') {
    // The merchant waves from random spots on the open lawn east of the sign:
    // east of its feet and the flower bed, south of the verge fence end and the
    // bush, short of the road at z 8 and the district road at x 18. The walk out
    // passes in front of the sign, then enters the lawn at its south-west corner.
    rig.camp = { roadYaw: 0, area: { left: 10.5, right: 17, back: 6.3, front: 7.5 },
      approach: [inside, point(0, 6.55), point(0, 7.5), point(10.5, 7.5)] };
  }
  const restActions = { tasks: 'write', orders: 'write', warehouse: 'carry', research: 'inspect',
    processing: 'tinker', refining: 'inspect', mine: 'dig' };
  const canInspect = inspectionKind(id) !== undefined;
  const outsideAfter = (5.5 - inside.z) / speed;
  const homeClearance = Math.max(doorSettles, bay ? 2 * rig.indoorPath.total / speed : 0);
  let day, rate, schedule;
  // Only the current outing owns a route. The day keeps lightweight timing windows.
  let inspection: ReturnType<typeof reserveInspection> | undefined;
  let lastHome = -Infinity;
  let nextInspection = 0;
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
    // The compressed day has only one outing. Its first leg still releases the sheep.
    if (schedule.herd && rate === 1) schedule.escort = schedule.outings[0];
    nextInspection = 0;
  }
  function reserveInspection(start: number, base, at: number, trip: NonNullable<ReturnType<typeof planInspection>>) {
    const { outings, shift, herd } = schedule;
    const { departure, passageTime } = base;
    const finish = departure + trip.duration;
    const window = { start, departure, passageTime, finish, approach: finish - passageTime,
      activeFrom: start + doorStandbyStarts, activeUntil: start + finish + doorSettles, inspection: true };
    // Leave enough time to walk to the parked position and back before the next exit.
    const ready = start + finish + homeClearance;
    const first = base.inspection ? 0 : outings.indexOf(base);
    let next = first + (base.inspection ? 0 : 1);
    while (next < outings.length && outings[next].activeFrom < ready) next++;
    outings.splice(first, next - first, window);
    nextInspection = first + 1;
    shift.homeAt = Math.max(shift.end, outings.at(-1).activeUntil);
    if (schedule.cartWindows) schedule.cartWindows = buildCartWindows(outings, shift);
    if (herd) {
      // A delayed exit or a longer trip can move either passage into the
      // original flock crossing. Keep both indoor approaches clear.
      const indoor = rig.indoorPath.legs[0].length / speed;
      const exit = start + departure - indoor;
      const outside = start + departure + passageTime + herdExitClearance;
      const approach = start + window.approach - herdExitClearance;
      const clear = start + finish + indoor + herdEntryClearance;
      function crossing(at: number) {
        if (at < outside && at + herdTravelSeconds + herdEntryClearance > exit) at = outside;
        return at < clear && at + herdTravelSeconds + herdEntryClearance > approach ? clear : at;
      }
      herd.release = crossing(herd.release);
      herd.returnStart = crossing(Math.max(herd.returnStart, herd.release + herdTravelSeconds));
      schedule.indoorGaps = buildIndoorGaps(rig, schedule, randomForDay(sessionSeed, id + '/indoor', day));
    }
    return { window, at, trip };
  }
  function availableInspection(outing, lines: readonly Parcel[], offset: number) {
    // Replay the same decision, destinations and actions. Delaying a trip
    // changes the traffic windows on both legs, so rebuild it in full.
    const seed = id + '/inspection/' + outing.start;
    let start = outing.start;
    for (let attempt = 0; attempt < 8 && start < schedule.shift.end; attempt++) {
      const random = randomForDay(sessionSeed, seed, day);
      if (random(0, 1) >= inspectionChance) return;
      const at = offset + start + outing.departure;
      const trip = planInspection(id, lines, at, speed, random);
      if (!trip) return;
      const delay = book?.walkDelay(trip.points, id, trip.lineVisits) ?? 0;
      if (!delay) return { outing, start, at, trip };
      start += delay;
    }
    // No safe departure this shift. Leave the ordinary outing intact.
  }
  function advanceInspections(second: number, elapsed: number, lines: readonly Parcel[]) {
    const { outings } = schedule;
    if (nextInspection >= outings.length || outings[nextInspection].activeFrom > second) return;
    // On first sight or after a gap, the original short outing may already be over.
    // Resolve departures in order, including the ones a longer trip would cancel.
    let ready = second - inspectionLookback;
    let latest;
    while (outings[nextInspection]?.activeFrom <= second) {
      const outing = outings[nextInspection++];
      if (!lines.length || outing.activeFrom < ready || outing === schedule.escort) continue;
      const candidate = availableInspection(outing, lines, elapsed - second);
      if (!candidate) continue;
      latest = candidate;
      ready = candidate.start + outing.departure + candidate.trip.duration + homeClearance;
    }
    if (!latest) return;
    // Only the final trip can still affect today's doors, flock and indoor walks.
    const { outing, start, at, trip } = latest;
    lastHome = at + trip.duration + doorSettles;
    const booked = reserveInspection(start, outing, at, trip);
    if (elapsed < lastHome) {
      inspection = booked;
      book?.set(id, trip.points, [], trip.lineVisits);
    }
    while (outings[nextInspection]?.activeFrom <= second) nextInspection++;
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
      if (carrying) return standing(p, action, progress);
      // A pause on a stroll plays the role's rest pose. `rest` marks it as part of the stroll,
      // not a work segment, so the map's wish bubble stays over the manager.
      const rest = track === path && distance > path.apertureDistance + 1 ? (restActions[id] ?? '') : '';
      return { ...standing(p, rest, progress), rest: !!rest };
    }
    return { ...p, action, progress, walk: Math.min(1, dt * 8, (duration - dt) * 8),
      stride: step.returning ? track.total - distance : distance };
  }
  function merchant(second) {
    const { shift, morningEnd, eveningStart, blockDuration, blockCount, motionSeed } = schedule;
    if (second < shift.start || second >= shift.homeAt) return { door: 0 };
    const { roadYaw } = rig.camp;
    if (second < morningEnd || second >= eveningStart) {
      // Open from the doorway to today's first spot; pack up from the spot the last block ended on.
      const returning = second >= eveningStart;
      const { path: route, duration, doorCloses } = returning ? schedule.closing : schedule.opening;
      const part = second - (returning ? eveningStart : shift.start);
      const move = returning ? routeWalk(rig, doorSettles, route.total, 0, roadYaw)
        : routeWalk(rig, doorSettles, 0, route.total, undefined, roadYaw);
      // Closing is the time reverse of opening: the door opens before the merchant
      // reaches the doorway and closes behind them once they are inside.
      const t = returning ? duration - part : part;
      const door = Math.min(clamp(t / doorSeconds, 0, 1), clamp(1 - (t - doorCloses) / doorSeconds, 0, 1));
      const pose = stepPose(move, clamp(part, move.start, move.end), route);
      return { door, pose };
    }
    const index = Math.min(blockCount - 1, Math.floor((second - morningEnd) / blockDuration));
    if (schedule.motionBlock !== index) {
      schedule.motionBlock = index;
      schedule.motion = buildMerchantBlock(rig, schedule, randomForDay(motionSeed, 'merchant/motion', index), index);
    }
    const { stroll: [walk], waves, from, to } = schedule.motion;
    const part = second - morningEnd - index * blockDuration;
    const wave = intervalAt(waves, part, 'start', 'end');
    // Each stand on a spot is one waving spell. Between gestures the progress
    // stays at 0, the idle pose, so the wish bubble stays hidden until the next
    // walk and a tap still reads as waving.
    const pose = part >= walk.start && part < walk.end ? stepPose(walk, part, walk.path)
      : standing(part < walk.start ? from : to, 'wave', wave ? (part - wave.start) / (wave.end - wave.start) : 0);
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
  return function sample(clock, raining, elapsed?: number, lines?: readonly Parcel[], houseVisible = true) {
    if (!houseVisible && !canInspect) return;
    const rateChanged = rate !== (clock.rate ?? 1);
    const newDay = day !== clock.dayKey || rateChanged;
    if (newDay) plan(clock);
    const second = clock.second / rate;
    if (rig.camp) return merchant(second);
    if (rateChanged) {
      if (inspection) book?.remove(id);
      inspection = undefined;
      lastHome = -Infinity;
    }
    const tracking = canInspect && elapsed !== undefined && lines;
    if (tracking) {
      const homeAt = second + lastHome - elapsed;
      if (newDay && lastHome > -Infinity) schedule.shift.overnightHomeAt = homeAt;
      // Carry the same route across midnight or a civil-clock jump. Traffic time owns the walk.
      if (inspection && homeAt > 0 && (newDay || Math.abs(homeAt - inspection.window.activeUntil) > clearanceSeconds)) {
        const { window, at, trip } = inspection;
        const previous = schedule.outings.indexOf(window);
        if (previous >= 0) schedule.outings.splice(previous, 1);
        inspection = reserveInspection(second + at - elapsed - window.departure, window, at, trip);
      }
      if (inspection && elapsed >= lastHome) {
        book?.remove(id);
        inspection = undefined;
      }
      if (!inspection) advanceInspections(second, elapsed, lines);
    }
    if (!houseVisible && !inspection) return;
    const result: any = { door: bay ? shiftDoorOpenness(second, schedule) : 0, shift: schedule.shift };
    if (schedule.herd) result.herd = herdAt(second, schedule.herd.release, schedule.herd.returnStart);
    if (schedule.cartWindows) {
      const w = intervalAt(schedule.cartWindows, second, 'start', 'end');
      result.cart = w ? ((mineHoldSeconds + second - w.start) % estateMineCycleSeconds) / estateMineCycleSeconds : mineHoldPhase;
    }
    if (inspection && elapsed !== undefined && lines && second >= inspection.window.activeFrom) {
      const { trip, at, window } = inspection;
      const { start, departure, finish } = window;
      const age = elapsed - at + departure;
      if (!bay) result.door = doorOpenness(age, window, rig.route.kind === 'open');
      else if (start < 0) result.door = Math.max(result.door, doorOpenness(age, window, true));
      result.inspectionOutside = Math.min(age - departure, finish - age) >= outsideAfter;
      result.pose = bay && (age < departure || age >= finish) ? indoor(start + age) : trip.sample(elapsed, lines);
      return result;
    }
    let outing = intervalAt(schedule.outings, second, 'activeFrom', 'activeUntil');
    if (outing?.inspection) outing = undefined;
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

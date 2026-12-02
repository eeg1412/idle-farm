import { drawManager } from './model.mjs';

const add = (a, b) => a.map((value, i) => value + b[i]);
const sub = (a, b) => a.map((value, i) => value - b[i]);
const scale = (v, factor) => v.map(value => value * factor);
const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d];
const unit = v => scale(v, 1 / Math.hypot(...v));
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (a, b, t) => a.map((value, i) => lerp(value, b[i], t));
const clamp = t => Math.min(1, Math.max(0, t));
const smooth = t => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
const yAxis = [0, 1, 0];
const pivot = [0, 1.63, 0];
const wood = 0x956139;
const leather = 0x664a3b;
const iron = 0x526b72;
const brass = 0xd2a36b;
const linen = 0xf3e2c6;

const range = (start, finish, interval) => Array.from({ length: Math.floor((finish - start) / interval) + 1 },
  (_, i) => start + i * interval);
const timeline = (...times) => Object.freeze([...new Set(times.flat().map(t => Math.round(t * 1000) / 1000))]
  .sort((a, b) => a - b));

export const estateManagerWaterStops = Object.freeze([0, 6.2, 11.7, 18]);
export const estateManagerCarryFrameCount = 7;
// Walking with the work tool: frame 0 stands holding it, frames 1-6 match walk poses 1-6.
export const estateManagerCarryKind = Object.freeze({
  estate: 'carry-broom', field: 'carry', livestock: 'carry-pail', fish: 'carry-fish',
});
const carryTimeline = timeline(range(0, estateManagerCarryFrameCount - 1, 1));
// The rod is planted beside the right foot while the pond keeper feeds, and the
// pail is set down beside the left foot while fishing.
const pondRodTimes = { plant: 0.05, release: 0.95, grab: 11.65, lifted: 12.6 };
const pondPailTimes = { bow: 0.05, release: 0.75, upright: 1.40, reach: 52.20, grab: 52.85, lifted: 53.50 };
export const estateManagerActionFrames = Object.freeze({
  sweep: timeline(range(0, 12.8, 0.18), 0.64, 12.15, 12.8),
  water: timeline(range(0, 18, 0.18), estateManagerWaterStops, 0.64, 17.1),
  feed: timeline(range(0, 12.8, 0.20), 0.64, 3.86, 4.02, 4.08, 4.11, 4.16, 4.32, 4.47,
    7.27, 7.43, 7.47, 7.49, 7.58, 7.73, 7.88, 12.16, 12.8, pondRodTimes.release, pondRodTimes.grab),
  fish: timeline(range(0, 10, 0.20), 0.64, 6.02, 6.18, 6.31, 6.46, 6.62, 6.78, 7.02, 7.30,
    11.1, 13.2, 15.7, 16.9, 17.4, 19.4, 22, 24.8, 26.4, 27.2, 30.2, 32, 33.4, 34.2, 35.4,
    range(36, 53.8, 0.19), 53.16, 53.8, pondPailTimes.release, pondPailTimes.upright, pondPailTimes.grab,
    pondPailTimes.lifted),
  carry: carryTimeline,
  'carry-broom': carryTimeline,
  'carry-pail': carryTimeline,
  'carry-fish': carryTimeline,
});

export const estateManagerActionDuration = Object.freeze({ sweep: 13, water: 18, feed: 13, fish: 54 });
export const estateManagerActionsByRole = Object.freeze({
  estate: Object.freeze(['sweep', 'carry-broom']),
  field: Object.freeze(['water', 'carry']),
  livestock: Object.freeze(['feed', 'carry-pail']),
  fish: Object.freeze(['feed', 'fish', 'carry-fish']),
});

export const estateManagerActionName = (kind, frame) => 'Action ' + kind + ' ' + frame;

function sample(rows, seconds) {
  const next = rows.findIndex(([time]) => time > seconds);
  if (next === -1) return rows.at(-1).slice(1);
  if (next === 0) return rows[0].slice(1);
  const [start, ...a] = rows[next - 1];
  const [end, ...b] = rows[next];
  return mix(a, b, smooth((seconds - start) / (end - start)));
}

function pitch(angle) {
  return [Math.sin(angle / 2), 0, 0, Math.cos(angle / 2)];
}

function yaw(angle) {
  return [0, Math.sin(angle / 2), 0, Math.cos(angle / 2)];
}

function roll(angle) {
  return [0, 0, Math.sin(angle / 2), Math.cos(angle / 2)];
}

function rotate(v, quaternion) {
  const axis = quaternion.slice(0, 3);
  const uv = cross(axis, v);
  return add(v, scale(add(scale(uv, quaternion[3]), cross(axis, uv)), 2));
}

function align(axis, direction) {
  const unitDirection = unit(direction);
  const w = 1 + dot(axis, unitDirection);
  return w < 1e-6 ? [1, 0, 0, 0] : unit([...cross(axis, unitDirection), w]);
}

function segment(part, from, to, width = 1) {
  const direction = sub(to, from);
  return { part, translation: from, rotation: align(yAxis, direction), scale: [width, Math.hypot(...direction), width] };
}

function point(part, translation, size = 1, rotation) {
  return { part, translation, rotation, ...(size !== 1 && { scale: [size, size, size] }) };
}

// A bend plane fixes the elbow on the outside of the sleeve while the hand grips
// the prop. Shoulders, elbows and wrists keep independent orientations.
function arm(side, shoulder, hand, rest, gesture, root) {
  const upper = [side * (shoulder + 0.12), 2.53, 0.01];
  const wrist = add(hand, scale(unit(sub(upper, hand)), 0.115));
  const reach = sub(wrist, upper);
  const distance = Math.hypot(...reach);
  const direction = unit(reach);
  const bendHint = [side * 0.70, -0.34, -0.61];
  const bend = unit(sub(bendHint, scale(direction, dot(bendHint, direction))));
  const restElbow = [side * (shoulder + 0.29), 2.24, rest[2] * 0.41];
  const bentElbow = add(mix(upper, wrist, 0.44), scale(bend, Math.sqrt(Math.max(0.015, 0.48 ** 2 - (distance * 0.44) ** 2))));
  const elbow = mix(restElbow, bentElbow, smooth(Math.hypot(...sub(hand, rest)) / 0.62));
  const a = root(upper);
  const b = root(elbow);
  const c = root(wrist);
  const d = root(hand);
  return [segment('upper', a, b), segment('sleeve', b, c),
    point(gesture ?? 'grip', d, 1, align(yAxis, sub(d, c)))];
}

// Work blends from the carrying grip into the action and back; the tool never leaves the hand.
function workActivity(second, start, drawSeconds, putAwayFrom, stowAt) {
  return smooth((second - start) / drawSeconds) * smooth((stowAt - second) / (stowAt - putAwayFrom));
}

const conjugate = q => [-q[0], -q[1], -q[2], q[3]];
// Converts an actor-space point on the ground into the tilted body frame used by hands and held tools.
const toBody = (world, tilt) => add(pivot, rotate(sub(world, pivot), conjugate(tilt)));

function walkCycle(frame) {
  const angle = (frame - 1) * Math.PI / 3;
  return { forward: frame === 0 ? 0 : Math.cos(angle), stride: frame === 0 ? 0 : Math.sin(angle) };
}

// Carried grips. Frame 0 of each carry kind and the first and last frame of the matching work use these.
const broomCarryAxis = unit([-0.04, 1, -0.28]);
function broomCarry(rightRest, forward = 0, stride = 0) {
  return {
    part: 'broom',
    grip: [rightRest[0] - 0.03, 2.04 + 0.04 * Math.abs(stride), 0.26 - 0.08 * forward],
    rotation: compose(pitch(-0.05 * forward), align(yAxis, broomCarryAxis)),
  };
}

const pailCarryYaw = yaw(Math.PI / 2);
function pailCarry(leftRest, forward = 0, stride = 0) {
  return {
    part: 'pail',
    grip: [leftRest[0] - 0.14, 1.80 + 0.04 * Math.abs(stride), 0.18 + 0.08 * forward],
    rotation: compose(pitch(0.06 * forward), pailCarryYaw),
  };
}

const rodCarryAngle = -0.68 * Math.PI;
const restCrank = [-0.24, -0.16, 0.21];
function rodCarry(rightRest, forward = 0, stride = 0) {
  return {
    part: 'rod',
    grip: [rightRest[0] - 0.02, 1.80 + 0.04 * Math.abs(stride), 0.22 - 0.08 * forward],
    rotation: compose(roll(0.04 * stride), pitch(rodCarryAngle + 0.05 * forward)),
    crank: restCrank,
  };
}

const carriedTools = {
  'carry-broom': { right: broomCarry },
  'carry-pail': { left: pailCarry },
  'carry-fish': { left: pailCarry, right: rodCarry },
};

function carryTools(kind, frame, leftRest, rightRest) {
  const { forward, stride } = walkCycle(frame);
  const spec = carriedTools[kind];
  const tools = [];
  let right = add(rightRest, [0, 0.027 * Math.abs(stride), -0.35 * forward]);
  let left = add(leftRest, [0, 0.027 * Math.abs(stride), 0.35 * forward]);
  if (spec.right) {
    const tool = spec.right(rightRest, forward, stride);
    right = tool.grip;
    tools.push(tool);
  }
  if (spec.left) {
    const tool = spec.left(leftRest, forward, stride);
    left = tool.grip;
    tools.push(tool);
  }
  return {
    right, left, tools,
    bend: 0.035 * Math.abs(forward),
    headDown: 0.04 * Math.abs(stride),
    bob: 0.045 * Math.abs(stride),
  };
}

const broomStroke = [
  // End of bristles, palm contact, lean, and side weight transfer.
  [1.36, 0.00, 0.90, 0.34, 0.22, 0.73, 0.08, 0.00],
  [2.10, -0.46, 1.17, 0.045, -0.10, 0.68, 0.14, 0.05],
  [2.71, 0.39, 1.31, 0.045, 0.03, 0.72, 0.23, -0.01],
  [3.37, 1.25, 1.19, 0.055, 0.28, 0.66, 0.19, -0.07],
  [3.92, 0.69, 1.04, 0.19, 0.23, 0.64, 0.14, -0.03],
  [4.48, -0.48, 1.07, 0.06, -0.11, 0.63, 0.18, 0.05],
  [5.02, 0.31, 1.19, 0.045, 0.05, 0.74, 0.24, 0.00],
  [5.68, 1.36, 1.11, 0.050, 0.32, 0.72, 0.20, -0.075],
  [6.53, 0.48, 1.16, 0.25, 0.20, 0.70, 0.10, -0.015],
  [7.14, -0.42, 1.43, 0.060, -0.08, 0.84, 0.16, 0.07],
  [7.75, 0.33, 1.53, 0.045, 0.05, 0.87, 0.24, 0.00],
  [8.44, 1.37, 1.38, 0.052, 0.34, 0.82, 0.19, -0.08],
  [9.18, 0.69, 1.13, 0.22, 0.23, 0.70, 0.13, -0.03],
  [9.76, -0.34, 1.08, 0.050, -0.10, 0.69, 0.16, 0.06],
  [10.37, 0.40, 1.14, 0.049, 0.08, 0.72, 0.23, -0.01],
  [11.00, 1.27, 1.13, 0.052, 0.31, 0.69, 0.17, -0.06],
  [11.53, 0.75, 0.94, 0.17, 0.26, 0.56, 0.11, -0.025],
];

function sweep(second, leftRest, rightRest) {
  const activity = workActivity(second, 0.64, 1.08, 11.50, 12.16);
  const carried = broomCarry(rightRest);
  const [brushX, brushZ, brushY, handX, handZ, bend, side] = sample(broomStroke, second);
  const bodyBend = bend * activity;
  // Solve the grip height from the brush path and the actual shaft length.
  const groundBrush = [brushX, brushY + 0.10, brushZ];
  const horizontal = Math.hypot(handX - brushX, handZ - brushZ);
  const gripHeight = groundBrush[1] + Math.sqrt(1.96 ** 2 - horizontal ** 2);
  const lean = compose(roll(side * activity), pitch(bodyBend));
  const inverseTilt = [-lean[0], -lean[1], -lean[2], lean[3]];
  const workGrip = add(pivot, rotate(sub([handX, gripHeight, handZ], pivot), inverseTilt));
  const brush = add(pivot, rotate(sub(groundBrush, pivot), inverseTilt));
  const workingAxis = unit(sub(workGrip, brush));
  const grip = mix(carried.grip, workGrip, activity);
  const axis = unit(mix(broomCarryAxis, workingAxis, activity));
  const upperGrip = add(grip, scale(axis, 0.56));
  return {
    right: grip,
    left: mix(leftRest, upperGrip, activity),
    bend: bodyBend,
    lean,
    headDown: (0.15 + 0.12 * bend) * activity,
    tools: [{ part: 'broom', grip, rotation: align(yAxis, axis) }],
  };
}

const carryCanGrip = [0.94, 1.74, 0.30];
const canPour = [
  // Right palm, can pitch and heading, body lean, left palm support, direction on the plants.
  [0.00, ...carryCanGrip, 0, 0, 0, 0, -0.45],
  [0.48, 0.75, 1.89, 0.54, -0.05, -0.12, 0.11, 0.55, -0.51],
  [1.06, 0.43, 2.03, 0.89, -0.03, -0.27, 0.21, 1.00, -0.61],
  [1.36, 0.37, 2.01, 0.94, 0.14, -0.27, 0.22, 1.00, -0.62],
  [1.85, 0.34, 2.10, 1.02, 0.42, -0.27, 0.26, 1.00, -0.34],
  [2.53, 0.35, 2.11, 1.03, 0.43, -0.26, 0.24, 1.00, -0.33],
  [2.88, 0.43, 2.13, 1.02, 0.43, -0.10, 0.24, 1.00, -0.13],
  [3.42, 0.48, 2.14, 1.01, 0.44, 0.15, 0.24, 1.00, 0.29],
  [3.97, 0.48, 2.10, 0.98, 0.45, 0.22, 0.22, 1.00, 0.40],
  [4.23, 0.54, 2.01, 0.92, 0.17, 0.18, 0.16, 1.00, 0.58],
  [4.55, 0.59, 2.01, 0.81, -0.04, 0.10, 0.14, 0.83, 0.53],
  [4.78, 0.72, 1.93, 0.62, -0.03, 0.06, 0.12, 0.52, 0.48],
  [5.04, 0.84, 1.80, 0.37, 0, 0, 0.04, 0.09, 0.37],
  [5.18, ...carryCanGrip, 0, 0, 0, 0, 0.31],
];

function carry(frame, leftRest) {
  const angle = (frame - 1) * Math.PI / 3;
  const forward = frame === 0 ? 0 : Math.cos(angle);
  const stride = frame === 0 ? 0 : Math.sin(angle);
  const hand = add(carryCanGrip, [0, 0.04 * Math.abs(stride), 0.10 * forward]);
  return {
    right: hand,
    left: add(leftRest, [0, 0.027 * Math.abs(stride), 0.35 * forward]),
    bend: 0.035 * Math.abs(forward),
    headDown: 0.04 * Math.abs(stride),
    bob: 0.045 * Math.abs(stride),
    tools: [{ part: 'can', grip: hand, rotation: compose(roll(stride * 0.055), pitch(-0.075 * forward)) }],
  };
}

// Each pour starts and ends at the carrying grip, so the can stays in hand between stops.
function water(second, leftRest, rightRest) {
  if (second === 6.2 || second === 11.7) return carry(0, leftRest);
  const start = second < 6.2 ? 1.02 : second < 11.7 ? 6.2 : 11.7;
  const t = second - start;
  const [x, y, z, angle, aim, bend, brace, groundX] = sample(canPour, t);
  const grip = [x, y, z];
  const rotation = compose(yaw(aim), pitch(angle));
  const support = add(grip, rotate([-0.41, -0.42, 0.08], rotation));
  const lookingAtSoil = smooth(t / 0.66) * (1 - smooth((t - 4.55) / 0.63));
  return {
    right: grip,
    left: mix(leftRest, support, brace),
    bend,
    headDown: 0.21 * lookingAtSoil,
    headYaw: -0.10 * lookingAtSoil + 0.29 * aim,
    leftGesture: brace > 0.18 ? 'brace' : 'grip',
    groundX,
    flow: smooth((angle - 0.19) / 0.20),
    tools: [{ part: 'can', grip, rotation }],
  };
}

const barnHand = [
  // Reach over the rim, close inside the dry feed, lift, load the hand, and fan it open.
  [0.00, 0.02, 1.76, 0.34, 0.03, -0.015],
  [1.60, -0.18, 2.04, 0.71, 0.13, 0.04],
  [2.18, -0.37, 1.68, 0.90, 0.26, 0.055],
  [2.54, -0.37, 1.65, 0.91, 0.24, 0.06],
  [2.95, -0.08, 1.99, 0.87, 0.16, 0.035],
  [3.43, 0.69, 2.11, 0.44, 0.025, -0.04],
  [3.82, 0.80, 2.22, 0.46, -0.03, -0.06],
  [4.08, 0.64, 2.54, 1.12, 0.09, -0.025],
  [4.45, 0.39, 2.37, 1.51, 0.23, 0.055],
  [4.99, 0.52, 1.98, 0.85, 0.17, 0.04],
  [5.48, -0.07, 2.05, 0.72, 0.15, 0.04],
  [5.84, -0.37, 1.69, 0.91, 0.25, 0.065],
  [6.19, -0.37, 1.65, 0.91, 0.25, 0.06],
  [6.66, -0.10, 2.03, 0.86, 0.13, 0.035],
  [7.23, 0.68, 2.14, 0.44, -0.015, -0.055],
  [7.47, 0.48, 2.51, 1.15, 0.14, 0.00],
  [7.89, 0.25, 2.41, 1.58, 0.23, 0.065],
  [8.45, 0.46, 2.00, 0.98, 0.19, 0.045],
  [9.30, 0.67, 1.79, 0.48, 0.12, 0.01],
  [10.57, 0.86, 1.74, 0.31, 0.09, 0.00],
  [11.57, 0.92, 1.74, 0.16, 0.03, 0.00],
];

const pondHand = [
  // A finger pinch from the mouth of the pail and two compact flicks.
  [0.00, 0.47, 1.77, 0.28, 0.02, 0.00],
  [1.44, 0.06, 1.99, 0.83, 0.13, 0.04],
  [2.12, -0.31, 1.69, 0.93, 0.20, 0.055],
  [2.47, -0.30, 1.68, 0.92, 0.21, 0.055],
  [3.04, 0.04, 2.04, 0.89, 0.15, 0.03],
  [3.60, 0.44, 2.06, 1.07, 0.16, -0.02],
  [3.89, 0.54, 2.12, 1.29, 0.18, -0.025],
  [4.11, 0.66, 2.22, 1.48, 0.22, -0.06],
  [4.42, 0.54, 2.04, 1.41, 0.25, -0.04],
  [5.00, 0.30, 1.94, 1.09, 0.21, 0.01],
  [5.76, -0.14, 1.94, 0.85, 0.20, 0.04],
  [6.14, -0.31, 1.69, 0.93, 0.20, 0.05],
  [6.49, -0.31, 1.68, 0.93, 0.20, 0.05],
  [6.88, -0.03, 2.08, 0.89, 0.17, 0.015],
  [7.22, 0.13, 2.08, 1.13, 0.18, 0.025],
  [7.49, 0.20, 2.19, 1.39, 0.21, 0.04],
  [7.84, 0.16, 2.04, 1.40, 0.24, 0.05],
  [8.58, 0.68, 1.87, 0.65, 0.16, 0.035],
  [9.48, 0.88, 1.74, 0.26, 0.19, 0.04],
  [10.55, 0.92, 1.74, 0.20, 0.11, 0.025],
  [11.57, 0.93, 1.74, 0.16, 0.025, 0.00],
];

const feedReleases = {
  livestock: [4.08, 7.47],
  fish: [4.11, 7.49],
};

// The pond keeper carries the rod too. Before feeding, the right hand slides up the
// shaft and plants the butt beside the right foot; it takes the rod back afterwards.
function pondRod(second, rightRest) {
  const { plant, release, grab, lifted } = pondRodTimes;
  const carried = rodCarry(rightRest);
  const planted = [rightRest[0] + 0.02, 0.40, 0.50];
  const upright = pitch(-Math.PI / 2);
  const slide = 1.30;
  const hold = add(planted, rotate([0, 0, slide], upright));
  const look = smooth((second - plant) / 0.5) * (1 - smooth((second - release) / 0.4))
    + smooth((second - grab + 0.4) / 0.4) * (1 - smooth((second - grab) / 0.6));
  if (second >= release && second < grab) {
    return { hand: hold, look, ground: { part: 'rod', translation: planted, rotation: upright, crank: restCrank } };
  }
  const u = second < release ? smooth((second - plant) / (release - plant)) : 1 - smooth((second - grab) / (lifted - grab));
  const origin = mix(carried.grip, planted, u);
  const rotation = pitch(lerp(rodCarryAngle, -Math.PI / 2, u));
  return { hand: add(origin, rotate([0, 0, slide * u], rotation)), look, tool: { ...carried, grip: origin, rotation } };
}

function feed(second, leftRest, rightRest, profile) {
  const fishPond = profile.id.startsWith('fish-');
  const activity = fishPond ? workActivity(second, 1.0, 0.9, 10.7, 11.6) : workActivity(second, 0.64, 1.08, 11.22, 12.16);
  const [x, y, z, bend, side] = sample(fishPond ? pondHand : barnHand, second);
  const closeAt = fishPond ? [2.35, 6.35] : [2.38, 6.02];
  const releases = fishPond ? feedReleases.fish : feedReleases.livestock;
  const closed = closeAt.some((at, cycle) => second >= at && second < releases[cycle]);
  const releasing = releases.some(at => second >= at && second < at + 0.48);
  const carried = pailCarry(leftRest);
  const grip = mix(carried.grip, [-0.48, 1.99, 0.69], activity);
  const following = releases.some(at => second >= at && second < at + 2);
  const turnToHand = fishPond ? (following ? 0.23 : 0.12) : -0.18;
  const shoulderYaw = fishPond ? 0.16 : -0.08;
  const rod = fishPond ? pondRod(second, rightRest) : null;
  const pail = { part: 'pail', grip, rotation: compose(yaw(Math.PI / 2 * (1 - activity)), pitch((fishPond ? -0.09 : -0.15) * activity)) };
  return {
    left: grip,
    right: mix(rod ? rod.hand : rightRest, [x, y, z], activity),
    bend: bend * activity,
    lean: compose(yaw(shoulderYaw * activity), compose(roll(side * activity), pitch(bend * activity))),
    headDown: (following ? 0.105 : 0.55 * bend) * activity + 0.16 * (rod?.look ?? 0),
    headYaw: turnToHand * activity,
    rightGesture: closed ? (fishPond ? 'pinch' : 'grip') : (releasing && !fishPond ? 'spread' : (activity > 0.5 ? 'palm' : 'grip')),
    tools: rod?.tool ? [pail, rod.tool] : [pail],
    ground: rod?.ground ? [rod.ground] : [],
  };
}

const rodCast = [
  [1.00, 0.70, 1.66, 0.45, -1.43, 0.03, 0.12],
  [2.26, 0.59, 1.83, 0.67, -0.95, 0.09, 0.21],
  [3.30, 0.43, 1.88, 0.77, -0.91, 0.11, 0.23],
  [4.18, 0.48, 2.05, 0.76, -1.21, 0.06, 0.12],
  [5.29, 0.93, 2.18, 0.60, -1.50, 0.00, 0.06],
  [5.95, 1.28, 2.30, 0.78, -1.99, -0.10, 0.035],
  [6.23, 1.02, 2.35, 1.06, -1.38, -0.045, 0.02],
  [6.46, 0.63, 2.33, 1.34, -0.30, 0.13, 0.08],
  [6.75, 0.42, 2.28, 1.24, -0.24, 0.16, 0.12],
  [7.37, 0.37, 2.21, 1.10, -0.26, 0.13, 0.125],
  [9.55, 0.34, 2.22, 1.03, -0.22, 0.075, 0.09],
  [15.20, 0.36, 2.23, 1.04, -0.24, 0.054, 0.08],
  [16.88, 0.37, 2.30, 1.01, -0.35, 0.056, 0.06],
  [18.22, 0.35, 2.22, 1.02, -0.23, 0.072, 0.10],
  [25.10, 0.34, 2.21, 1.03, -0.21, 0.073, 0.085],
  [26.60, 0.34, 2.25, 1.05, -0.29, 0.086, 0.07],
  [27.48, 0.35, 2.21, 1.03, -0.23, 0.075, 0.085],
  [32.75, 0.34, 2.22, 1.03, -0.24, 0.09, 0.11],
  [34.32, 0.36, 2.23, 1.06, -0.25, 0.115, 0.14],
  [35.36, 0.36, 2.18, 1.06, -0.06, 0.12, 0.13],
  [36.64, 0.40, 2.32, 0.99, -0.32, 0.05, 0.08],
  [37.78, 0.39, 2.28, 1.03, -0.24, 0.09, 0.11],
  [39.29, 0.38, 2.32, 0.98, -0.32, 0.06, 0.10],
  [40.41, 0.39, 2.28, 1.01, -0.25, 0.095, 0.10],
  [42.51, 0.42, 2.39, 0.88, -0.43, 0.01, 0.08],
  [43.72, 0.42, 2.26, 0.92, -0.24, 0.05, 0.11],
  [46.44, 0.46, 2.36, 0.83, -0.58, 0.00, 0.10],
  [48.71, 0.62, 2.20, 0.76, -0.94, 0.05, 0.16],
  [50.34, 0.75, 1.98, 0.52, -1.28, 0.06, 0.15],
  [51.66, 0.70, 1.89, 0.44, -1.41, 0.035, 0.08],
];

const reelTurns = [[0, 0], [35.25, 0], [36.82, 1], [38.20, 1.28], [40.12, 3.19], [41.22, 3.5],
  [43.2, 5.32], [44.09, 5.55], [46.34, 7.48], [47.65, 8.1], [48.66, 8.5], [54, 8.5]];
const fishLineTimes = { castAt: 6.23, splashAt: 7.30, reelAt: 35.25, reelEnd: 48.66, stowAt: 52.5 };

// Full bow used to set the pail down beside the left foot before fishing and to lift it afterwards.
const pailBowPitch = 1.05;
const pailBowRoll = 0.35;
const pailBowTilt = compose(roll(pailBowRoll), pitch(pailBowPitch));

function pondPailSpot(leftRest) {
  const shoulder = [leftRest[0] + 0.28, 2.53, 0.01];
  const reach = add(pivot, rotate(sub(shoulder, pivot), pailBowTilt));
  return [reach[0] - 0.04, 0.79, reach[2] + 0.08];
}

function pondPail(second, leftRest, tilt) {
  const { bow: start, release, upright, reach, grab, lifted } = pondPailTimes;
  const spot = pondPailSpot(leftRest);
  const handAtSpot = toBody(spot, tilt);
  if (second >= release && second < grab) {
    const away = smooth((second - release) / (upright - release)) * (1 - smooth((second - reach) / (grab - reach)));
    return { hand: mix(handAtSpot, leftRest, away), ground: { part: 'pail', translation: spot, rotation: pailCarryYaw } };
  }
  const u = second < release ? smooth((second - start) / (release - start)) : 1 - smooth((second - grab) / (lifted - grab));
  const grip = mix(pailCarry(leftRest).grip, handAtSpot, u);
  // The pail hangs plumb from the bail while the body bows.
  return { hand: grip, tool: { part: 'pail', grip, rotation: compose(conjugate(tilt), pailCarryYaw) } };
}

function pailBow(second) {
  const { bow: start, release, upright, reach, grab, lifted } = pondPailTimes;
  return smooth((second - start) / (release - start)) * (1 - smooth((second - release) / (upright - release)))
    + smooth((second - reach) / (grab - reach)) * (1 - smooth((second - grab) / (lifted - grab)));
}

function fish(second, leftRest, rightRest) {
  const activity = workActivity(second, 1.1, 1.0, 50.93, 52.1);
  const bow = pailBow(second);
  const [x, y, z, tip, bend, look] = sample(rodCast, second);
  const carried = rodCarry(rightRest);
  const grip = mix(carried.grip, [x, y, z], activity);
  const rotation = pitch(lerp(rodCarryAngle, tip, activity));
  const [turn] = sample(reelTurns, second);
  const crankAngle = 2 * Math.PI * turn;
  const crank = [-0.24, -0.16 + 0.09 * Math.sin(crankAngle), 0.10 + 0.11 * Math.cos(crankAngle)];
  const holdLine = smooth((second - 1.70) / 0.8) * (1 - smooth((second - 4.12) / 0.87));
  const reelHold = smooth((second - 6.43) / 0.88) * (1 - smooth((second - 49) / 1.6));
  const hold = add(grip, rotate([-0.13, -0.14, 0.73], rotation));
  const lean = compose(yaw(0.16 * activity),
    compose(roll(pailBowRoll * bow), pitch(bend * activity + pailBowPitch * bow)));
  const pail = pondPail(second, leftRest, lean);
  const rod = { part: 'rod', grip, rotation, crank };
  return {
    right: grip,
    left: mix(mix(pail.hand, hold, holdLine), add(grip, rotate(crank, rotation)), reelHold * activity),
    bend: bend * activity + pailBowPitch * bow,
    lean,
    headDown: look * activity + 0.25 * bow,
    headYaw: (0.19 + 0.10 * holdLine) * activity,
    leftGesture: holdLine > 0.5 ? 'pinch' : 'grip',
    crank,
    turn,
    holdLine,
    tools: pail.tool ? [rod, pail.tool] : [rod],
    ground: pail.ground ? [pail.ground] : [],
  };
}
const motions = { sweep, water, feed, fish };
const neck = [0, 2.90, 0.12];

function bodyTilt(motion) {
  return motion.lean ?? pitch(motion.bend);
}

function bodyPoint(point, tilt) {
  return add(pivot, rotate(sub(point, pivot), tilt));
}

function waterAt(seconds, spread, age, leftRest, rightRest, unitsPerMetre) {
  const motion = water(seconds, leftRest, rightRest);
  if (!(motion.flow > 0.15)) return null;
  const { grip, rotation } = motion.tools[0];
  const nozzle = bodyPoint(add(grip, rotate([spread * 0.15, -0.14, 1.09], rotation)), bodyTilt(motion));
  const ground = [motion.groundX + spread * 0.38, 0.115 * unitsPerMetre, 1.13535 * unitsPerMetre + spread * 0.12];
  const flight = clamp(age / 0.44);
  const point = mix(nozzle, ground, flight);
  point[1] += 0.46 * flight * (1 - flight);
  return { point, width: 0.56 + 0.48 * motion.flow };
}

function wateringStream(parts, seconds, leftRest, rightRest, unitsPerMetre) {
  for (const spread of [-0.94, -0.41, 0.18, 0.78]) {
    const samples = [0, 0.10, 0.21, 0.33, 0.44].map(age =>
      waterAt(seconds - age, spread, age, leftRest, rightRest, unitsPerMetre));
    for (let age = 1; age < samples.length; age++) {
      const previous = samples[age - 1];
      const current = samples[age];
      if (current && previous) {
        parts.push(segment('water-drop', previous.point, current.point, current.width * (age === 4 ? 0.70 : 1)));
      }
    }
  }
  const soil = waterAt(seconds - 0.44, 0, 0.44, leftRest, rightRest, unitsPerMetre);
  if (soil) {
    for (let i = 0; i < 3; i++) {
      const t = (seconds * 4 + i / 3) % 1;
      const radius = 0.07 + 0.15 * t;
      const angle = i * Math.PI * 0.73;
      const ground = add(soil.point, [Math.cos(angle) * radius, 0.06 + 0.21 * t * (1 - t), Math.sin(angle) * radius]);
      parts.push(point('splash', ground, 1 - 0.60 * t));
    }
  }
}

function scatterFeed(parts, seconds, profile, leftRest, rightRest) {
  const fishPond = profile.id.startsWith('fish-');
  const releases = fishPond ? feedReleases.fish : feedReleases.livestock;
  const unitsPerMetre = managerUnitsPerMetre(profile);
  const landY = (fishPond ? 0.105 : 0.025) * unitsPerMetre;
  const range = (fishPond ? 1.69 : 1.363) * unitsPerMetre;
  const count = fishPond ? 6 : 13;
  for (const [throwIndex, release] of releases.entries()) {
    for (let i = 0; i < count; i++) {
      const launch = release + (i % 4) * 0.032;
      const travelSeconds = (fishPond ? 0.45 : 0.72) + (i % 5) * 0.045;
      const age = seconds - launch;
      if (age < 0 || age >= travelSeconds + (fishPond ? 0.30 : 1.20)) continue;
      const motion = feed(launch, leftRest, rightRest, profile);
      const origin = bodyPoint(add(motion.right, [0.02, 0.03, 0.155]), bodyTilt(motion));
      const travel = clamp(age / travelSeconds);
      const width = fishPond ? 0.18 : 0.055;
      const variance = Math.sin(i * 2.183);
      const landing = [(i - (count - 1) / 2) * width + 0.09 * (throwIndex * 2 - 1),
        landY, range + (fishPond ? 0.22 : 0.26) * variance + (fishPond ? 0.19 * throwIndex : 0)];
      const pellet = mix(origin, landing, travel);
      pellet[1] += (fishPond ? 2.20 : 6.80) * travel * (1 - travel);
      const settledTime = Math.max(0, age - travelSeconds);
      const left = 1 - smooth(settledTime / (fishPond ? 0.30 : 1.20)) * 0.94;
      if (fishPond && settledTime > 0.04) {
        parts.push(point('splash', [pellet[0], pellet[1] + 0.055, pellet[2]], left * 0.76));
      } else {
        parts.push(point(i % 2 === 0 ? 'grain' : 'seed', pellet, left * (fishPond ? 0.73 : 1.10)));
      }
    }
  }
}

function managerUnitsPerMetre(profile) {
  const height = { beret: 5.23, kerchief: 5.20 }[profile.hat] ?? 5.31;
  return (height - 0.012) / 1.76;
}

function fishingLine(parts, seconds, tip, lineHand, motion, unitsPerMetre) {
  const { castAt, splashAt, reelAt, reelEnd, stowAt } = fishLineTimes;
  if (seconds < 1.30 || seconds >= stowAt) return;
  const air = clamp((seconds - castAt) / (splashAt - castAt));
  const cast = smooth(air);
  const retrieve = clamp(motion.turn / 8.5);
  const staged = [tip[0] - 0.03, Math.max(0.55, tip[1] - 0.86), tip[2] + 0.10];
  const beforeCast = mix(staged, lineHand, motion.holdLine);
  const bob = smooth((seconds - splashAt) / 0.7) * (1 - smooth((seconds - reelAt) / 2));
  const ripple = Math.sin(seconds * 2.3) * 0.026 * bob;
  // The fishing spot faces the sea painted on the map ground plane.
  const waterHeight = 0;
  const still = [Math.sin(seconds * 0.48) * 0.035, waterHeight + ripple, unitsPerMetre * 2.074];
  const retrieving = mix(still, [0.025, waterHeight, unitsPerMetre * 1.71], retrieve);
  const recovered = smooth((seconds - reelEnd + 0.95) / 1.12);
  const reelLure = mix(retrieving, staged, recovered);
  reelLure[1] += 0.65 * Math.sin(Math.PI * recovered);
  const lure = mix(beforeCast, reelLure, cast);
  lure[1] += 1.36 * Math.sin(Math.PI * air);
  const slack = 0.76 * Math.sin(Math.PI * air) - lerp(0.25, 0.09, retrieve) * cast;
  let previous = tip;
  for (let i = 1; i <= 4; i++) {
    const t = i / 4;
    const next = mix(tip, lure, t);
    next[1] += slack * Math.sin(Math.PI * t);
    if (Math.hypot(...sub(next, previous)) > 0.0001) parts.push(segment('line', previous, next));
    previous = next;
  }
  parts.push(point('float', lure, 0.78 + 0.22 * cast));
  const impact = seconds - splashAt;
  if (impact >= 0 && impact < 0.72) {
    parts.push(point('ripple', [lure[0], waterHeight + 0.018, lure[2]], 0.35 + impact));
  }
}

function managerActionParts(motion, shoulder, leftRest, rightRest, stride) {
  const tilt = bodyTilt(motion);
  const position = add(sub(pivot, rotate(pivot, tilt)), [0, motion.bob ?? 0, 0]);
  const root = point => add(position, rotate(point, tilt));
  const look = compose(tilt, compose(yaw(motion.headYaw ?? 0), pitch(motion.headDown ?? 0)));
  const headOrigin = sub(root(neck), rotate(neck, look));
  const parts = [
    { part: stride ? 'boots-' + stride : 'boots' },
    { part: 'body', translation: position, rotation: tilt },
    { part: 'head', translation: headOrigin, rotation: look },
    ...arm(-1, shoulder, motion.left, leftRest, motion.leftGesture, root),
    ...arm(1, shoulder, motion.right, rightRest, motion.rightGesture, root),
  ];
  return { parts, root, tilt };
}

// Every work frame holds its tool. Work opens and closes on the standing frame of the
// role's carry kind, and the carry frames hold the same tools while walking.
export function estateManagerActionPose(profile, name) {
  const [, kind, frame] = name.split(' ');
  const times = estateManagerActionFrames[kind];
  const index = Number(frame);
  const seconds = times[index];
  const shoulder = profile.id.endsWith('-female') ? 0.63 : 0.73;
  const rightRest = [shoulder + 0.40, 1.74, 0.095];
  const leftRest = [-rightRest[0], rightRest[1], rightRest[2]];
  const walking = kind === 'carry' || kind in carriedTools;
  const motion = kind === 'carry' ? carry(index, leftRest)
    : walking ? carryTools(kind, index, leftRest, rightRest) : motions[kind](seconds, leftRest, rightRest, profile);
  const { parts, root, tilt } = managerActionParts(motion, shoulder, leftRest, rightRest, walking ? index : 0);
  for (const tool of motion.tools) {
    const toolPoint = point => root(add(tool.grip, rotate(point, tool.rotation)));
    parts.push(point(tool.part, root(tool.grip), 1, compose(tilt, tool.rotation)));
    if (tool.part === 'rod') {
      parts.push(segment('handle', toolPoint([-0.18, -0.16, 0.10]), toolPoint(tool.crank)));
      if (kind === 'fish') {
        fishingLine(parts, seconds, toolPoint([0, 0.042, 2.67]), root(motion.left), motion, managerUnitsPerMetre(profile));
      }
    }
  }
  // Tools set down on the ground stay fixed in actor space while the body moves.
  for (const tool of motion.ground ?? []) {
    const toolPoint = point => add(tool.translation, rotate(point, tool.rotation));
    parts.push(point(tool.part, tool.translation, 1, tool.rotation));
    if (tool.part === 'rod') parts.push(segment('handle', toolPoint([-0.18, -0.16, 0.10]), toolPoint(tool.crank)));
  }
  if (kind === 'water') wateringStream(parts, seconds, leftRest, rightRest, managerUnitsPerMetre(profile));
  if (kind === 'feed') scatterFeed(parts, seconds, profile, leftRest, rightRest);
  return parts;
}
function compose(a, b) {
  const u = a.slice(0, 3);
  const v = b.slice(0, 3);
  return [...add(add(scale(u, b[3]), scale(v, a[3])), cross(u, v)), a[3] * b[3] - dot(u, v)];
}

const omit = () => {};
const hidden = { litByScene: true, triangle: omit, box: omit, beam: omit, rock: omit, face: omit };

function surface(m, rings, color) {
  const fan = ring => {
    for (let i = 1; i < ring.length - 1; i++) m.triangle(ring[0], ring[i], ring[i + 1], color);
  };
  fan([...rings[0]].reverse());
  for (let level = 1; level < rings.length; level++) {
    const a = rings[level - 1];
    const b = rings[level];
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      m.triangle(a[i], a[j], b[j], color);
      m.triangle(a[i], b[j], b[i], color);
    }
  }
  fan(rings.at(-1));
}

function ring(y, width, depth, x = 0, z = 0) {
  return Array.from({ length: 8 }, (_, corner) => {
    const angle = Math.PI / 8 + Math.PI * corner / 4;
    return [x + width * Math.cos(angle), y, z - depth * Math.sin(angle)];
  });
}

const props = {
  broom(m) {
    m.beam([0, -1.73, 0], [0, 0.79, 0], 0.091, wood);
    m.beam([0, 0.52, 0], [0, 0.64, 0], 0.101, leather);
    surface(m, [ring(-1.96, 0.39, 0.19), ring(-1.76, 0.32, 0.16), ring(-1.58, 0.13, 0.11)], 0xc79b52);
    surface(m, [ring(-1.76, 0.33, 0.17), ring(-1.70, 0.31, 0.165)], 0x844d34);
    for (const x of [-0.26, -0.12, 0.04, 0.18, 0.30]) {
      m.beam([x, -1.945, 0.181], [x * 0.73, -1.765, 0.155], 0.032, 0x8d643b);
    }
  },
  can(m) {
    surface(m, [ring(-0.72, 0.39, 0.33), ring(-0.66, 0.44, 0.37), ring(-0.30, 0.44, 0.37),
      ring(-0.25, 0.35, 0.32)], 0x578582);
    surface(m, [ring(-0.72, 0.391, 0.333), ring(-0.67, 0.444, 0.372)], iron);
    surface(m, [ring(-0.272, 0.38, 0.335), ring(-0.229, 0.36, 0.325)], 0x88aaa0);
    for (const x of [-0.25, 0.25]) m.beam([x * 1.5, -0.30, -0.07], [x, -0.014, 0], 0.077, iron);
    m.beam([-0.25, -0.014, 0], [0.25, -0.014, 0], 0.080, wood);
    m.beam([0.02, -0.55, 0.29], [0.02, -0.14, 1.045], 0.13, 0x63918b);
    m.rock(0.02, -0.14, 1.04, 0.19, 0.15, 0.080, brass);
    m.rock(0.02, -0.14, 1.09, 0.13, 0.105, 0.047, iron);
  },
  pail(m) {
    surface(m, [ring(-0.77, 0.29, 0.24), ring(-0.71, 0.32, 0.28), ring(-0.35, 0.418, 0.345)], 0x9d6b42);
    for (let side = 0; side < 8; side++) {
      const next = (side + 1) % 8;
      const levels = [ring(-0.35, 0.418, 0.345), ring(-0.276, 0.446, 0.370),
        ring(-0.266, 0.372, 0.299), ring(-0.54, 0.314, 0.252)];
      for (let i = 1; i < levels.length; i++) {
        const a = levels[i - 1];
        const b = levels[i];
        const color = i === levels.length - 1 ? 0x6d523c : iron;
        m.triangle(a[side], a[next], b[next], color);
        m.triangle(a[side], b[next], b[side], color);
      }
    }
    m.rock(0.025, -0.438, 0.03, 0.332, 0.074, 0.254, 0xc8a15c);
    for (const x of [-1, 1]) {
      m.beam([0.415 * x, -0.33, 0], [0.29 * x, -0.035, 0], 0.052, iron);
      m.beam([0.29 * x, -0.035, 0], [0.13 * x, 0.014, 0], 0.056, iron);
    }
    m.beam([-0.15, 0.014, 0], [0.15, 0.014, 0], 0.077, leather);
  },
  rod(m) {
    m.beam([0, 0, -0.44], [0, 0, 0.35], 0.126, leather);
    m.beam([0, 0, 0.28], [0, 0, 1.46], 0.085, wood);
    m.beam([0, 0, 1.46], [0, 0.017, 2.22], 0.062, wood);
    m.beam([0, 0.017, 2.22], [0, 0.042, 2.67], 0.039, brass);
    for (const z of [0.40, 1.38, 2.19]) m.beam([0, 0, z], [0, 0, z + 0.07], 0.103 - z * 0.024, brass);
    m.rock(-0.022, -0.16, 0.10, 0.17, 0.148, 0.15, iron);
    m.rock(-0.147, -0.16, 0.10, 0.049, 0.103, 0.103, brass);
  },
  float(m) {
    m.rock(0, 0.038, 0, 0.09, 0.111, 0.09, 0xdd754f);
    m.rock(0, 0.009, 0, 0.089, 0.045, 0.088, 0xf4dfab);
  },
};

export function drawEstateManagerActionPart(m, profile, part, rain) {
  const sleeve = rain?.sleeve ?? (['apron', 'cape', 'vest'].includes(profile.outfit) ? linen : profile.cloth);
  const cuff = rain?.cuff ?? profile.trim;
  if (part === 'boots' || part.startsWith('boots-')) {
    const phase = part === 'boots' ? null : (Number(part.slice(6)) - 1) / 6;
    drawManager(m, profile, phase, name => name === 'leg' ? m : hidden);
    return;
  }
  switch (part) {
    case 'body':
      drawManager(m, profile, null, name => name === 'torso' ? m : hidden);
      break;
    case 'head':
      drawManager(m, profile, null, name => name === 'head' || name === 'headwear' ? m : hidden);
      break;
    case 'upper':
      surface(m, [ring(-0.20, 0.26, 0.29), ring(0.12, 0.30, 0.32), ring(1.11, 0.232, 0.229)], sleeve);
      break;
    case 'sleeve':
      surface(m, [ring(-0.15, 0.238, 0.232), ring(0.73, 0.199, 0.193), ring(1.03, 0.165, 0.162)], sleeve);
      surface(m, [ring(0.78, 0.203, 0.198), ring(1.01, 0.177, 0.174)], cuff);
      break;
    case 'grip':
      m.rock(0, 0, 0, 0.153, 0.163, 0.147, profile.skin);
      m.rock(-0.106, 0.016, 0.065, 0.081, 0.085, 0.082, profile.skin);
      break;
    case 'palm':
    case 'brace':
      m.rock(0, 0, 0, 0.139, 0.151, 0.101, profile.skin);
      m.rock(0.013, 0.098, 0.022, 0.11, 0.116, 0.087, profile.skin);
      m.rock(-0.107, 0.008, 0.055, 0.068, 0.11, 0.064, profile.skin);
      break;
    case 'pinch':
      m.rock(0, -0.024, 0, 0.132, 0.131, 0.109, profile.skin);
      m.beam([0.039, 0.055, 0.036], [0.029, 0.157, 0.103], 0.075, profile.skin);
      m.beam([-0.084, 0.010, 0.038], [-0.006, 0.140, 0.113], 0.072, profile.skin);
      break;
    case 'spread':
      m.rock(0, -0.019, 0, 0.142, 0.134, 0.089, profile.skin);
      for (const x of [-0.10, -0.033, 0.037, 0.096]) {
        m.beam([x * 0.83, 0.050, 0.015], [x * 1.44, 0.205 - 0.37 * Math.abs(x), 0.057], 0.052, profile.skin);
      }
      m.beam([-0.092, -0.04, 0.042], [-0.171, 0.063, 0.070], 0.069, profile.skin);
      break;
    case 'line':
      m.beam([0, 0, 0], [0, 1, 0], 0.025, 0xa6afaa);
      break;
    case 'handle':
      m.beam([0, 0, 0], [0, 1, 0], 0.054, brass);
      break;
    case 'water-drop':
      m.beam([0, 0, 0], [0, 1, 0], 0.061, 0xa3d2de);
      break;
    case 'splash':
      m.rock(0, 0.010, 0, 0.066, 0.045, 0.062, 0xb5d4d5);
      break;
    case 'ripple':
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5;
        const b = (i + 1) * Math.PI / 5;
        m.beam([Math.cos(a) * 0.32, 0, Math.sin(a) * 0.22],
          [Math.cos(b) * 0.32, 0, Math.sin(b) * 0.22], 0.021, 0xb3cacc);
      }
      break;
    case 'grain':
      m.rock(0, 0, 0, 0.064, 0.042, 0.049, 0xdec07a);
      break;
    case 'seed':
      m.rock(0, 0, 0, 0.046, 0.047, 0.047, 0xb98749);
      break;
    default:
      props[part](m);
  }
}

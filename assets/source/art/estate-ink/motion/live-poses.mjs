// Rigid poses shared by the motion sources and the live map. The exporter draws each moving part
// once around its pivot; the map applies these angles and offsets at any phase in [0, 1).
const turn = Math.PI * 2;

function swingAngles(phase, angle, yaw, out) {
  out.roll = angle * Math.sin(phase * turn);
  out.twist = yaw * Math.sin(phase * turn + 0.65);
  return out;
}

// The lantern turns about Y by `twist`, then about Z by `roll` around the hinge.
export const tasksSwingHinge = Object.freeze([0, -0.11, 0]);
export function tasksSwingAt(phase, out = {}) {
  return swingAngles(phase, 0.092, 0.067, out);
}

// The sign hangs from the same Y-then-Z swing as the task lantern.
export const ordersSwingHinge = Object.freeze([0, -0.24, 0]);
export function ordersSwingAt(phase, out = {}) {
  return swingAngles(phase, 0.103, 0.095, out);
}

export const warehouseChainLinks = 9;
export const warehouseChainPitch = 0.115;
// Chain link `index` sits at `hookY + warehouseChainBase + index * pitch`.
export const warehouseChainBase = 0.096;
export const warehouseBlockDrop = 0.099;
// The hook turns about Z around `hookY - warehouseHookDrop`.
export const warehouseHookDrop = 0.205;

// `drum` turns about X; the chain, block and hook hang from `hookY`; `links` chain links show.
export function warehouseWinchAt(phase, out = {}) {
  const extension = 0.31 + 0.68 * (1 + Math.cos(turn * phase)) / 2;
  out.drum = -extension / 0.16;
  out.hookY = -0.16 - extension;
  out.links = Math.ceil((extension - 0.055) / warehouseChainPitch);
  out.hook = 0.13 * Math.sin(turn * phase);
  return out;
}

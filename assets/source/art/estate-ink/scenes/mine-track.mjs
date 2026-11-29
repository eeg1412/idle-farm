// Local +X points out of the tunnel. Local Z=0 is the rail under the near wheels.
const yaw = 1.23;
const forwardX = Math.cos(yaw);
const forwardZ = Math.sin(yaw);
const portal = [-1.22, 0, -0.35];
const insideStop = -3.45;
const yardStop = 2.80;

export const mineRailGauge = 1.36;
export const mineRailHeight = 0.181;
export const mineRailStart = -4.65;
export const mineRailEnd = 4.06;
export const mineTravel = yardStop - insideStop;

export function mineTrackPoint(distance, height, lateral) {
  return [
    portal[0] + forwardX * distance - forwardZ * lateral,
    portal[1] + height,
    portal[2] + forwardZ * distance + forwardX * lateral,
  ];
}

export function mineTrackFrame(progress) {
  return {
    position: mineTrackPoint(insideStop + progress * mineTravel, mineRailHeight, 0),
    yaw,
  };
}

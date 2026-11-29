// The estate grid camera (isometric): pitch 30° and yaw 45° for the ground and every model.
// Model registrations keep their authored camera (pitch 0.46) only for converting authored art points.
export const estatePitch = Math.PI / 6;
export const estateGridYaw = Math.PI / 4;
export const estatePitchSin = Math.sin(estatePitch);
export const estatePitchCos = Math.cos(estatePitch);

// The normal maps use x to the right, y up, and z toward the camera.
const sun = [-0.66, 0.66, 0.36];
const length = Math.hypot(...sun);
export const estateDaylight = {
  direction: sun.map((axis) => axis / length),
  sky: [0.55, 0.58, 0.64],
  bounce: [0.33, 0.31, 0.30],
  radiance: [0.86, 0.79, 0.68],
};

export const defaultEstatePointColor = [1, 0.79, 0.51];

export function linearToSrgb(value) {
  return value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
}

const [sunX, sunY, sunZ] = estateDaylight.direction;
const shadowX = -sunX / sunY;
const shadowY = estatePitchCos - sunZ / sunY * estatePitchSin;

// The caster's x and y are already projected onto the map. Clip crossing
// triangles at the receiver elevation before projecting their vertices.
export function projectEstateDaylight(x, y, height, receiver = 0) {
  const rise = height - receiver;
  return [x + rise * shadowX, y + rise * shadowY];
}

export const estateGroundShadowTint = estateDaylight.sky.map((sky, i) =>
  linearToSrgb(sky / (sky + sunY * estateDaylight.radiance[i])));

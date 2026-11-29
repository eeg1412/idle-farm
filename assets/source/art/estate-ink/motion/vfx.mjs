const turn = Math.PI * 2;
const cloudBands = [-Math.PI / 2, -0.83, -0.29, 0.30, 0.86, Math.PI / 2];
const cloudTones = [0xb6aaa3, 0xc9bdb6, 0xdcd1c8, 0xe9ded6, 0xf3ebe1];

function cloudLobe(m, center, radii, twist, lightBias) {
  const sides = 12;
  const rings = cloudBands.map((latitude) => Array.from({ length: sides }, (_, index) => {
    const angle = turn * index / sides + twist;
    return [Math.cos(angle) * Math.cos(latitude), Math.sin(latitude), Math.sin(angle) * Math.cos(latitude)];
  }));
  const solidPoint = (point) => point.map((value, axis) => center[axis] + radii[axis] * value);
  function facet(a, b, c) {
    const x = (a[0] + b[0] + c[0]) / 3;
    const y = (a[1] + b[1] + c[1]) / 3;
    const z = (a[2] + b[2] + c[2]) / 3;
    const shade = 2 + 1.6 * y - 0.66 * x + 0.32 * z + lightBias;
    const tone = cloudTones[Math.max(0, Math.min(cloudTones.length - 1, Math.round(shade)))];
    m.triangle(solidPoint(a), solidPoint(b), solidPoint(c), tone);
  }
  for (let band = 0; band < rings.length - 1; band += 1) {
    const lower = rings[band];
    const upper = rings[band + 1];
    for (let side = 0; side < sides; side += 1) {
      const next = (side + 1) % sides;
      if (band > 0) facet(lower[side], upper[side], lower[next]);
      if (band < rings.length - 2) facet(lower[next], upper[side], upper[next]);
    }
  }
}

function smoke(m, phase) {
  const curl = Math.sin(phase * Math.PI);
  const lean = phase * 0.21;
  cloudLobe(m, [0.04, 0.27, 0.01], [0.25, 0.27, 0.18], 0.15, -0.45);
  cloudLobe(m, [0.12, 0.68, 0.04], [0.41 - 0.06 * phase, 0.43, 0.27], 0.25, -0.28);
  cloudLobe(m, [-0.02 + lean, 1.19, -0.10], [0.44 + 0.05 * curl, 0.47, 0.31], 0.14, 0.02);
  cloudLobe(m, [0.47 + lean, 1.37 - 0.10 * phase, 0.08],
    [0.43 + 0.09 * phase, 0.45, 0.37], 0.19 + 0.17 * phase, 0.18);
  cloudLobe(m, [0.48 + lean, 1.83, -0.04], [0.55, 0.50 - 0.06 * phase, 0.36], 0.08, 0.32);
  cloudLobe(m, [0.89 + lean, 1.81 + 0.13 * curl, -0.19],
    [0.25 + 0.07 * phase, 0.27, 0.22], 0.21 + 0.14 * phase, 0.14);
}

const bubbleRim = [0xb4e9be, 0xd4f8d3, 0xf5ffe4, 0xe1ffda, 0xbcefc8, 0x8cdbb6, 0x70c6a6, 0x94dcba];

function bubble(m, x, y, rx, ry, z) {
  const points = (ratio, depth) => bubbleRim.map((_, index) => {
    const angle = turn * index / bubbleRim.length;
    return [x + Math.cos(angle) * rx * ratio, y + Math.sin(angle) * ry * ratio, z + depth];
  });
  const edge = points(1, 0);
  const ridge = points(0.81, 0.028);
  const opening = points(0.45, 0.017);
  for (let index = 0; index < edge.length; index += 1) {
    const next = (index + 1) % edge.length;
    const tint = bubbleRim[index];
    m.triangle(edge[index], edge[next], ridge[index], 0x226d64);
    m.triangle(edge[next], ridge[next], ridge[index], 0x226d64);
    m.triangle(ridge[index], ridge[next], opening[index], tint);
    m.triangle(ridge[next], opening[next], opening[index], tint);
  }
}

function droplet(m, x, y, z, size) {
  const top = [x, y + size, z];
  const left = [x - size * 0.64, y, z];
  const right = [x + size * 0.64, y, z];
  const bottom = [x, y - size * 0.75, z];
  const crown = [x, y, z + size * 0.52];
  m.triangle(top, left, crown, 0xe5ffdc);
  m.triangle(top, crown, right, 0xabe9c6);
  m.triangle(left, bottom, crown, 0x9bdcbb);
  m.triangle(right, crown, bottom, 0x68c6a8);
}

const bubblePaths = [
  { offset: 0.03, center: -0.18, radius: 0.168, depth: 0.06 },
  { offset: 0.37, center: 0.17, radius: 0.193, depth: -0.03 },
  { offset: 0.65, center: -0.02, radius: 0.108, depth: 0.14 },
];

function researchBubbles(m, phase) {
  for (const { offset, center, radius, depth } of bubblePaths) {
    const age = (phase + offset) % 1;
    const x = center + Math.sin(turn * age) * 0.052;
    const y = 0.07 + 1.06 * age;
    if (age < 0.81) {
      const size = radius * (0.71 + age * 0.64);
      const stretch = 1 + 0.18 * Math.sin(turn * age);
      bubble(m, x, y, size / stretch, size * stretch, depth);
    } else {
      const spread = 0.12 + (age - 0.81) * 0.39;
      droplet(m, x - spread, y + 0.035, depth, 0.044);
      droplet(m, x + spread * 0.76, y - 0.018, depth, 0.034);
    }
  }
}

export const models = {
  smoke: { frames: 8, anchor: [0, 0, 0], yaw: 0, draw: smoke },
  'research-bubbles': { frames: 4, draw: researchBubbles },
};

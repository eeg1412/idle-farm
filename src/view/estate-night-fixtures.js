import { Container3D, CubeGeometry, Material3D, Mesh3D, PointLight } from '@pixi/3d';
import { mineTrackPoint } from '../../assets/source/art/estate-ink/scenes/mine-track.mjs';

const warmGlass = 0xffc984;
const warmLight = [1, 0.79, 0.52];
const turnSide = Math.PI / 2;

function lamp(x, y, z, radius = 3.4, power = 13, options = {}) {
  return { x, y, z, radius, power, intensity: 0.46, color: warmLight, style: 'wall', ...options };
}

// Window coordinates follow the fitted glass in the source building models.
function pane(x, y, z, width, height, yaw = 0) {
  return { x, y, z, width, height, yaw };
}

function frontWindow(x, sill, z, width, height) {
  return pane(x, sill + height / 2, z + 0.103, width - 0.026, height - 0.041);
}

const cartLights = [
  lamp(3.49, 0.52, 0.60, 2.5, 6.5, { style: 'ground', intensity: 0.42 }),
  lamp(1.32, 2.32, 1.39, 3.7, 15, { style: 'existing', intensity: 0.36 }),
];

const fixtures = {
  operations: {
    lamps: [lamp(-1.39, 1.93, 2.38, 4.0, 16), lamp(1.39, 1.93, 2.38, 4.0, 16)],
    panes: [-3.07, -1.93, 1.93, 3.07].map(x => frontWindow(x, 1.10, 1.68, 0.48, 0.76)),
  },
  tasks: {
    lamps: [lamp(-2.38, 1.85, -1.96, 3.0, 11, { yaw: -turnSide }), lamp(1.82, 1.96, 0.58, 3.4, 13)],
    panes: [pane(1.79, 1.39, -1.06, 0.61, 0.66, turnSide)],
  },
  livestock: {
    lamps: [lamp(-1.52, 1.76, 0.78, 4.1, 15), lamp(1.92, 1.76, 0.78, 4.1, 15)],
    panes: [pane(2.61, 1.37, -0.49, 0.34, 0.35, turnSide), pane(2.61, 1.37, -1.55, 0.34, 0.35, turnSide)],
  },
  field: {
    lamps: [lamp(1.51, 1.83, -0.57, 3.25, 13), lamp(-1.39, 1.18, 2.29, 3.4, 10, { style: 'post', intensity: 0.37 })],
    panes: [pane(3.72, 1.31, -1.68, 0.50, 0.48, turnSide)],
  },
  fish: {
    lamps: [lamp(-1.16, 1.88, -2.28, 3.4, 13),
      lamp(2.65, 0.89, 0.96, 3.3, 7.5, { style: 'ground', baseY: 0.57, intensity: 0.33 })],
    panes: [frontWindow(-1.89, 1.10, -2.424, 1.08, 0.62)],
  },
  mine: {
    lamps: [lamp(...mineTrackPoint(0.29, 1.73, 0.65), 3.9, 15, { yaw: turnSide - 1.23 }),
      lamp(...mineTrackPoint(-0.58, 1.79, -1.60), 2.6, 9, { style: 'existing', intensity: 0.30 })],
  },
  processing: {
    lamps: [lamp(-2.55, 1.73, 2.04, 3.6, 14), lamp(0.96, 2.28, 1.31, 3.2, 10)],
    panes: [frontWindow(-0.55, 1.06, 1.11, 0.44, 0.62), frontWindow(0.72, 1.47, 1.11, 0.64, 0.69)],
  },
  refining: {
    lamps: [lamp(-0.54, 1.83, 1.52, 3.5, 13), lamp(1.95, 2.13, 1.45, 3.5, 13)],
    panes: [frontWindow(-0.86, 0.97, 1.14, 0.50, 0.63), frontWindow(1.61, 1.05, 1.14, 0.59, 0.72)],
  },
  research: {
    lamps: [lamp(-1.46, 1.83, 1.88, 3.6, 14), lamp(0.73, 2.35, 1.63, 3.4, 12)],
    panes: [frontWindow(-1.77, 1.10, 1.62, 0.45, 0.72), frontWindow(1.28, 1.28, 1.12, 0.38, 0.69)],
  },
  warehouse: {
    lamps: [lamp(-1.39, 1.98, 2.11, 4.0, 16), lamp(2.73, 1.98, 2.10, 4.0, 16)],
  },
  merchant: { lamps: cartLights },
  'merchant-closed': {
    lamps: [cartLights[0], { ...cartLights[1], style: 'hanging' }],
  },
  orders: {
    lamps: [lamp(-2.16, 1.96, 2.16, 3.8, 15), lamp(3.02, 1.94, 0.08, 3.4, 12, { yaw: turnSide })],
    panes: [-1.47, -0.27, 0.93].map(x => pane(x, 1.85, 1.898, 1.10, 0.52)),
  },
};

export function estateNightGroundLights(id) {
  return fixtures[id].lamps;
}

let cube;
let frameMaterial;

function box(parent, material, center, size, yaw = 0) {
  const mesh = new Mesh3D({ geometry: cube, material, castShadow: false });
  mesh.position.set(...center);
  mesh.scale.set(...size);
  mesh.rotation.y = yaw;
  parent.addChild(mesh);
  return mesh;
}

function lantern(parent, descriptor, glass) {
  const { style, x, y, z, yaw = 0, baseY = 0 } = descriptor;
  const mount = new Container3D({ x, y, z });
  mount.rotation.y = yaw;
  parent.addChild(mount);

  if (style === 'wall') {
    box(mount, frameMaterial, [0, 0.20, -0.16], [0.058, 0.058, 0.28]);
  } else if (style === 'hanging') {
    box(mount, frameMaterial, [0, 0.22, 0], [0.058, 0.18, 0.058]);
  } else if (style === 'post') {
    box(mount, frameMaterial, [0, -(y + 0.13) / 2, -0.11], [0.095, y - 0.13, 0.095]);
  } else if (style === 'ground') {
    const support = y - baseY - 0.15;
    box(mount, frameMaterial, [0, -0.15 - support / 2, 0], [0.072, support, 0.072]);
    if (!baseY) box(mount, frameMaterial, [0, -y + 0.035, 0], [0.23, 0.07, 0.23]);
  }
  box(mount, glass, [0, 0, 0], [0.18, 0.24, 0.18]);
  box(mount, frameMaterial, [0, -0.15, 0], [0.26, 0.064, 0.25]);
  box(mount, frameMaterial, [0, 0.15, 0], [0.29, 0.069, 0.28]);
  for (const side of [-1, 1]) {
    box(mount, frameMaterial, [side * 0.105, 0, 0.085], [0.027, 0.25, 0.032]);
  }
}

export function mountEstateNightFixtures(root, id) {
  cube ??= new CubeGeometry();
  frameMaterial ??= new Material3D({ baseColor: 0x493531, roughness: 1 });
  const bulbMaterial = new Material3D({ baseColor: 0x986648, roughness: 1, emissive: { color: warmGlass, strength: 0 } });
  const paneMaterial = new Material3D({ baseColor: 0x854e41, roughness: 1, emissive: { color: 0xffc07d, strength: 0 } });
  const { lamps, panes = [] } = fixtures[id];
  const lights = lamps.map(descriptor => {
    const { x, y, z, radius, power, color, style } = descriptor;
    const light = new PointLight({ color, range: radius * 1.34, radius: 0.80, intensity: 0 });
    light.position.set(x, y, z);
    light.visible = false;
    root.addChild(light);
    if (style !== 'existing') lantern(root, descriptor, bulbMaterial);
    return { light, power };
  });

  const windowLights = panes.map(({ x, y, z, width, height, yaw }) => {
    const mesh = box(root, paneMaterial, [x, y, z], [width, height, 0.012], yaw);
    mesh.visible = false;
    return mesh;
  });

  return {
    setLevel(level) {
      bulbMaterial.emissive.strength = level * 1.05;
      paneMaterial.emissive.strength = level * 0.72;
      for (const { light, power } of lights) {
        light.visible = level > 0;
        light.intensity = power * level;
      }
      for (const mesh of windowLights) mesh.visible = level > 0.04;
    },
    destroy() {
      bulbMaterial.destroy();
      paneMaterial.destroy();
    },
  };
}

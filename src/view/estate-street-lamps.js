import { CanvasSource, Color, Container, RenderTexture, Sprite, Texture } from 'pixi.js';
import { CubeGeometry, CylinderGeometry, DirectionalLight, Material3D, Mesh3D, PointLight, View3D } from '@pixi/3d';
import lampSites from '../content/estate-street-lamps.json' with { type: 'json' };
import { estatePitchCos, estatePitchSin, linearToSrgb } from './estate-light-space.js';
import { createEstateOutputProbe } from './estate-live-scene.js';

const worldUnitToMapWidth = 0.04;
const artPixelsPerUnit = 24;
const viewWidth = 36;
const viewHeight = 54;
const footY = 47;
const cameraYaw = 0.34;
const sinYaw = Math.sin(cameraYaw);
const cosYaw = Math.cos(cameraYaw);
const glowRadius = 2.85;
const glowAlpha = 0.53;
const gradientSize = 64;

function makeGroundGradient() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = gradientSize;
  const context = canvas.getContext('2d');
  const center = gradientSize / 2;
  const gradient = context.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.93)');
  gradient.addColorStop(0.37, 'rgba(255, 255, 255, 0.64)');
  gradient.addColorStop(0.68, 'rgba(255, 255, 255, 0.21)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, gradientSize, gradientSize);
  return new Texture({ source: new CanvasSource({ resource: canvas }) });
}

function makeLampModel(root) {
  const cube = new CubeGeometry();
  const roof = new CylinderGeometry({ radiusBottom: 0.405, radiusTop: 0.071, height: 0.18, radialSegments: 4 });
  const materials = [];
  function paint(baseColor, options) {
    const material = new Material3D({ baseColor, roughness: 1, ...options });
    materials.push(material);
    return material;
  }

  const stone = paint(0x827665);
  const hewnEdge = paint(0xa89a80);
  const iron = paint(0x393e3a);
  const patina = paint(0x626359, { flatShading: true });
  const oak = paint(0x876049);
  const oakEdge = paint(0xb28459);
  const brass = paint(0x957448);
  const glass = paint(0x557873, { emissive: { color: 0xffa54e, strength: 0 } });
  const wick = paint(0x6b8172, { emissive: { color: 0xffdd86, strength: 0 } });

  function box(material, x, y, z, width, height, depth) {
    const mesh = new Mesh3D({ geometry: cube, material, castShadow: false });
    mesh.position.set(x, y, z);
    mesh.scale.set(width, height, depth);
    return root.addChild(mesh);
  }

  // Dressed stone and a bound oak upright.
  box(stone, 0, 0.055, 0, 0.44, 0.11, 0.36);
  box(hewnEdge, 0, 0.118, 0, 0.37, 0.052, 0.31);
  box(iron, 0, 0.199, 0, 0.23, 0.11, 0.22);
  box(oak, 0, 0.685, 0, 0.155, 0.97, 0.153);
  box(oakEdge, -0.052, 0.695, 0.077, 0.032, 0.89, 0.012);
  box(iron, 0, 1.147, 0, 0.197, 0.105, 0.194);
  box(brass, 0, 1.201, 0, 0.243, 0.047, 0.237);

  // Glazed cage, projecting drip edge and a four-sided iron roof.
  box(iron, 0, 1.255, 0, 0.45, 0.072, 0.43);
  box(glass, 0, 1.432, 0, 0.358, 0.30, 0.342);
  box(wick, 0, 1.421, 0.171, 0.090, 0.164, 0.008);
  box(wick, 0.179, 1.421, 0, 0.008, 0.164, 0.09);
  for (const x of [-0.190, 0.190]) {
    for (const z of [-0.181, 0.181]) box(iron, x, 1.432, z, 0.047, 0.31, 0.047);
  }
  box(brass, 0, 1.589, 0, 0.471, 0.043, 0.453);
  box(iron, 0, 1.626, 0, 0.58, 0.050, 0.56);
  const cap = new Mesh3D({ geometry: roof, material: patina, castShadow: false, y: 1.735 });
  cap.rotation.y = Math.PI / 4;
  root.addChild(cap);
  box(brass, 0, 1.845, 0, 0.082, 0.056, 0.082);

  const lampLight = new PointLight({ color: 0xffbc64, range: 0.94, radius: 0.27, intensity: 0, visible: false });
  lampLight.position.set(0.05, 1.28, 0.22);
  root.addChild(lampLight);

  return {
    setLevel(level) {
      glass.emissive.strength = level * 0.61;
      wick.emissive.strength = level * 0.99;
      lampLight.visible = level > 0;
      lampLight.intensity = level * 1.6;
    },
    destroy() {
      cube.destroy();
      roof.destroy();
      for (const material of materials) material.destroy();
    },
  };
}

export function mountEstateStreetLamps(groundParent, lampParent, options) {
  const groundLayer = new Container({ label: 'estate-street-glow-layer', eventMode: 'none' });
  const lampLayer = new Container({ label: 'estate-street-lamp-layer', eventMode: 'none' });
  const viewRoot = new Container();
  const ambient = { skyColor: 0xffffff, groundColor: 0xffffff };
  const view = viewRoot.addChild(new View3D({
    label: 'estate-street-lamp-view', width: viewWidth, height: viewHeight, anchor: 0.5,
    composite: false, eventMode: 'none', environment: ambient,
  }));
  const cameraTargetY = (footY - viewHeight / 2) / (artPixelsPerUnit * estatePitchCos);
  const cameraDistance = 7;
  const cameraReach = cameraDistance * estatePitchCos;
  view.camera.useOrthographic(viewWidth / (2 * artPixelsPerUnit), 0.1, 15);
  view.camera.position.set(cameraReach * sinYaw, cameraTargetY + cameraDistance * estatePitchSin, cameraReach * cosYaw);
  view.camera.lookAt({ x: 0, y: cameraTargetY, z: 0 });

  const sun = view.root.addChild(new DirectionalLight());
  const lampModel = makeLampModel(view.root);
  const gradient = makeGroundGradient();
  const entries = lampSites.map(({ id, x, y }) => {
    const glow = new Sprite({
      label: `estate-street-glow-${id}`, texture: gradient, anchor: 0.5,
      eventMode: 'none', blendMode: 'add', tint: 0xffb65e, visible: false,
    });
    const contact = new Sprite({
      texture: gradient, anchor: 0.5, eventMode: 'none', tint: 0x30271e, alpha: 0.42, visible: false,
    });
    groundLayer.addChild(glow, contact);
    const lamp = lampLayer.addChild(new Sprite({
      label: `estate-street-lamp-${id}`, texture: Texture.EMPTY, eventMode: 'none', roundPixels: true, visible: false,
    }));
    lamp.anchor.set(0.5, footY / viewHeight);
    return { x, y, lamp, glow, contact, glowInViewport: false };
  });

  let hooks;
  let target;
  let targetDirty = true;
  let unit;
  let visibleCount = 0;
  let nightLevel = 0;
  let previousLighting;
  const color = new Color();
  // Pixel probes (see `probe`). The version changes whenever the shared lamp target is redrawn.
  let outputVersion = 0;
  const outputProbe = createEstateOutputProbe();
  const probePoint = { x: 0, y: 0 };

  function placeOutput() {
    const { renderScale } = hooks;
    for (const { lamp } of entries) {
      lamp.texture = target;
      lamp.width = target.width / renderScale;
      lamp.height = target.height / renderScale;
    }
  }

  function renderOutput() {
    if (!visibleCount) return;
    const { renderer, renderScale } = hooks;
    const { resolution } = renderer;
    const width = Math.max(1, Math.round(viewWidth * unit * renderScale * resolution)) / resolution;
    const height = Math.max(1, Math.round(viewHeight * unit * renderScale * resolution)) / resolution;
    if (!target || target.width !== width || target.height !== height || target.source.resolution !== resolution) {
      const previous = target;
      target = RenderTexture.create({
        width, height, resolution, antialias: renderer.view.antialias, scaleMode: 'nearest',
      });
      view.position.set(width / 2, height / 2);
      view.scale.set(width / viewWidth, height / viewHeight);
      placeOutput();
      previous?.destroy(true);
      targetDirty = true;
    }
    if (!targetDirty) return;
    renderer.render({ container: viewRoot, target, clear: true, clearColor: [0, 0, 0, 0] });
    targetDirty = false;
    outputVersion += 1;
  }

  const controller = {
    attach(nextGround, nextLamps, nextOptions) {
      hooks = nextOptions;
      const { width } = hooks;
      const pixelsPerUnit = width * worldUnitToMapWidth;
      unit = pixelsPerUnit / artPixelsPerUnit;
      nextGround.addChild(groundLayer);
      nextLamps.addChild(lampLayer);
      for (const { x, y, lamp, glow, contact } of entries) {
        const footX = Math.round(x * width);
        const foot = Math.round(y * width);
        lamp.position.set(footX, foot);
        glow.position.set(footX, foot);
        glow.width = 2 * glowRadius * pixelsPerUnit;
        glow.height = glow.width * estatePitchSin;
        contact.position.set(footX, foot);
        contact.width = 0.78 * pixelsPerUnit;
        contact.height = contact.width * estatePitchSin;
      }
      if (target) placeOutput();
      return controller;
    },
    setViewport(scroll, height) {
      visibleCount = 0;
      const end = scroll + height;
      for (const entry of entries) {
        const { lamp, glow, contact } = entry;
        const foot = lamp.y;
        const lampVisible = foot + (viewHeight - footY) * unit > scroll && foot - footY * unit < end;
        // An edge lamp can light the viewport even while its post is off-screen.
        entry.glowInViewport = foot + glow.height / 2 > scroll && foot - glow.height / 2 < end;
        lamp.visible = contact.visible = lampVisible;
        glow.visible = entry.glowInViewport && nightLevel > 0;
        if (lampVisible) visibleCount++;
      }
    },
    setDaylight(day) {
      const sky = color.setValue(day.sky.map(linearToSrgb)).toNumber();
      const ground = color.setValue(day.bounce.map(linearToSrgb)).toNumber();
      const peak = Math.max(...day.radiance);
      const intensity = Math.round(peak * day.strength * Math.PI * 100) / 100;
      const nextNight = Math.round(day.night * 100) / 100;
      const lighting = [sky, ground, intensity, nextNight];
      let sunColor;
      if (intensity > 0) {
        sunColor = color.setValue(day.radiance.map(channel => linearToSrgb(channel / peak))).toNumber();
        lighting.push(sunColor, ...day.direction.map(axis => Math.round(axis * 100) / 100));
      }
      if (previousLighting?.length === lighting.length &&
          lighting.every((value, i) => value === previousLighting[i])) return false;
      previousLighting = lighting;
      ambient.skyColor = sky;
      ambient.groundColor = ground;
      sun.intensity = intensity;
      if (intensity > 0) {
        const [right, up, back] = day.direction;
        sun.color = sunColor;
        sun.position.set(right * cosYaw + back * sinYaw, up, -right * sinYaw + back * cosYaw);
        sun.lookAt({ x: 0, y: 0, z: 0 });
      }
      if (nightLevel !== nextNight) {
        nightLevel = nextNight;
        lampModel.setLevel(nightLevel);
        for (const { glow, glowInViewport } of entries) {
          glow.alpha = glowAlpha * nightLevel;
          glow.visible = glowInViewport && nightLevel > 0;
        }
      }
      targetDirty = true;
      return visibleCount > 0 || entries.some(({ glow }) => glow.visible);
    },
    renderOutput,
    // Whether a shown lamp covers terrain point (x, y) with a fully opaque pixel, read from the
    // shared lamp target as createEstateOutputProbe describes: `wait` reads back at once, otherwise
    // the answer comes from an asynchronous read and is undefined until it arrives. A point off
    // every lamp answers false.
    probe(x, y, wait) {
      if (!hooks || !target || !lampLayer.parent) return false;
      for (const { lamp } of entries) {
        if (!lamp.visible || !outputProbe.pixel(lampLayer.worldTransform, x, y, lamp, target, probePoint)) continue;
        const covered = outputProbe.read(hooks.renderer, viewRoot, view, target, outputVersion,
          probePoint.x, probePoint.y, undefined, wait);
        if (covered !== false) return covered;
      }
      return false;
    },
    invalidate() { targetDirty = true; },
    park() {
      hooks = undefined;
      groundLayer.removeFromParent();
      lampLayer.removeFromParent();
      return controller;
    },
    destroy() {
      outputProbe.release();
      groundLayer.destroy({ children: true });
      lampLayer.destroy({ children: true });
      target?.destroy(true);
      gradient.destroy(true);
      viewRoot.destroy({ children: true });
      lampModel.destroy();
    },
  };
  return controller.attach(groundParent, lampParent, options);
}

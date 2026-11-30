import { CanvasSource, Color, Sprite, Texture } from 'pixi.js';
import {
  defaultEstatePointColor, estateDaylight, estateGroundShadowTint, estatePitchCos as pitchCos,
  estatePitchSin as pitchSin, linearToSrgb,
} from './estate-light-space.js';

const maxTextureSide = 320;
const projectionEpsilon = 1e-6;
const maxShadowReach = 3.4;
// The landscape already contains its lit colors. Removing the incident sun
// multiplier leaves the sky-lit part of each ground channel.
const groundSunTint = new Color(estateGroundShadowTint).toNumber();
const staticSunProjection = Object.freeze({
  x: -estateDaylight.direction[0] / estateDaylight.direction[1],
  y: -estateDaylight.direction[2] / estateDaylight.direction[1] * pitchSin,
});
// Sample paired sky directions at two inclinations. Higher geometry blocks
// more of the sky beyond its footprint while low geometry stays close to it.
const skyProjections = Array.from({ length: 16 }, (_, index) => {
  const angle = index * Math.PI / 8;
  const near = index % 2 === 0;
  const reach = near ? 0.52 : 0.96;
  return { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach * pitchSin, weight: (near ? 2 : 1) / 24 };
});

function luminance([red, green, blue]) {
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function skyOcclusionOpacity(day) {
  const ambient = luminance(day.sky);
  // Ease in from the dim night palette. As sunlight reaches the ground,
  // the occluded sky contributes a smaller share of its illumination.
  const twilight = Math.max(0, Math.min(1, (ambient - 0.14) / 0.13));
  const direct = luminance(day.radiance) * day.strength * Math.max(0, day.direction[1]);
  const skyShare = ambient / Math.max(projectionEpsilon, ambient + direct);
  // Keep the dawn boost on the morning arc, fading with its sky light share.
  const eastward = Math.max(0, -day.direction[0]);
  const strength = 0.28 + 0.22 * (eastward * skyShare) ** 2;
  return strength * twilight * twilight * (3 - 2 * twilight) * skyShare;
}

function daylightProjection([right, up, toward]) {
  const scale = Math.min(1 / up, maxShadowReach / Math.max(projectionEpsilon, Math.hypot(right, toward)));
  // Raster updates need only sub-unit changes in shadow slope.
  const quantize = value => Math.round(value * 32) / 32;
  return { x: quantize(-right * scale), y: quantize(-toward * scale * pitchSin) };
}

// Visible sea traced in the 816 × 1926 estate background. The beach and
// shrubs in front of the sea remain part of the dry ground receiver.
const seaOutline = [
  [816, 1011], [787, 1016], [742, 1023], [706, 1029], [676, 1039],
  [648, 1050], [629, 1061], [610, 1076], [596, 1093], [589, 1106],
  [593, 1125], [596, 1132], [590, 1144], [590, 1160], [602, 1174],
  [622, 1193], [646, 1211], [672, 1223], [698, 1233], [715, 1239],
  [722, 1234], [737, 1226], [750, 1219], [761, 1220], [769, 1212],
  [784, 1198], [799, 1189], [816, 1192],
];

function addRing(path, ring) {
  path.moveTo(ring[0][0], ring[0][1] / pitchSin);
  for (let i = 1; i < ring.length; i++) path.lineTo(ring[i][0], ring[i][1] / pitchSin);
  path.closePath();
}

function prepareReceivers(width, height, regions) {
  const mapRing = [[0, 0], [width, 0], [width, height], [0, height]];
  const regionList = regions ?? [{ holes: [seaOutline.map(([x, y]) => [x * width / 816, y * height / 1926])] }];
  return regionList.map(({ polygon = mapRing, holes = [], elevation = 0 }) => {
    const clip = new Path2D();
    addRing(clip, polygon);
    for (const hole of holes) addRing(clip, hole);
    const xs = polygon.map(([x]) => x);
    const ys = polygon.map(([, y]) => y);
    return {
      clip, elevation,
      left: Math.max(0, Math.min(...xs)), right: Math.min(width, Math.max(...xs)),
      top: Math.max(0, Math.min(...ys)), bottom: Math.min(height, Math.max(...ys)),
    };
  });
}

function prepareCaster({ cx, cy, unit, meta, revision }) {
  const vertices = [];
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  let low = Infinity, high = -Infinity;
  if (unit > 0 && Number.isFinite(cx) && Number.isFinite(cy) && meta?.occluders) {
    const imageLeft = cx - meta.width * unit / 2;
    const imageTop = cy - meta.height * unit / 2;
    for (const triangle of meta.occluders) {
      if (triangle.length !== 9 || !triangle.every(Number.isFinite)) continue;
      for (let i = 0; i < 9; i += 3) {
        const x = imageLeft + triangle[i] * unit;
        const h = (triangle[i + 2] - (meta.groundReceiverHeight ?? 0)) * unit;
        // Projected y = Z * sin(pitch) - h * cos(pitch). Store Z * sin(pitch).
        const y = imageTop + triangle[i + 1] * unit + h * pitchCos;
        vertices.push(x, y, h);
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
        low = Math.min(low, h);
        high = Math.max(high, h);
      }
    }
  }
  return { cx, cy, unit, meta, revision, vertices: Float32Array.from(vertices), left, right, top, bottom, low, high };
}

function clipPolygon(input, output, count, a, b, c, offset = 0) {
  if (count === 0) return 0;
  let next = 0;
  let prev = (count - 1) * 3;
  let prevDistance = input[prev] * a + input[prev + 1] * b + input[prev + 2] * c + offset;
  for (let i = 0; i < count * 3; i += 3) {
    const distance = input[i] * a + input[i + 1] * b + input[i + 2] * c + offset;
    if ((distance >= 0) !== (prevDistance >= 0)) {
      const t = prevDistance / (prevDistance - distance);
      for (let axis = 0; axis < 3; axis++) {
        output[next++] = input[prev + axis] + t * (input[i + axis] - input[prev + axis]);
      }
    }
    if (distance >= 0) {
      output[next++] = input[i];
      output[next++] = input[i + 1];
      output[next++] = input[i + 2];
    }
    prev = i;
    prevDistance = distance;
  }
  return next / 3;
}

function appendPolygon(path, projected, count) {
  // Match winding so nonzero fill unions the shadow across adjacent solids.
  let area = 0;
  for (let j = 0; j < count * 3; j += 3) {
    const prev = j === 0 ? (count - 1) * 3 : j - 3;
    area += projected[prev] * projected[j + 1] - projected[prev + 1] * projected[j];
  }
  if (Math.abs(area) < projectionEpsilon) return false;
  path.moveTo(projected[0], projected[1]);
  for (let j = 1; j < count; j++) {
    const i = (area > 0 ? j : count - j) * 3;
    path.lineTo(projected[i], projected[i + 1]);
  }
  path.closePath();
  return true;
}

function appendDaylightShadow(path, { vertices, low }, elevation, scratch, slope) {
  const [world, surface] = scratch;
  let appended = false;
  const floorY = elevation * pitchCos;
  const needsClip = low < elevation;
  const points = needsClip ? world : vertices;
  for (let i = 0; i < vertices.length; i += 9) {
    const count = needsClip ? clipPolygon(vertices.subarray(i, i + 9), world, 3, 0, 0, 1, -elevation) : 3;
    if (count < 3) continue;
    const base = needsClip ? 0 : i;
    for (let j = 0; j < count * 3; j += 3) {
      const elevationAboveFloor = points[base + j + 2] - elevation;
      surface[j] = points[base + j] + elevationAboveFloor * slope.x;
      surface[j + 1] = (points[base + j + 1] - floorY + elevationAboveFloor * slope.y) / pitchSin;
    }
    if (appendPolygon(path, surface, count)) appended = true;
  }
  return appended;
}

function appendShadow(path, vertices, lightX, lightY, lightHeight, receiver, bounds, scratch) {
  const elevation = receiver.elevation;
  const drop = lightHeight - elevation;
  const receiverY = lightY - elevation * pitchCos;
  const [a, b] = scratch;
  let appended = false;
  for (let i = 0; i < vertices.length; i += 9) {
    // Project light → caster → receiver. Keep the projected points homogeneous
    // while clipping so triangles crossing the light's elevation stay bounded.
    for (let j = 0; j < 9; j += 3) {
      a[j] = (vertices[i + j] - lightX) * drop;
      a[j + 1] = (vertices[i + j + 1] - lightY) * drop;
      a[j + 2] = lightHeight - vertices[i + j + 2];
    }
    let n = clipPolygon(a, b, 3, 0, 0, 1, -projectionEpsilon);
    n = clipPolygon(b, a, n, 0, 0, -1, drop);
    n = clipPolygon(a, b, n, 1, 0, lightX - bounds.left);
    n = clipPolygon(b, a, n, -1, 0, bounds.right - lightX);
    n = clipPolygon(a, b, n, 0, 1, receiverY - bounds.top);
    n = clipPolygon(b, a, n, 0, -1, bounds.bottom - receiverY);
    if (n < 3) continue;

    for (let j = 0; j < n * 3; j += 3) {
      b[j] = lightX + a[j] / a[j + 2];
      b[j + 1] = (receiverY + a[j + 1] / a[j + 2]) / pitchSin;
    }
    if (appendPolygon(path, b, n)) appended = true;
  }
  return appended;
}

function receiverBounds(receiver, x, y, lightHeight, radius) {
  const drop = lightHeight - receiver.elevation;
  if (drop <= projectionEpsilon || drop >= radius) return null;
  const reach = Math.sqrt(radius * radius - drop * drop);
  const receiverY = y - receiver.elevation * pitchCos;
  const left = Math.max(receiver.left, x - reach);
  const right = Math.min(receiver.right, x + reach);
  const top = Math.max(receiver.top, receiverY - reach * pitchSin);
  const bottom = Math.min(receiver.bottom, receiverY + reach * pitchSin);
  return right > left && bottom > top ? { left, right, top, bottom, reach } : null;
}

function groundFalloff(context, receiver, x, y, lightHeight, radius, reach) {
  const drop = lightHeight - receiver.elevation;
  const centerZ = (y - receiver.elevation * pitchCos) / pitchSin;
  const falloff = context.createRadialGradient(x, centerZ, 0, x, centerZ, reach);
  const normalizedHeight = drop / radius;
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const distanceSquared = normalizedHeight ** 2 + (t * reach / radius) ** 2;
    const irradiance = Math.max(0, 1 - distanceSquared) ** 2 * normalizedHeight / Math.sqrt(distanceSquared);
    falloff.addColorStop(t, `rgba(255,255,255,${irradiance})`);
  }
  return falloff;
}

function pointShadow(casters, receiver, bounds, x, y, lightHeight, scratch) {
  const path = new Path2D();
  let hasShadow = false;
  for (const caster of casters) {
    if (caster.high < receiver.elevation || caster.low >= lightHeight) continue;
    const dx = Math.max(caster.left - x, x - caster.right, 0);
    const dz = Math.max(caster.top - y, y - caster.bottom, 0) / pitchSin;
    if (dx * dx + dz * dz >= bounds.reach * bounds.reach) continue;
    if (appendShadow(path, caster.vertices, x, y, lightHeight, receiver, bounds, scratch)) hasShadow = true;
  }
  return hasShadow ? path : undefined;
}

function makeRaster(width, height) {
  const source = new CanvasSource({
    width, height, resolution: 1, transparent: true,
    alphaMode: 'premultiply-alpha-on-upload', scaleMode: 'linear',
  });
  return { source, texture: new Texture({ source }) };
}

function resetRaster(source, bounds) {
  const context = source.context2D;
  const scaleX = source.width / bounds.width;
  const scaleY = source.height / bounds.height;
  context.resetTransform();
  context.clearRect(0, 0, source.width, source.height);
  context.setTransform(scaleX, 0, 0, scaleY * pitchSin, -bounds.x * scaleX, -bounds.y * scaleY);
  return context;
}

// Conservative map-space box of every pixel a daylight-style projection of
// `caster` can paint. Clipped vertices are convex combinations of the
// caster's vertices, and the projection is affine in (x, y, h) for a fixed
// receiver and slope, so the box corners bound every projected point.
function expandShadowEnvelope(envelope, caster, receivers, slopes) {
  if (!caster.vertices.length) return true;
  const { left, right, top, bottom, low, high } = caster;
  for (const receiver of receivers) {
    const elevation = receiver.elevation;
    if (high < elevation) continue;
    const floorY = elevation * pitchCos;
    for (const slope of slopes) {
      for (const h of [low, high]) {
        const rise = h - elevation;
        const dx = rise * slope.x;
        const dy = rise * slope.y - floorY;
        const box = [left + dx, right + dx, top + dy, bottom + dy];
        if (!box.every(Number.isFinite)) return false;
        envelope.left = Math.min(envelope.left, box[0]);
        envelope.right = Math.max(envelope.right, box[1]);
        envelope.top = Math.min(envelope.top, box[2]);
        envelope.bottom = Math.max(envelope.bottom, box[3]);
      }
    }
  }
  return true;
}

// Raster pixel rectangle covering the shadows of casters present in only one
// of the two lists (added, removed, or re-prepared). Undefined when unbounded.
function changedRegion(source, bounds, previous, current, receivers, slopes) {
  const before = new Set(previous);
  const after = new Set(current);
  const envelope = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
  for (const caster of previous) {
    if (!after.has(caster) && !expandShadowEnvelope(envelope, caster, receivers, slopes)) return undefined;
  }
  for (const caster of current) {
    if (!before.has(caster) && !expandShadowEnvelope(envelope, caster, receivers, slopes)) return undefined;
  }
  if (!(envelope.right >= envelope.left && envelope.bottom >= envelope.top)) return { x: 0, y: 0, width: 0, height: 0 };
  if (![envelope.left, envelope.right, envelope.top, envelope.bottom].every(Number.isFinite)) return undefined;
  const scaleX = source.width / bounds.width;
  const scaleY = source.height / bounds.height;
  // One extra pixel absorbs Float32 vertex rounding and edge coverage.
  const x0 = Math.max(0, Math.floor((envelope.left - bounds.x) * scaleX) - 1);
  const x1 = Math.min(source.width, Math.ceil((envelope.right - bounds.x) * scaleX) + 1);
  const y0 = Math.max(0, Math.floor((envelope.top - bounds.y) * scaleY) - 1);
  const y1 = Math.min(source.height, Math.ceil((envelope.bottom - bounds.y) * scaleY) + 1);
  return { x: x0, y: y0, width: Math.max(0, x1 - x0), height: Math.max(0, y1 - y0) };
}

// Clear and repaint only `region` (raster pixels) with the full-raster transform.
function repaintRegion(source, bounds, region, paint) {
  const context = source.context2D;
  context.resetTransform();
  context.save();
  const clip = new Path2D();
  clip.rect(region.x, region.y, region.width, region.height);
  context.clip(clip);
  context.clearRect(region.x, region.y, region.width, region.height);
  const scaleX = source.width / bounds.width;
  const scaleY = source.height / bounds.height;
  context.setTransform(scaleX, 0, 0, scaleY * pitchSin, -bounds.x * scaleX, -bounds.y * scaleY);
  try {
    return paint(context);
  } finally {
    context.restore();
  }
}

function placeRaster(sprite, raster, { x, y, width, height }) {
  sprite.texture = raster.texture;
  sprite.position.set(x, y);
  sprite.width = width;
  sprite.height = height;
  sprite.visible = true;
}

function paintDaylight(context, casters, receivers, scratch, slope) {
  let hasShadow = false;
  context.fillStyle = '#fff';
  for (const receiver of receivers) {
    const path = new Path2D();
    let painted = false;
    for (const caster of casters) {
      if (caster.high < receiver.elevation) continue;
      if (appendDaylightShadow(path, caster, receiver.elevation, scratch, slope)) painted = true;
    }
    if (!painted) continue;

    context.save();
    context.clip(receiver.clip, 'evenodd');
    context.fill(path);
    context.restore();
    hasShadow = true;
  }
  return hasShadow;
}

function paintSkyOcclusion(context, casters, receivers, scratch) {
  context.save();
  // Each sample unions all casters. Steeper rays contribute more to the contact shadow.
  context.globalCompositeOperation = 'lighter';
  let painted = false;
  for (const slope of skyProjections) {
    context.globalAlpha = slope.weight;
    if (paintDaylight(context, casters, receivers, scratch, slope)) painted = true;
  }
  context.restore();
  return painted;
}

function paintPoint(mask, diffuse, casters, receivers, bounds, light, scratch) {
  let hasShadow = false;
  mask.fillStyle = '#fff';
  const { x, y, height, radius } = light;
  for (let i = 0; i < receivers.length; i++) {
    if (!bounds[i]) continue;
    const receiver = receivers[i];
    const shadow = pointShadow(casters, receiver, bounds[i], x, y, height, scratch);

    diffuse.save();
    diffuse.clip(receiver.clip, 'evenodd');
    diffuse.fillStyle = groundFalloff(diffuse, receiver, x, y, height, radius, bounds[i].reach);
    diffuse.fillRect(receiver.left, receiver.top / pitchSin,
      receiver.right - receiver.left, (receiver.bottom - receiver.top) / pitchSin);
    if (shadow) {
      // Remove the movable light's contribution wherever a caster interrupts it.
      diffuse.globalCompositeOperation = 'destination-out';
      diffuse.fillStyle = '#fff';
      diffuse.fill(shadow);
    }
    diffuse.restore();

    if (!shadow) continue;
    mask.save();
    mask.clip(receiver.clip, 'evenodd');
    mask.fill(shadow);
    mask.restore();
    hasShadow = true;
  }
  return hasShadow;
}

function updateCasters(cache, active, instances) {
  let dirty = active.length !== instances.length;
  active.length = instances.length;
  for (let i = 0; i < instances.length; i++) {
    const instance = instances[i];
    let caster = cache.get(instance);
    if (!caster || caster.meta !== instance.meta || caster.cx !== instance.cx || caster.cy !== instance.cy
      || caster.unit !== instance.unit || caster.revision !== instance.revision) {
      caster = prepareCaster(instance);
      cache.set(instance, caster);
    }
    if (active[i] !== caster) {
      active[i] = caster;
      dirty = true;
    }
  }
  return dirty;
}

// Region polygons and holes use map coordinates. Elevation uses physical map units.
// Moving parts can cast from the point light without invalidating the estate-wide daylight mask.
export function mountEstateGroundLight(layer, width, height, regions) {
  const skyOcclusion = layer.addChild(new Sprite({
    label: 'estate-sky-occlusion', visible: false, alpha: 0, eventMode: 'none', tint: 0x000000,
  }));
  const sunShadow = layer.addChild(new Sprite({
    label: 'estate-daylight-shadows', visible: false, eventMode: 'none', blendMode: 'multiply', tint: groundSunTint,
  }));
  const pointDiffuse = layer.addChild(new Sprite({
    label: 'estate-point-light-diffuse', visible: false, eventMode: 'none', blendMode: 'screen',
  }));
  const receivers = prepareReceivers(width, height, regions);
  const mapBounds = { x: 0, y: 0, width, height };
  const daylightResolution = Math.min(1, 512 / width);
  // Linear sampling smooths the discrete sky samples across map pixels.
  const skyResolution = Math.min(1, 192 / width);
  const pointResolution = Math.min(1, maxTextureSide / width);
  const pointWidth = Math.max(1, Math.ceil(width * pointResolution));
  const pointHeight = Math.max(1, Math.ceil(Math.min(height, width) * pointResolution));
  // A clipped triangle can gain one vertex per clipping plane.
  const scratch = [new Float64Array(9 * 3), new Float64Array(9 * 3)];
  const cache = new WeakMap();
  const daylightCasters = [];
  const pointCasters = [];
  const masks = { daylight: undefined, point: undefined };
  const pointTint = new Color();
  const daylightTint = new Color();
  let daylightRaster, skyRaster, pointRaster, diffuseRaster, lastPoint;
  let sunProjection = staticSunProjection;
  let daylightDirty = false;
  let daylightStyleDirty = false;
  let skyDirty = false;
  let hasSkyOcclusion = false;
  // Caster lists (and sun projection) the raster pixels currently hold.
  // Undefined when the raster was not repainted for the latest caster set.
  let daylightPainted, skyPaintedCasters;

  return {
    setDaylight(day, castGroundShadows = true) {
      if (sunShadow.destroyed) return false;
      let projection = castGroundShadows ? staticSunProjection : undefined;
      let alpha = castGroundShadows ? 1 : 0;
      let tint = groundSunTint;
      const skyAlpha = day && castGroundShadows ? skyOcclusionOpacity(day) : 0;
      if (day) {
        const up = day.direction[1];
        // The tint already fades with direct irradiance as the sun approaches the horizon.
        alpha = castGroundShadows && up > projectionEpsilon && day.strength > projectionEpsilon ? 1 : 0;
        projection = alpha > 0 ? daylightProjection(day.direction) : undefined;
        if (projection) {
          tint = daylightTint.setValue(day.sky.map((sky, channel) => {
            const ambient = Math.max(projectionEpsilon, sky);
            const direct = day.radiance[channel] * day.strength * up;
            return linearToSrgb(ambient / (ambient + direct));
          })).toNumber();
        }
      }

      const geometryChanged = sunProjection?.x !== projection?.x || sunProjection?.y !== projection?.y;
      const styleChanged = sunShadow.alpha !== alpha || sunShadow.tint !== tint || skyOcclusion.alpha !== skyAlpha;
      if (geometryChanged) {
        sunProjection = projection;
        daylightDirty = true;
      }
      if (styleChanged) {
        sunShadow.alpha = alpha;
        sunShadow.tint = tint;
        skyOcclusion.alpha = skyAlpha;
        daylightStyleDirty = true;
      }
      return geometryChanged || styleChanged;
    },
    update(light, instances, viewport, staticInstances = instances) {
      if (sunShadow.destroyed) return false;
      const changedCasters = updateCasters(cache, daylightCasters, staticInstances);
      const daylightChanged = changedCasters || daylightDirty || daylightStyleDirty;
      skyDirty ||= changedCasters;
      if (skyDirty && skyOcclusion.alpha > 0) {
        hasSkyOcclusion = false;
        if (daylightCasters.length) {
          skyRaster ??= makeRaster(Math.ceil(width * skyResolution), Math.ceil(height * skyResolution));
          const source = skyRaster.source;
          const region = skyPaintedCasters
            && changedRegion(source, mapBounds, skyPaintedCasters, daylightCasters, receivers, skyProjections);
          const paint = (context) => paintSkyOcclusion(context, daylightCasters, receivers, scratch);
          hasSkyOcclusion = region ? repaintRegion(source, mapBounds, region, paint) : paint(resetRaster(source, mapBounds));
          skyPaintedCasters = daylightCasters.slice();
          if (hasSkyOcclusion) {
            source.update();
            placeRaster(skyOcclusion, skyRaster, mapBounds);
          }
        } else {
          skyPaintedCasters = undefined;
        }
        skyDirty = false;
      } else if (skyDirty) {
        // Changes skipped while the sky layer is hidden repaint the whole raster.
        skyPaintedCasters = undefined;
      }
      skyOcclusion.visible = hasSkyOcclusion && skyOcclusion.alpha > 0;
      if (changedCasters || daylightDirty) {
        let painted = false;
        if (sunProjection && daylightCasters.length) {
          daylightRaster ??= makeRaster(Math.ceil(width * daylightResolution), Math.ceil(height * daylightResolution));
          const source = daylightRaster.source;
          const projection = sunProjection;
          const region = !daylightDirty && daylightPainted
            && daylightPainted.projection.x === projection.x && daylightPainted.projection.y === projection.y
            && changedRegion(source, mapBounds, daylightPainted.casters, daylightCasters, receivers, [projection]);
          const paint = (context) => paintDaylight(context, daylightCasters, receivers, scratch, projection);
          painted = region ? repaintRegion(source, mapBounds, region, paint) : paint(resetRaster(source, mapBounds));
          daylightPainted = { projection, casters: daylightCasters.slice() };
          if (painted) {
            source.update();
            placeRaster(sunShadow, daylightRaster, mapBounds);
            masks.daylight = { texture: daylightRaster.texture, ...mapBounds };
          }
        } else {
          daylightPainted = undefined;
        }
        if (!painted) {
          sunShadow.visible = false;
          masks.daylight = undefined;
        }
      }
      daylightDirty = false;
      daylightStyleDirty = false;

      const { x, y, height: pointHeightInWorld, radius, intensity = 1 } = light ?? {};
      if (![x, y, pointHeightInWorld, radius, intensity].every(Number.isFinite) || radius <= 0 || intensity <= 0) {
        const changed = pointDiffuse.visible || Boolean(masks.point);
        pointDiffuse.visible = false;
        masks.point = undefined;
        lastPoint = undefined;
        return daylightChanged || changed;
      }

      // Half-map-pixel steps suppress uploads from subpixel pointer noise.
      const point = { x: Math.round(x * 2) / 2, y: Math.round(y * 2) / 2,
        height: Math.round(pointHeightInWorld * 2) / 2, radius: Math.round(radius * 2) / 2 };
      const top = viewport?.top ?? 0;
      const bottom = top + (viewport?.height ?? height);
      const bounds = receivers.map((receiver) => receiverBounds(receiver, point.x, point.y, point.height, point.radius));
      if (!bounds.some((box) => box && box.bottom > top && box.top < bottom)) {
        const changed = pointDiffuse.visible || Boolean(masks.point);
        pointDiffuse.visible = false;
        masks.point = undefined;
        lastPoint = undefined;
        return daylightChanged || changed;
      }

      const castersChanged = updateCasters(cache, pointCasters, instances);
      const moved = !lastPoint || lastPoint.x !== point.x || lastPoint.y !== point.y
        || lastPoint.height !== point.height || lastPoint.radius !== point.radius;
      if (moved || castersChanged) {
        lastPoint = point;
        const active = bounds.filter(Boolean);
        const x = Math.min(...active.map((box) => box.left));
        const y = Math.min(...active.map((box) => box.top));
        const rasterBounds = {
          x, y, width: Math.max(...active.map((box) => box.right)) - x,
          height: Math.max(...active.map((box) => box.bottom)) - y,
        };
        pointRaster ??= makeRaster(pointWidth, pointHeight);
        diffuseRaster ??= makeRaster(pointWidth, pointHeight);
        const mask = resetRaster(pointRaster.source, rasterBounds);
        const diffuse = resetRaster(diffuseRaster.source, rasterBounds);
        if (paintPoint(mask, diffuse, pointCasters, receivers, bounds, point, scratch)) {
          pointRaster.source.update();
          masks.point = { texture: pointRaster.texture, ...rasterBounds };
        } else {
          masks.point = undefined;
        }
        diffuseRaster.source.update();
        placeRaster(pointDiffuse, diffuseRaster, rasterBounds);
      }

      const color = light.color ?? defaultEstatePointColor;
      const tint = pointTint.setValue(color.map(linearToSrgb)).toNumber();
      const alpha = 0.24 * Math.min(1, intensity);
      const styleChanged = pointDiffuse.tint !== tint || pointDiffuse.alpha !== alpha;
      if (styleChanged) {
        pointDiffuse.tint = tint;
        pointDiffuse.alpha = alpha;
      }
      return daylightChanged || moved || castersChanged || styleChanged;
    },
    getMask() { return masks; },
    destroy() {
      if (!skyOcclusion.destroyed) skyOcclusion.destroy();
      if (!sunShadow.destroyed) sunShadow.destroy();
      if (!pointDiffuse.destroyed) pointDiffuse.destroy();
      skyRaster?.texture.destroy(true);
      daylightRaster?.texture.destroy(true);
      pointRaster?.texture.destroy(true);
      diffuseRaster?.texture.destroy(true);
      masks.daylight = undefined;
      masks.point = undefined;
    },
  };
}

const triangleBudget = 256;

function triangleArea([a, b, c]) {
  const [x, y, z] = b.map((coordinate, axis) => coordinate - a[axis]);
  const [u, v, w] = c.map((coordinate, axis) => coordinate - a[axis]);
  return 0.5 * Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u);
}

export function selectEstateOccluders(groups) {
  const candidates = groups.map(triangles => ({
    triangles,
    area: triangles.reduce((area, triangle) => area + triangleArea(triangle), 0),
  })).filter(({ triangles, area }) => area >= 0.035 &&
    triangles.some(triangle => triangle.some(position => position[1] >= 0.22)));
  candidates.sort((a, b) => b.area - a.area);

  // Retain entire forms to keep projected silhouettes closed when a detail is omitted.
  const retained = [];
  for (const { triangles } of candidates) {
    if (retained.length + triangles.length <= triangleBudget) retained.push(...triangles);
  }
  return retained;
}

function estateProjection(camera, [width, height]) {
  const { yaw, pitch, dist, fov, target } = camera;
  const pixelsPerUnit = height / (2 * dist * Math.tan(fov / 2));
  const sinYaw = Math.sin(yaw);
  const cosYaw = Math.cos(yaw);
  const sinPitch = Math.sin(pitch);
  const cosPitch = Math.cos(pitch);

  function project(worldX, worldY, worldZ) {
    const x = worldX - target[0];
    const y = worldY - target[1];
    const z = worldZ - target[2];
    const right = x * cosYaw - z * sinYaw;
    const down = (x * sinYaw + z * cosYaw) * sinPitch - y * cosPitch;
    return [width / 2 + right * pixelsPerUnit, height / 2 + down * pixelsPerUnit,
      worldY * pixelsPerUnit];
  }
  return { pixelsPerUnit, project };
}

export function projectEstateOccluders({ occluders, groundHeight = 0 }, camera, canvas) {
  const [width, height] = canvas;
  const { pixelsPerUnit, project } = estateProjection(camera, canvas);
  return {
    width, height,
    groundReceiverHeight: groundHeight * pixelsPerUnit,
    occluders: selectEstateOccluders(occluders).map(triangle =>
      triangle.flatMap(point => project(...point).map(value => Math.round(value * 100) / 100))),
  };
}

export function projectEstateArtBounds(positions, camera, canvas, offsetY) {
  const { project } = estateProjection(camera, canvas);
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  for (let index = 0; index < positions.length; index += 3) {
    const [x, y] = project(positions[index], positions[index + 1], positions[index + 2]);
    left = Math.min(left, x);
    top = Math.min(top, y + offsetY);
    right = Math.max(right, x);
    bottom = Math.max(bottom, y + offsetY);
  }
  return [Math.floor(left), Math.floor(top), Math.ceil(right), Math.ceil(bottom)];
}

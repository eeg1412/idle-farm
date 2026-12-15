// Orthogonal stud grid in field coordinates, projected by the same two
// vanishing points as the crops. Invert that map at each texture sample so
// both the rim and the foot of every button follow the moulded plate.
export function paddyTiles(size, projection) {
  const { rowVanishingPoint: [rx,ry], columnVanishingPoint: [cx,cy],
    origin: [ox,oy], depthPerUnit: depth } = projection;
  const pitch = .38;
  const radius = .613 / 2;
  const fraction = n => n - Math.floor(n);
  const clamp = t => Math.max(0, Math.min(1,t));
  function point(x,y) {
    const determinant = (x-rx)*(y-cy) - (y-ry)*(x-cx);
    const u = ((ox-x)*(y-cy) - (oy-y)*(x-cx)) / (determinant*depth);
    const v = ((x-rx)*(oy-y) - (y-ry)*(ox-x)) / (determinant*depth);
    return [u/pitch, v/pitch, 1/(1+depth*(u+v))];
  }
  function sample(x,y) {
    const [u,v,scale] = point(x,y);
    const block = Math.floor(u/4) + 7*Math.floor(v/2);
    const seamX = 4*fraction(u/4), seamZ = 2*fraction(v/2);
    const seam = Math.min(seamX,4-seamX,seamZ,2-seamZ);
    const edge = clamp(1-Math.abs(seam-.076)/.038);
    const gap = clamp(1-seam/.043);
    const caustic = Math.abs(Math.sin(x*.087+y*.044)+Math.sin(y*.167+.86*Math.sin(x*.071)));
    const base = Math.sin(block*3.7)*.055 + .16*clamp(1-caustic*4) + .22*edge - .46*gap;
    const dx = fraction(u)-.5, dz = fraction(v)-.5;
    // Raised caps are sampled at the same field coordinate with a vertical
    // lift proportional to perspective. Join the two discs by their wall.
    const [topU,topV] = point(x,y+1.92*scale);
    const du = topU-u, dv = topV-v;
    const h = clamp(-(dx*du+dz*dv)/(du*du+dv*dv));
    const wall = Math.hypot(dx+h*du,dz+h*dv) <= radius;
    const top = Math.hypot(dx+du,dz+dv);
    let light = base;
    if (top <= radius) {
      const sun = clamp(.45-(dx+du)*1.9-(dz+dv)*1.35);
      light += .07 + sun*.11 + (.25+sun*.71)*clamp(1-Math.abs(top-.272)/.038);
    } else if (wall) {
      light += -.28 + .44*clamp(1-Math.abs(dx-dz+.245)/.085);
    } else {
      light -= .12*clamp(1-Math.abs(Math.hypot(dx,dz)-radius)/.086);
    }
    return [clamp(.055+.98*light),clamp(.69+.22*y/size+.61*light),clamp(.88+.38*light)];
  }
  const pixels = Buffer.alloc(size*size*4);
  for (let y=0;y<size;y++) for (let x=0;x<size;x++) {
    const color=[0,0,0];
    for (const tx of [.25,.75]) for (const ty of [.25,.75]) {
      const rgb = sample(x+tx,y+ty);
      for (let c=0;c<3;c++) color[c]+=rgb[c];
    }
    const index = 4*(y*size+x);
    for (let c=0;c<3;c++) pixels[index+c]=Math.round(color[c]*255/4);
    pixels[index+3]=255;
  }
  return pixels;
}

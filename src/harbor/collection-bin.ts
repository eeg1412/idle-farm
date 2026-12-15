import type { Line } from './line-parts'

export function collectionBin(line: Line, x: number, y: number, z: number, trim: number) {
  const k = line.base
  const oak = 0xe89f50, chestnut = 0x99502b, lining = 0x77402a

  // The deep sole covers the ground studs under the field and ranch bins.
  k.box(x, y, z, 1.82, .24, 1.58, chestnut)
  k.box(x, y + .23, z, 1.58, .04, 1.34, 0x502d24)
  for (const s of [-1, 1]) {
    // Dark inner faces, honey-coloured planks and a continuous open rim.
    k.box(x, y + .23, z + s * .71, 1.78, .51, .14, lining)
    k.box(x + s * .83, y + .23, z, .14, .51, 1.3, lining)
    k.box(x, y + .26, z + s * .77, 1.56, .42, .08, oak)
    k.box(x + s * .89, y + .26, z, .08, .42, 1.32, oak)
    k.box(x, y + .73, z + s * .74, 1.9, .2, .18, trim)
    k.box(x + s * .86, y + .73, z, .18, .2, 1.3, trim)
    for (const t of [-1, 1]) {
      const px = x + s * .84, pz = z + t * .72
      k.box(px, y, pz, .22, .74, .22, chestnut)
      k.cyl(px, y + .92, pz, .085, .06, 0xffc454)
    }
  }

  // Centre the billboard inside the rim so the nearest rail masks its foot
  // even when the camera turns to face a short side.
  if (line.id) line.icon(line.id, x, y + .84, z, 1.56).center.set(.5, .5)
}

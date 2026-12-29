import type { Kit } from '../../bricks'
import { disc, sides } from '../parts'

// 1. Tilted pastoral straw hat with dual woven brim, tapered crown, olive ribbons & 6-petal daisy
// Directly aligned with field-female.ts hat craft.
function headwearF1StrawHat(head: Kit) {
  const straw = 0xf0be75
  const strawLight = 0xffd896
  const strawShade = 0xc9924c
  const leaf = 0x515e2b
  const olive = 0x83843e
  const white = 0xfff9ed
  const gold = 0xe8b24c

  const tilt = 0.11
  const lift = -0.05
  // Dual-layer woven brim (lower shade + upper warm straw)
  head.cyl(0, 2.715, 0, 0.94, 0.068, strawShade, 0.90, tilt, lift)
  head.cyl(-0.005, 2.755, -0.003, 0.925, 0.088, strawLight, 0.65, tilt, lift)
  // Tapered multi-tier crown enclosing compressed hair & head top along the same tilt axis
  head.cyl(-0.012, 2.66, -0.006, 0.635, 0.42, straw, 0.505, tilt, lift)
  head.cyl(-0.048, 3.04, -0.022, 0.515, 0.13, strawLight, 0.34, tilt, lift)
  // Olive-green ribbon band
  head.cyl(-0.018, 2.80, -0.009, 0.638, 0.125, leaf, 0.592, tilt, lift)

  // Flowing left-side ribbons hanging behind the temple
  head.flat(-0.67, 2.34, -0.04, 0.085, 0.44, 0.06, leaf, -0.24)
  head.flat(-0.63, 2.41, 0.064, 0.088, 0.38, 0.062, olive, -0.12)
  // Botanical leaf cluster cradling the daisy
  head.box(-0.56, 2.78, 0.33, 0.145, 0.40, 0.12, leaf, 0.90)
  head.box(-0.46, 2.84, 0.29, 0.13, 0.35, 0.135, olive, 0.28)
  head.box(-0.31, 2.86, 0.41, 0.135, 0.28, 0.105, leaf, -0.82)

  // Signature 6-petal white daisy + golden disc center (matching field-female.ts)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    head.box(
      -0.435 - 0.105 * Math.sin(a),
      2.87 + 0.105 * Math.cos(a),
      0.45,
      0.094,
      0.178,
      0.088,
      white,
      a,
    )
  }
  disc(head, -0.435, 2.96, 0.502, 0.072, gold, 0.075)
}

// 2. Harvest floral wreath with golden wheat ring, angled leaves & disc cornflowers
function headwearF2FloralWreath(head: Kit) {
  const wheat = 0xe3b154
  const wheatLight = 0xf7ce74
  const leaf = 0x5c8040
  const leafDark = 0x415f2b
  const cornflower = 0x4f74c7
  const cornflowerLight = 0x87a8eb
  const gold = 0xf5c84c

  const count = 12
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2
    const r = 0.645
    const x = Math.sin(a) * r
    const z = -0.012 + Math.cos(a) * r
    const y = 2.85 + Math.cos(a) * 0.042 + Math.sin(a) * 0.024
    // Woven wheat base segment
    head.box(x, y, z, 0.21, 0.078, 0.082, i % 2 === 0 ? wheat : wheatLight, 0.18, 0, a)
    // Projecting botanical leaves
    head.flat(
      Math.sin(a + 0.15) * (r + 0.035),
      y + 0.032,
      -0.012 + Math.cos(a + 0.15) * (r + 0.035),
      0.14,
      0.058,
      0.04,
      i % 2 === 0 ? leaf : leafDark,
      0.46,
      0,
      a,
    )
    if (i % 3 === 0) {
      // Sculpted mini cornflower blossom
      const fx = Math.sin(a) * (r + 0.046)
      const fz = -0.012 + Math.cos(a) * (r + 0.046)
      head.box(fx, y + 0.01, fz, 0.118, 0.118, 0.055, cornflower, 0.785, 0, a)
      head.box(fx, y + 0.01, fz, 0.118, 0.118, 0.066, cornflowerLight, 0, 0, a)
      head.box(
        Math.sin(a) * (r + 0.074),
        y + 0.04,
        -0.012 + Math.cos(a) * (r + 0.074),
        0.048,
        0.048,
        0.035,
        gold,
        0,
        0,
        a,
      )
    } else if (i % 3 === 1) {
      head.box(
        Math.sin(a) * (r + 0.044),
        y + 0.03,
        -0.012 + Math.cos(a) * (r + 0.044),
        0.076,
        0.076,
        0.055,
        gold,
        0.4,
        0,
        a,
      )
    }
  }
}

// 3. Peach-and-cream gingham headband with perky sculpted side bow
function headwearF3GinghamBow(head: Kit) {
  const peach = 0xe88b56
  const peachDark = 0xcc6a38
  const cream = 0xfff3e2

  const segments = 9
  for (let i = 0; i < segments; i++) {
    const t = (i / (segments - 1)) * 2 - 1
    const ang = t * 1.38
    const x = Math.sin(ang) * 0.665
    const cy = 2.61 + Math.cos(ang) * 0.605
    const z = 0.11 + Math.cos(ang) * 0.075
    head.box(x, cy - 0.036, z, 0.18, 0.074, 0.155, i % 2 === 0 ? peach : cream, -ang)
    head.flat(x, cy - 0.024, z + 0.084, 0.070, 0.048, 0.026, i % 2 === 0 ? cream : peachDark, -ang)
  }

  // Layered sculptural bow perched on upper left of the headband
  head.box(-0.38, 3.12, 0.20, 0.27, 0.175, 0.11, peach, 0.36, 0, -0.26)
  head.box(-0.10, 3.16, 0.24, 0.27, 0.175, 0.11, peach, -0.26, 0, -0.18)
  head.flat(-0.38, 3.165, 0.266, 0.10, 0.08, 0.028, cream, 0.36, 0, -0.26)
  head.flat(-0.10, 3.205, 0.306, 0.10, 0.08, 0.028, cream, -0.26, 0, -0.18)
  head.box(-0.24, 3.14, 0.24, 0.11, 0.12, 0.13, peachDark, 0.06, 0, -0.22)
  disc(head, -0.24, 3.20, 0.31, 0.036, cream, 0.028)
}

// 4. Soft cream lace bonnet with rounded multi-tier crown, scalloped lace brim & sage ribbon bow
function headwearF4LaceBonnet(head: Kit) {
  const cream = 0xfaf2e4
  const lace = 0xffffff
  const shade = 0xe3d4be
  const sage = 0x739260
  const sageDark = 0x547044

  // Rounded back-tilted bonnet crown enclosing compressed hair & 10-sided skin head top (y = 2.846)
  const rx = 0.06
  head.cyl(0, 2.63, -0.015, 0.655, 0.38, cream, 0.595, 0, rx)
  head.cyl(0, 2.98, -0.005, 0.600, 0.14, cream, 0.415, 0, rx)
  head.cyl(0, 3.10, 0.005, 0.420, 0.065, lace, 0.24, 0, rx)
  head.box(0, 2.24, -0.4425, 0.94, 0.44, 0.305, shade)

  // Scalloped ruffled front lace brim arching gracefully over forehead & cheeks
  const ruffles = 11
  for (let i = 0; i < ruffles; i++) {
    const t = (i / (ruffles - 1)) * 2 - 1
    const ang = t * 1.44
    const r = 0.675
    const x = Math.sin(ang) * r
    const y = 2.47 + Math.cos(ang) * 0.54
    const z = 0.24 + Math.cos(ang) * 0.23
    head.box(x, y, z, 0.19, 0.10, 0.22, i % 2 === 0 ? lace : cream, -ang, 0.18)
  }

  // Sage satin ribbon arch behind the lace ruffle
  for (let i = 0; i < 7; i++) {
    const t = (i / 6) * 2 - 1
    const ang = t * 1.32
    const r = 0.658
    const x = Math.sin(ang) * r
    const y = 2.51 + Math.cos(ang) * 0.52
    const z = 0.07 + Math.cos(ang) * 0.12
    head.box(x, y, z, 0.20, 0.08, 0.105, sage, -ang)
  }

  // Side sage bow + flowing ties
  head.box(-0.65, 2.58, 0.16, 0.23, 0.14, 0.105, sage, -0.24, 0, -0.48)
  head.flat(-0.67, 2.61, 0.22, 0.08, 0.08, 0.048, sageDark, -0.24, 0, -0.48)
  head.flat(-0.62, 2.02, 0.22, 0.075, 0.54, 0.044, sage, 0.14, 0, -0.46)
  head.flat(-0.54, 2.06, 0.26, 0.07, 0.48, 0.044, sageDark, -0.10, 0, -0.44)
  head.flat(0.58, 2.08, 0.24, 0.07, 0.46, 0.044, sage, -0.12, 0, 0.44)
}

// 5. Twin golden hairpins with glossy disc cherries and tiny leaves
function headwearF5CherryClips(head: Kit) {
  const gold = 0xe8b84c
  const cherry = 0xc92434
  const cherryLight = 0xff6e7a
  const leaf = 0x4d8c42

  const clips = [
    { y: 2.60, z: 0.40, rz: 0.28 },
    { y: 2.46, z: 0.42, rz: 0.16 },
  ]
  for (const clip of clips) {
    head.flat(-0.53, clip.y, clip.z, 0.22, 0.032, 0.042, gold, clip.rz, 0, -0.78)
    // Twin glossy round cherry berries using disc()
    disc(head, -0.485, clip.y + 0.01, clip.z + 0.068, 0.044, cherry, 0.05)
    disc(head, -0.43, clip.y - 0.024, clip.z + 0.084, 0.040, cherry, 0.048)
    disc(head, -0.475, clip.y + 0.025, clip.z + 0.098, 0.015, cherryLight, 0.014)
    disc(head, -0.42, clip.y - 0.011, clip.z + 0.112, 0.014, cherryLight, 0.014)
    head.flat(-0.46, clip.y + 0.046, clip.z + 0.064, 0.082, 0.034, 0.032, leaf, -0.36, 0, -0.5)
  }
}

// 6. Tilted woven cowboy straw hat with curled side wings & brass-buckled leather band
// Aligned with field-male.ts tilted multi-layer straw hat craft.
function headwearM2CowboyStraw(head: Kit) {
  const straw = 0xe4b26b
  const strawLight = 0xf7cf8a
  const strawShade = 0xb97c42
  const leather = 0x613926
  const buckle = 0xe6b650

  const tilt = 0.08
  const lift = -0.06
  // Dual-layer tilted woven brim + curved upturned cowboy wings
  head.cyl(0, 2.71, 0, 0.92, 0.07, strawShade, 0.91, tilt, lift)
  head.cyl(-0.005, 2.755, -0.004, 0.905, 0.075, straw, 0.65, tilt, lift)
  for (const s of sides) {
    head.box(s * 0.80, 2.79 + s * 0.05, 0, 0.28, 0.075, 0.94, straw, s * 0.56 + tilt, lift)
    head.box(s * 0.82, 2.83 + s * 0.05, 0, 0.22, 0.055, 0.84, strawLight, s * 0.62 + tilt, lift)
  }
  head.box(0, 2.72, 0.76, 0.60, 0.065, 0.26, straw, tilt, 0.12 + lift)
  head.box(0, 2.72, -0.76, 0.60, 0.065, 0.26, straw, tilt, -0.14 + lift)

  // Tapered multi-stage cattleman crown enclosing compressed hair & head top
  head.cyl(-0.01, 2.66, -0.008, 0.638, 0.42, straw, 0.515, tilt, lift)
  head.cyl(-0.038, 3.04, -0.028, 0.52, 0.115, strawLight, 0.37, tilt, lift)
  // Subtle rounded top cattleman crown ridge
  for (const s of sides) {
    head.box(-0.04 + s * 0.17, 3.08, -0.03, 0.21, 0.10, 0.54, strawLight, -s * 0.16 + tilt, lift)
  }

  // Leather band + recessed brass buckle
  head.cyl(-0.016, 2.79, -0.012, 0.642, 0.12, leather, 0.602, tilt, lift)
  head.flat(-0.012, 2.81, 0.635, 0.17, 0.125, 0.048, buckle, tilt, lift)
  head.flat(-0.012, 2.835, 0.660, 0.09, 0.075, 0.024, leather, tilt, lift)
}

// 7. Relaxed tilted olive bucket hat with rounded tapered crown & enamel leaf pin
function headwearM3BucketHat(head: Kit) {
  const olive = 0x546742
  const oliveDark = 0x3b4a2d
  const oliveLight = 0x6f8557
  const gold = 0xe8bc54
  const leafPin = 0x9fc950

  const tilt = -0.06
  const lift = -0.04
  // Smooth downward-sloping bucket brim
  head.cyl(0, 2.62, 0, 0.87, 0.18, oliveDark, 0.63, tilt, lift)
  head.cyl(0.003, 2.65, -0.002, 0.86, 0.155, olive, 0.63, tilt, lift)
  // Softly rounded tapered bucket crown enclosing compressed hair & head top
  head.cyl(0.006, 2.66, -0.004, 0.652, 0.38, olive, 0.575, tilt, lift)
  head.cyl(0.026, 3.01, -0.017, 0.578, 0.105, oliveLight, 0.44, tilt, lift)
  // Stitched dark seam band
  head.cyl(0.010, 2.78, -0.007, 0.658, 0.065, oliveDark, 0.642, tilt, lift)

  // Enamel circular leaf badge on front-right crown
  disc(head, 0.25, 2.91, 0.565, 0.072, gold, 0.045)
  disc(head, 0.25, 2.91, 0.592, 0.048, leafPin, 0.025)
}

// 8. Vintage brass-rimmed aviation goggles resting cleanly on forehead hair
function headwearM4Goggles(head: Kit) {
  const strap = 0x5c3824
  const strapDark = 0x3f2518
  const brass = 0xdba549
  const brassDark = 0x9b6e29
  const lens = 0xf5cc76
  const glint = 0xfff9e8

  // Leather goggle strap hugging the fuller sculpted hair crown
  head.cyl(0, 2.73, -0.015, 0.662, 0.105, strap, 0.642)
  head.cyl(0, 2.766, -0.015, 0.666, 0.030, strapDark, 0.656)
  // Brass nose bridge linking the two cups
  head.box(0, 2.765, 0.642, 0.15, 0.062, 0.075, brassDark)

  for (const s of sides) {
    const gx = s * 0.23
    const gy = 2.802
    const gz = 0.636
    // Sculpted layered brass rims
    disc(head, gx, gy, gz, 0.152, brassDark, 0.102)
    disc(head, gx, gy, gz + 0.035, 0.143, brass, 0.064)
    // Warm amber lens disc + crisp glint
    disc(head, gx, gy, gz + 0.068, 0.108, lens, 0.032)
    disc(head, gx - s * 0.033, gy + 0.029, gz + 0.088, 0.025, glint, 0.016)
  }
}

// 9. Rounded tweed deerstalker with tilted domed crown, twin visors & knotted earflaps
function headwearM5Deerstalker(head: Kit) {
  const tweed = 0x926e4e
  const tweedLight = 0xb9946e
  const tweedDark = 0x674931
  const ribbon = 0x452b1c
  const gold = 0xe3b152

  const tilt = 0.05
  const lift = -0.04
  // Three-stage smoothly domed tweed crown enclosing compressed hair & head top
  head.cyl(0, 2.66, 0, 0.652, 0.28, tweed, 0.602, tilt, lift)
  head.cyl(-0.012, 2.91, -0.010, 0.605, 0.16, tweedLight, 0.46, tilt, lift)
  head.cyl(-0.020, 3.05, -0.016, 0.465, 0.095, tweed, 0.275, tilt, lift)
  // Dark plaid trim ring around crown base
  head.cyl(-0.005, 2.72, -0.004, 0.662, 0.065, tweedDark, 0.645, tilt, lift)

  // Signature twin rounded visors (front & back)
  head.cyl(0, 2.68, 0.44, 0.46, 0.062, tweedDark, 0.43, tilt, 0.20 + lift)
  head.cyl(0, 2.71, 0.43, 0.42, 0.048, tweedLight, 0.39, tilt, 0.20 + lift)
  head.cyl(0, 2.68, -0.44, 0.46, 0.062, tweedDark, 0.43, tilt, -0.20 + lift)
  head.cyl(0, 2.71, -0.43, 0.42, 0.048, tweedLight, 0.39, tilt, -0.20 + lift)

  // Folded-up side earflaps sweeping smoothly up to the top ribbon bow
  for (const s of sides) {
    head.box(s * 0.60, 2.72, 0, 0.105, 0.32, 0.42, tweedLight, -s * 0.28 + tilt, lift)
    head.flat(s * 0.645, 2.77, 0, 0.032, 0.22, 0.18, tweedDark, -s * 0.28 + tilt, lift)
    head.box(-0.02 + s * 0.17, 3.12, -0.02, 0.22, 0.075, 0.10, ribbon, s * 0.22 + tilt, lift)
  }
  head.cyl(-0.022, 3.12, -0.018, 0.075, 0.075, ribbon, 0.075, tilt, lift)
  head.cyl(-0.024, 3.18, -0.020, 0.042, 0.03, gold, 0.042, tilt, lift)
}

// 10. Open-crown strawberry pink lace KC headband with upper-left bow & red berry charms
function headwearF6StrawberryKc(head: Kit) {
  const pink = 0xf4a8be
  const pinkDeep = 0xe07b9a
  const lace = 0xffffff
  const laceTint = 0xffeef4
  const berry = 0xd43149
  const berryLight = 0xff7a8d
  const leaf = 0x5c9646

  const segments = 9
  for (let i = 0; i < segments; i++) {
    const t = (i / (segments - 1)) * 2 - 1
    const ang = t * 1.38
    const x = Math.sin(ang) * 0.665
    const cy = 2.61 + Math.cos(ang) * 0.605
    const z = 0.11 + Math.cos(ang) * 0.075
    head.box(x, cy - 0.036, z, 0.185, 0.076, 0.145, pink, -ang)
    head.box(
      x * 1.03,
      cy - 0.022,
      z + 0.088,
      0.155,
      0.088,
      0.040,
      i % 2 === 0 ? lace : laceTint,
      -ang,
      0.14,
    )
  }

  // Sculpted upper-left strawberry KC bow with white lace backing
  head.box(-0.43, 3.115, 0.155, 0.32, 0.215, 0.052, lace, 0.38, 0, -0.26)
  head.box(-0.09, 3.155, 0.205, 0.32, 0.215, 0.052, lace, -0.24, 0, -0.18)
  head.box(-0.42, 3.13, 0.195, 0.295, 0.195, 0.105, pink, 0.38, 0, -0.26)
  head.box(-0.10, 3.17, 0.245, 0.295, 0.195, 0.105, pink, -0.24, 0, -0.18)
  head.flat(-0.41, 3.17, 0.258, 0.155, 0.082, 0.028, pinkDeep, 0.38, 0, -0.26)
  head.flat(-0.11, 3.21, 0.308, 0.155, 0.082, 0.028, pinkDeep, -0.24, 0, -0.18)
  head.box(-0.26, 3.15, 0.245, 0.115, 0.125, 0.125, pinkDeep, 0.08, 0, -0.22)

  // Twin hanging red strawberry charms beneath the bow
  disc(head, -0.34, 3.04, 0.315, 0.050, berry, 0.052)
  disc(head, -0.33, 3.052, 0.344, 0.015, berryLight, 0.016)
  head.flat(-0.34, 3.08, 0.318, 0.072, 0.032, 0.034, leaf, 0.24)
  disc(head, -0.20, 3.01, 0.342, 0.046, berry, 0.050)
  disc(head, -0.19, 3.022, 0.369, 0.014, berryLight, 0.016)
  head.flat(-0.20, 3.048, 0.344, 0.068, 0.030, 0.032, leaf, -0.20)
}

// 11. Open-crown midnight velvet & white lace gothic rectangular headdress with side bows & streamers
function headwearF7GothicHeaddress(head: Kit) {
  const velvet = 0x252130
  const white = 0xfaf7fc
  const purple = 0x6f4396
  const purpleDark = 0x4b286b
  const silver = 0xdce0eb
  const silverLight = 0xf4f7ff

  const segments = 9
  for (let i = 0; i < segments; i++) {
    const t = (i / (segments - 1)) * 2 - 1
    const ang = t * 1.38
    const x = Math.sin(ang) * 0.67
    const cy = 2.61 + Math.cos(ang) * 0.608
    const z = 0.08 + Math.cos(ang) * 0.07
    head.box(x, cy - 0.036, z, 0.185, 0.078, 0.165, velvet, -ang)
    head.box(x * 1.025, cy - 0.025, z + 0.098, 0.165, 0.076, 0.040, white, -ang, 0.12)
    head.box(x * 1.025, cy - 0.028, z - 0.098, 0.165, 0.072, 0.038, white, -ang, -0.12)
  }

  for (const s of sides) {
    // Royal purple side bows + silver rose studs
    head.box(s * 0.68, 2.71, 0.14, 0.11, 0.18, 0.22, purple, -s * 0.24, 0, s * 0.22)
    head.box(s * 0.72, 2.74, 0.15, 0.08, 0.09, 0.095, purpleDark, -s * 0.24)
    disc(head, s * 0.68, 2.78, 0.245, 0.048, silver, 0.036)
    disc(head, s * 0.68, 2.78, 0.266, 0.024, silverLight, 0.020)
    // Flowing black-and-purple streamers behind the ears
    head.flat(s * 0.69, 2.02, -0.04, 0.068, 0.68, 0.036, purple, s * 0.14, 0.10, s * 0.28)
    head.flat(s * 0.65, 1.94, -0.14, 0.076, 0.76, 0.038, velvet, s * 0.20, 0.12, s * 0.34)
  }
}

// 12. Open-crown tilted burgundy rose mini top hat perched on upper left crown
function headwearF8RoseMinihat(head: Kit) {
  const burgundy = 0x7c2030
  const burgundyDark = 0x57121f
  const rose = 0xd6687e
  const roseLight = 0xf4a5b5
  const champagne = 0xf5e5c8
  const gold = 0xe3b352
  const leaf = 0x527a46

  const tilt = 0.34
  const lift = -0.06
  // Dual-layer brim with gold trim resting cleanly on the sculpted upper-left hair slope
  head.cyl(-0.36, 3.03, 0.08, 0.355, 0.042, burgundyDark, 0.345, tilt, lift)
  head.cyl(-0.365, 3.058, 0.082, 0.342, 0.036, gold, 0.315, tilt, lift)
  // Flared miniature top-hat crown + champagne ribbon band
  head.cyl(-0.425, 3.06, 0.072, 0.215, 0.36, burgundy, 0.245, tilt, lift)
  head.cyl(-0.482, 3.39, 0.062, 0.248, 0.034, burgundyDark, 0.235, tilt, lift)
  head.cyl(-0.39, 3.085, 0.078, 0.228, 0.088, champagne, 0.235, tilt, lift)
  head.cyl(-0.382, 3.072, 0.079, 0.232, 0.024, gold, 0.234, tilt, lift)

  // Rose cluster, foliage & champagne mini bow at the front-left brim
  head.flat(-0.52, 3.07, 0.25, 0.14, 0.055, 0.032, leaf, 0.52, 0, -0.45)
  head.flat(-0.34, 3.09, 0.28, 0.12, 0.050, 0.032, leaf, -0.32, 0, -0.25)
  head.box(-0.42, 3.08, 0.295, 0.13, 0.13, 0.072, rose, 0.45, 0, -0.25)
  head.box(-0.42, 3.09, 0.312, 0.10, 0.10, 0.065, roseLight, 0.05, 0, -0.25)
  disc(head, -0.42, 3.14, 0.352, 0.032, burgundy, 0.024)
  disc(head, -0.51, 3.11, 0.275, 0.044, roseLight, 0.044)
  disc(head, -0.51, 3.11, 0.300, 0.022, rose, 0.020)

  head.box(-0.56, 2.98, 0.25, 0.12, 0.075, 0.052, champagne, 0.36, 0, -0.42)
  head.flat(-0.57, 2.86, 0.24, 0.055, 0.16, 0.032, champagne, 0.18, 0, -0.45)
  head.flat(-0.49, 2.88, 0.27, 0.050, 0.14, 0.030, gold, -0.14, 0, -0.35)
}

// 13. Open-crown sky-blue double-layer upright Alice ribbon headband with centered gold watch disc
function headwearF9AliceRibbon(head: Kit) {
  const sky = 0x6ea6db
  const skyLight = 0x99c6ee
  const navy = 0x264374
  const white = 0xfafcff
  const gold = 0xebbc54
  const watchFace = 0xfff8e4

  const segments = 9
  for (let i = 0; i < segments; i++) {
    const t = (i / (segments - 1)) * 2 - 1
    const ang = t * 1.38
    const x = Math.sin(ang) * 0.665
    const cy = 2.61 + Math.cos(ang) * 0.605
    const z = 0.10 + Math.cos(ang) * 0.075
    head.box(x, cy - 0.036, z, 0.18, 0.072, 0.135, sky, -ang)
    head.flat(x, cy - 0.028, z + 0.074, 0.14, 0.040, 0.024, white, -ang)
  }

  // Upright double-layer Alice bow with white lace backing & navy inner loops
  for (const s of sides) {
    head.box(s * 0.24, 3.17, 0.14, 0.34, 0.27, 0.058, white, -s * 0.26, -0.06, -s * 0.16)
    head.box(s * 0.23, 3.18, 0.18, 0.31, 0.24, 0.095, sky, -s * 0.26, -0.06, -s * 0.16)
    head.flat(s * 0.21, 3.22, 0.236, 0.18, 0.12, 0.028, skyLight, -s * 0.26, -0.06, -s * 0.16)
    head.box(s * 0.15, 3.17, 0.228, 0.18, 0.13, 0.068, navy, -s * 0.14, 0, -s * 0.12)
    head.flat(s * 0.16, 3.07, 0.225, 0.11, 0.12, 0.042, sky, s * 0.32)
  }
  head.box(0, 3.18, 0.22, 0.13, 0.14, 0.115, navy)
  // Centered miniature golden pocket watch emblem
  head.box(0, 3.31, 0.278, 0.044, 0.042, 0.036, gold)
  disc(head, 0, 3.255, 0.292, 0.068, gold, 0.042)
  disc(head, 0, 3.255, 0.318, 0.048, watchFace, 0.022)
  disc(head, 0, 3.255, 0.332, 0.018, navy, 0.014)
}

// 14. Closed-crown tilted matcha beret with scalloped cream lace rim, gold ribbon & yellow blossom
function headwearF10MatchaBeret(head: Kit) {
  const matcha = 0x76aa82
  const matchaLight = 0x9ec9a6
  const matchaDark = 0x52805e
  const lace = 0xfff8e6
  const laceCream = 0xf5e8c8
  const gold = 0xe8bc52
  const flower = 0xffe07d
  const leaf = 0x568a4d

  // Snug base band & generously flared beret dome enclosing 10-sided head top (y = 2.846) & flat hair cap
  head.cyl(0, 2.62, -0.012, 0.648, 0.16, matchaDark, 0.662, -0.04, -0.03)
  head.cyl(0.01, 2.71, -0.012, 0.668, 0.24, matcha, 0.785, -0.08, -0.04)
  head.cyl(0.045, 2.91, -0.02, 0.795, 0.155, matchaLight, 0.72, -0.11, -0.05)
  head.cyl(0.068, 3.04, -0.028, 0.725, 0.11, matcha, 0.44, -0.11, -0.05)
  // Signature tiny beret stem at the tilted crown peak
  head.cyl(0.095, 3.135, -0.035, 0.052, 0.095, matchaDark, 0.042, -0.18, -0.06)

  // Scalloped cream lace trim lining the front & side beret rim (kept strictly above eyebrows)
  const scallops = 11
  for (let i = 0; i < scallops; i++) {
    const t = (i / (scallops - 1)) * 2 - 1
    const ang = t * 1.48
    const r = 0.665
    const x = Math.sin(ang) * r
    const z = -0.01 + Math.cos(ang) * r
    const y = 2.635 + Math.cos(ang) * 0.02 - x * 0.04
    head.box(x, y, z, 0.15, 0.068, 0.065, i % 2 === 0 ? lace : laceCream, 0.08, 0, ang)
  }

  // Left-side gold ribbon bow, flowing tails & cream-yellow blossom cluster
  head.box(-0.56, 2.68, 0.36, 0.14, 0.088, 0.058, gold, 0.44, 0, -0.78)
  head.box(-0.46, 2.75, 0.45, 0.14, 0.088, 0.058, gold, -0.24, 0, -0.68)
  head.flat(-0.59, 2.40, 0.35, 0.062, 0.28, 0.034, gold, 0.22, 0, -0.82)
  head.flat(-0.52, 2.44, 0.42, 0.055, 0.24, 0.032, matchaLight, -0.12, 0, -0.72)
  head.flat(-0.54, 2.78, 0.41, 0.13, 0.052, 0.032, leaf, 0.62, 0, -0.75)

  head.box(-0.49, 2.71, 0.454, 0.142, 0.142, 0.054, flower, 0.785, 0, -0.68)
  head.box(-0.49, 2.72, 0.470, 0.120, 0.120, 0.034, lace, 0, 0, -0.68)
  disc(head, -0.49, 2.78, 0.498, 0.034, gold, 0.028)
}

// 15. Open-crown cream lace headband with floppy plush rabbit ears, pink bow & tiny carrot charm
function headwearA1RabbitEars(head: Kit) {
  const cream = 0xfcf4e8
  const creamShade = 0xe8d9c5
  const lace = 0xfffaf2
  const innerPink = 0xf6b8c4
  const bow = 0xe8738c
  const bowDark = 0xc95570
  const carrot = 0xf28d35
  const leaf = 0x599c4a

  // Headband arch hugging hair crown
  const segs = 11
  for (let i = 0; i < segs; i++) {
    const t = (i / (segs - 1)) * 2 - 1
    const a = t * 1.48
    const x = Math.sin(a) * 0.665
    const y = 2.66 + Math.cos(a) * 0.595
    head.box(x, y, 0.08, 0.145, 0.088, 0.115, i % 2 === 0 ? cream : lace, -a)
  }

  // Bent/floppy plush bunny ears arcing outward from both sides of the headband
  for (const s of sides) {
    head.box(s * 0.34, 3.24, 0.07, 0.19, 0.32, 0.125, cream, -s * 0.42)
    head.flat(s * 0.34, 3.25, 0.140, 0.105, 0.22, 0.028, innerPink, -s * 0.42)
    head.box(s * 0.58, 3.31, 0.05, 0.30, 0.18, 0.118, cream, s * 0.34)
    head.flat(s * 0.58, 3.31, 0.118, 0.20, 0.095, 0.026, innerPink, s * 0.34)
    head.box(s * 0.78, 3.19, 0.04, 0.18, 0.14, 0.105, creamShade, s * 0.58)
  }

  // Left-side strawberry-pink bow + tiny carrot charm
  head.box(-0.52, 2.94, 0.26, 0.16, 0.11, 0.068, bow, 0.38, 0, -0.58)
  head.box(-0.40, 3.01, 0.34, 0.16, 0.11, 0.068, bow, -0.26, 0, -0.48)
  head.box(-0.46, 2.97, 0.31, 0.085, 0.085, 0.072, bowDark, 0, 0, -0.52)
  head.cyl(-0.48, 2.79, 0.35, 0.026, 0.14, carrot, 0.056, 0.16, 0.10)
  head.box(-0.46, 2.92, 0.355, 0.068, 0.048, 0.044, leaf, 0.14, 0, -0.52)
}

// 16. Closed-crown fluffy cream lamb-wool bonnet with spiral caramel horns, sheep ears & cream bow
function headwearA2SheepBonnet(head: Kit) {
  const wool = 0xfbf4e4
  const woolLight = 0xfffaf0
  const woolShade = 0xe3d3b6
  const horn = 0xd4a46a
  const hornDark = 0xae7c44
  const innerPink = 0xf4b9c0
  const ribbon = 0xf5dfbe
  const ribbonDark = 0xd9bc91

  // Snug plush wool dome enclosing 10-sided head top (y = 2.846) & flat hair cap
  head.cyl(0, 2.61, -0.015, 0.655, 0.20, woolShade, 0.680)
  head.cyl(0, 2.78, -0.015, 0.688, 0.24, wool, 0.620)
  head.cyl(0, 2.99, -0.015, 0.624, 0.15, woolLight, 0.440)
  head.cyl(0, 3.12, -0.015, 0.445, 0.08, wool, 0.240)

  // Fluffy sculpted wool cloud puffs lining front/side hood rim
  const puffs = 11
  for (let i = 0; i < puffs; i++) {
    const t = (i / (puffs - 1)) * 2 - 1
    const a = t * 1.44
    const x = Math.sin(a) * 0.665
    const y = 2.58 + Math.cos(a) * 0.56
    const z = 0.04 + Math.cos(a) * 0.14
    head.box(x, y, z, 0.165, 0.155, 0.165, i % 2 === 0 ? woolLight : wool, -a)
  }

  // Spiral caramel ram horns + soft floppy sheep ears on both sides
  for (const s of sides) {
    head.box(s * 0.64, 2.92, 0.06, 0.17, 0.20, 0.17, horn, -s * 0.35)
    head.box(s * 0.74, 2.82, 0.14, 0.14, 0.18, 0.15, hornDark, s * 0.24)
    head.box(s * 0.67, 2.72, 0.20, 0.12, 0.12, 0.13, horn, s * 0.65)
    // Soft sheep ear protruding just under the horn
    head.box(s * 0.76, 2.60, 0.02, 0.24, 0.125, 0.115, woolLight, s * 0.32)
    head.flat(s * 0.77, 2.59, 0.086, 0.15, 0.068, 0.024, innerPink, s * 0.32)
  }

  // Front-right cream ribbon bow
  head.box(0.32, 3.04, 0.44, 0.15, 0.10, 0.062, ribbon, -0.26, 0, 0.42)
  head.box(0.44, 2.97, 0.37, 0.15, 0.10, 0.062, ribbon, 0.30, 0, 0.52)
  head.box(0.38, 3.00, 0.415, 0.08, 0.08, 0.068, ribbonDark, 0, 0, 0.46)
}

// 17. Open-crown slim brown headband with perky fluffy calico cat ears, burgundy bow & gold bell
function headwearA3CatEars(head: Kit) {
  const band = 0x5c3c2e
  const caramel = 0xd9a273
  const cream = 0xfef5eb
  const innerPink = 0xf2b3b8
  const bow = 0x9e2d3b
  const bowDark = 0x7a1e2a
  const gold = 0xf2c249

  // Slim dark-brown headband hugging the hair crown
  const segs = 11
  for (let i = 0; i < segs; i++) {
    const t = (i / (segs - 1)) * 2 - 1
    const a = t * 1.46
    const x = Math.sin(a) * 0.665
    const y = 2.66 + Math.cos(a) * 0.595
    head.box(x, y, 0.07, 0.135, 0.062, 0.088, band, -a)
  }

  // Perky fluffy pointed cat ears
  for (const s of sides) {
    head.cyl(s * 0.38, 3.12, 0.07, 0.165, 0.29, caramel, 0.038, -s * 0.34)
    head.cyl(s * 0.38, 3.14, 0.135, 0.105, 0.21, innerPink, 0.025, -s * 0.34)
    head.box(s * 0.34, 3.16, 0.165, 0.085, 0.075, 0.036, cream, -s * 0.24)
  }

  // Left-ear-base burgundy bow + hanging shiny gold bell
  head.box(-0.52, 2.94, 0.26, 0.16, 0.11, 0.065, bow, 0.36, 0, -0.58)
  head.box(-0.40, 3.01, 0.34, 0.16, 0.11, 0.065, bow, -0.24, 0, -0.48)
  head.box(-0.46, 2.97, 0.31, 0.085, 0.085, 0.072, bowDark, 0, 0, -0.52)
  disc(head, -0.47, 2.83, 0.365, 0.056, gold, 0.076)
}

// 18. Closed-crown warm caramel puppy beret with floppy chocolate dog ears & cream bone pin
function headwearA4PuppyBeret(head: Kit) {
  const caramel = 0xc98c55
  const caramelLight = 0xdfa672
  const caramelDark = 0x9e6638
  const ear = 0x7a492b
  const earDark = 0x5e341c
  const bone = 0xfcf2dc

  // Snug beret band & generously flared crown enclosing 10-sided head top (y = 2.846) & flat hair cap
  head.cyl(0, 2.615, -0.012, 0.648, 0.155, caramelDark, 0.664, -0.04, -0.03)
  head.cyl(0.01, 2.705, -0.012, 0.670, 0.235, caramel, 0.780, -0.08, -0.04)
  head.cyl(0.04, 2.90, -0.02, 0.788, 0.150, caramelLight, 0.715, -0.10, -0.05)
  head.cyl(0.06, 3.025, -0.026, 0.720, 0.105, caramel, 0.430, -0.10, -0.05)
  head.cyl(0.085, 3.12, -0.032, 0.048, 0.090, caramelDark, 0.040, -0.18, -0.06)

  // Soft floppy chocolate-brown puppy ears hanging naturally along both sides
  for (const s of sides) {
    head.box(s * 0.70, 2.54, 0.01, 0.16, 0.36, 0.22, ear, s * 0.22)
    head.box(s * 0.74, 2.34, 0.04, 0.15, 0.24, 0.20, earDark, s * 0.12)
  }

  // Cute cream bone emblem pinned on the front-left crown
  head.box(-0.26, 2.84, 0.64, 0.22, 0.072, 0.052, bone, 0.16, 0, -0.34)
  disc(head, -0.35, 2.86, 0.635, 0.048, bone, 0.058)
  disc(head, -0.34, 2.80, 0.642, 0.048, bone, 0.058)
  disc(head, -0.17, 2.89, 0.675, 0.048, bone, 0.058)
  disc(head, -0.16, 2.83, 0.680, 0.048, bone, 0.058)
}

// 19. Closed-crown rounded honey-tan & cream hamster plush hat with round ears & sunflower pin
function headwearA5HamsterHat(head: Kit) {
  const honey = 0xdca05f
  const honeyLight = 0xebb77c
  const honeyShade = 0xb87a3d
  const cream = 0xfdf3df
  const innerPink = 0xf2aeb8
  const ink = 0x3b2618
  const sunflower = 0xf5c83d
  const sunCenter = 0x6b4423
  const leaf = 0x5c9646

  // Rounded plush hamster cap enclosing 10-sided head top (y = 2.846) & flat hair cap
  head.cyl(0, 2.61, -0.015, 0.652, 0.145, cream, 0.668)
  head.cyl(0, 2.735, -0.015, 0.674, 0.23, honey, 0.640)
  head.cyl(0, 2.945, -0.015, 0.644, 0.16, honeyLight, 0.490)
  head.cyl(0, 3.085, -0.015, 0.494, 0.09, honey, 0.280)
  // Soft forehead hamster stripe
  head.box(0, 2.95, 0.56, 0.14, 0.20, 0.08, honeyShade, 0, -0.36)

  // Cute round plush hamster ears on top
  for (const s of sides) {
    disc(head, s * 0.40, 3.16, 0.04, 0.145, honey, 0.115)
    disc(head, s * 0.40, 3.16, 0.112, 0.090, innerPink, 0.036)
  }

  // Tiny cute hamster face print on front of the cap (beady eyes + nose)
  for (const s of sides) {
    disc(head, s * 0.16, 2.80, 0.642, 0.036, ink, 0.032)
  }
  disc(head, 0, 2.755, 0.660, 0.024, innerPink, 0.028)

  // Mini sunflower pin on front-left rim
  head.flat(-0.46, 2.67, 0.49, 0.12, 0.056, 0.032, leaf, 0.44, 0, -0.68)
  head.box(-0.42, 2.70, 0.515, 0.14, 0.14, 0.048, sunflower, 0.785, 0, -0.64)
  head.box(-0.42, 2.70, 0.525, 0.125, 0.125, 0.036, sunflower, 0, 0, -0.64)
  disc(head, -0.42, 2.70, 0.554, 0.046, sunCenter, 0.030)
}

// 20. Closed-crown plush honey-peach beret with wooden stem, fresh green peach leaf & cream side bow
function headwearFr1PeachBeret(head: Kit) {
  const peach = 0xf7a898
  const peachLight = 0xfde2cc
  const peachDark = 0xd98476
  const stem = 0x7a4e2d
  const leaf = 0x67b056
  const leafDark = 0x4c8a3e
  const ribbon = 0xfdf2df
  const ribbonDark = 0xdcc4a1

  // Snug beret band & generously flared plush peach dome enclosing 10-sided head top (y = 2.846) & flat hair cap
  head.cyl(0, 2.615, -0.012, 0.648, 0.155, peachDark, 0.664, -0.04, -0.03)
  head.cyl(0.01, 2.705, -0.012, 0.670, 0.235, peach, 0.785, -0.08, -0.04)
  head.cyl(0.04, 2.90, -0.02, 0.792, 0.150, peachLight, 0.720, -0.10, -0.05)
  head.cyl(0.062, 3.025, -0.026, 0.725, 0.105, peach, 0.430, -0.10, -0.05)
  // Peach wooden stem & crisp green peach leaf perched at top
  head.cyl(0.085, 3.12, -0.032, 0.042, 0.13, stem, 0.034, -0.22, -0.06)
  head.box(-0.07, 3.17, -0.01, 0.24, 0.068, 0.135, leaf, 0.26, 0, 0.18)
  head.flat(-0.07, 3.212, -0.01, 0.18, 0.018, 0.030, leafDark, 0.26, 0, 0.18)

  // Cream lace ribbon bow pinned at front-left band
  head.box(-0.54, 2.71, 0.38, 0.15, 0.095, 0.060, ribbon, 0.42, 0, -0.74)
  head.box(-0.44, 2.78, 0.47, 0.15, 0.095, 0.060, ribbon, -0.24, 0, -0.66)
  head.box(-0.49, 2.74, 0.435, 0.078, 0.078, 0.068, ribbonDark, 0.08, 0, -0.70)
  head.flat(-0.55, 2.55, 0.39, 0.056, 0.16, 0.032, ribbon, 0.20, 0, -0.76)
  head.flat(-0.47, 2.56, 0.46, 0.052, 0.14, 0.030, ribbonDark, -0.14, 0, -0.68)
}

// 21. Closed-crown cream & lemon-yellow soft-brimmed bucket hat with lime band & sliced-lemon emblem
function headwearFr2LemonCap(head: Kit) {
  const cream = 0xfaf3e0
  const creamLight = 0xfffaf0
  const lemon = 0xf7d547
  const lemonShade = 0xd9b22e
  const band = 0x6dbe5b
  const bandDark = 0x4e9640
  const rind = 0xfff8de

  const tilt = -0.05
  const lift = -0.04
  // Smooth downward-sloping sunny lemon-yellow bucket brim
  head.cyl(0, 2.62, 0, 0.87, 0.18, lemonShade, 0.63, tilt, lift)
  head.cyl(0.003, 2.65, -0.002, 0.86, 0.155, lemon, 0.63, tilt, lift)
  // Cream-white tapered bucket crown enclosing compressed hair & head top
  head.cyl(0.006, 2.66, -0.004, 0.652, 0.38, cream, 0.575, tilt, lift)
  head.cyl(0.024, 3.01, -0.017, 0.578, 0.105, creamLight, 0.44, tilt, lift)
  // Lime-green stitched hatband
  head.cyl(0.010, 2.77, -0.007, 0.660, 0.092, band, 0.642, tilt, lift)

  // Sliced yellow lemon emblem & tiny lime leaves on front-left hatband
  head.flat(-0.44, 2.86, 0.49, 0.13, 0.058, 0.032, bandDark, 0.54, 0, -0.66)
  head.flat(-0.34, 2.89, 0.54, 0.12, 0.052, 0.032, band, -0.28, 0, -0.58)
  disc(head, -0.42, 2.81, 0.525, 0.088, lemon, 0.042)
  disc(head, -0.42, 2.81, 0.552, 0.072, rind, 0.022)
  disc(head, -0.42, 2.81, 0.568, 0.056, lemon, 0.016)
}

// 22. Open-crown emerald-green striped headband with prominent triangular watermelon-slice ribbon bow
function headwearFr3WatermelonBow(head: Kit) {
  const green = 0x3f9b5a
  const greenDark = 0x266b3a
  const red = 0xeb5e66
  const rind = 0xfaf3e4
  const seed = 0x3a241d

  // Slim emerald-green watermelon-striped headband hugging the hair crown
  const segs = 11
  for (let i = 0; i < segs; i++) {
    const t = (i / (segs - 1)) * 2 - 1
    const a = t * 1.46
    const x = Math.sin(a) * 0.665
    const y = 2.66 + Math.cos(a) * 0.595
    head.box(x, y, 0.08, 0.14, 0.070, 0.095, i % 2 === 0 ? green : greenDark, -a)
  }

  // Prominent off-center-left watermelon-slice ribbon bow (green outer rind -> cream line -> red flesh + seeds)
  head.box(-0.42, 3.13, 0.16, 0.30, 0.22, 0.056, green, 0.36, 0, -0.26)
  head.box(-0.08, 3.17, 0.21, 0.30, 0.22, 0.056, green, -0.24, 0, -0.18)
  head.box(-0.415, 3.14, 0.198, 0.265, 0.185, 0.056, rind, 0.36, 0, -0.26)
  head.box(-0.085, 3.18, 0.248, 0.265, 0.185, 0.056, rind, -0.24, 0, -0.18)
  head.box(-0.41, 3.15, 0.236, 0.225, 0.145, 0.052, red, 0.36, 0, -0.26)
  head.box(-0.09, 3.19, 0.286, 0.225, 0.145, 0.052, red, -0.24, 0, -0.18)
  // Tiny watermelon seeds on bow loops
  disc(head, -0.45, 3.17, 0.272, 0.018, seed, 0.016)
  disc(head, -0.37, 3.13, 0.278, 0.018, seed, 0.016)
  disc(head, -0.12, 3.21, 0.320, 0.018, seed, 0.016)
  disc(head, -0.04, 3.17, 0.324, 0.018, seed, 0.016)
  // Center watermelon-slice bow knot
  head.box(-0.25, 3.16, 0.265, 0.115, 0.12, 0.11, greenDark, 0.06, 0, -0.22)
  head.flat(-0.264, 3.17, 0.329, 0.080, 0.085, 0.024, red, 0.06, 0, -0.22)
}

// 23. Open-crown seafoam headband with pearl-white scallop shell, coral starfish & pearl beads
function headwearOc1ShellCrown(head: Kit) {
  const band = 0x76c7ba
  const bandDark = 0x52a397
  const shell = 0xfff6eb
  const shellShade = 0xe8d5c3
  const starfish = 0xf27d77
  const starLight = 0xffa8a0
  const pearl = 0xfffdf8

  // Slim seafoam-aqua ribbon headband hugging the hair crown
  const segs = 11
  for (let i = 0; i < segs; i++) {
    const t = (i / (segs - 1)) * 2 - 1
    const a = t * 1.44
    const x = Math.sin(a) * 0.665
    const y = 2.66 + Math.cos(a) * 0.595
    head.box(x, y, 0.08, 0.135, 0.064, 0.092, i % 2 === 0 ? band : bandDark, -a)
  }

  // Pearl-white scallop shell sculpted on the upper-left crown (viewer's left)
  disc(head, -0.40, 3.12, 0.20, 0.165, shellShade, 0.056)
  disc(head, -0.40, 3.12, 0.244, 0.142, shell, 0.044)
  head.box(-0.46, 3.16, 0.274, 0.036, 0.15, 0.028, shellShade, 0.34)
  head.box(-0.39, 3.17, 0.280, 0.036, 0.16, 0.028, shellShade, 0.06)
  head.box(-0.32, 3.15, 0.274, 0.036, 0.14, 0.028, shellShade, -0.22)

  // Coral-pink five-point starfish nestled beside the scallop shell
  head.box(-0.14, 3.21, 0.24, 0.22, 0.068, 0.050, starfish, 0.12, 0, -0.14)
  head.box(-0.14, 3.21, 0.248, 0.068, 0.22, 0.046, starfish, 0.42, 0, -0.14)
  head.box(-0.14, 3.21, 0.256, 0.068, 0.22, 0.042, starfish, -0.58, 0, -0.14)
  disc(head, -0.14, 3.21, 0.285, 0.044, starLight, 0.028)

  // Miniature creamy pearl beads & seafoam coral sprig along the band
  head.flat(-0.52, 3.04, 0.17, 0.12, 0.050, 0.030, band, 0.56, 0, -0.32)
  for (const [px, py, pz] of [[-0.50, 2.96, 0.21], [-0.26, 3.24, 0.21], [0.02, 3.27, 0.16], [0.18, 3.23, 0.14], [0.34, 3.16, 0.13]]) {
    disc(head, px, py, pz, 0.036, pearl, 0.036)
  }
}

// 24. Closed-crown crisp white & ocean-navy nautical captain peaked cap with gold cord & anchor crest
function headwearOc2CaptainCap(head: Kit) {
  const white = 0xfcf8ee
  const whiteShade = 0xe5ddca
  const navy = 0x1f3454
  const navyDark = 0x122138
  const gold = 0xe8b848
  const goldDark = 0xba8b26

  const tilt = -0.05
  const lift = -0.04
  // Snug deep-navy hatband wrapping completely around 10-sided head top (y = 2.846) & compressed hair cap
  head.cyl(0, 2.62, -0.012, 0.652, 0.20, navy, 0.668, tilt, lift)
  // Twisted gold chin cord & twin gold side buttons along front band
  head.cyl(0.002, 2.665, -0.010, 0.678, 0.052, gold, 0.684, tilt, lift)
  head.cyl(0.003, 2.688, -0.010, 0.688, 0.018, goldDark, 0.690, tilt, lift)
  for (const s of sides) {
    disc(head, s * 0.662, 2.71, 0.14, 0.046, gold, 0.046)
  }

  // Flared flat-top cream-white yacht captain crown
  head.cyl(0.010, 2.79, -0.015, 0.666, 0.15, whiteShade, 0.775, tilt, lift)
  head.cyl(0.018, 2.93, -0.020, 0.780, 0.17, white, 0.795, tilt, lift)
  head.cyl(0.026, 3.09, -0.024, 0.790, 0.068, white, 0.660, tilt, lift)

  // Glossy dark-navy front visor/peak angled gently forward-down above eyebrows
  head.box(0, 2.59, 0.64, 0.94, 0.066, 0.44, navyDark, 0, 0.20)
  head.box(0, 2.62, 0.60, 0.90, 0.046, 0.36, navy, 0, 0.16)

  // Embroidered gold anchor crest centered on front white crown
  head.box(0, 2.97, 0.785, 0.052, 0.18, 0.036, gold)
  head.box(0, 3.01, 0.792, 0.15, 0.042, 0.030, gold)
  head.box(0, 2.895, 0.792, 0.20, 0.046, 0.032, goldDark)
  disc(head, 0, 3.07, 0.794, 0.034, gold, 0.028)
}

// 25. Closed-crown dreamy pastel ice-blue & lavender scalloped jellyfish-bell beret with pearls & side bow
function headwearOc3JellyfishBeret(head: Kit) {
  const ice = 0xb8d9ff
  const iceLight = 0xe2f0ff
  const lavender = 0xc3b0f0
  const lavDark = 0x9b84d6
  const pearl = 0xfffdf8

  // Snug lavender beret band & generously puffed luminous ice-blue jellyfish dome
  head.cyl(0, 2.615, -0.012, 0.648, 0.155, lavDark, 0.664, -0.04, -0.03)
  head.cyl(0.01, 2.705, -0.012, 0.672, 0.235, ice, 0.795, -0.08, -0.04)
  head.cyl(0.04, 2.90, -0.02, 0.802, 0.155, iceLight, 0.730, -0.10, -0.05)
  head.cyl(0.062, 3.03, -0.026, 0.735, 0.105, ice, 0.435, -0.10, -0.05)
  // Translucent jellyfish-bell droplet tip at crown center
  head.cyl(0.082, 3.125, -0.030, 0.055, 0.095, iceLight, 0.036, -0.16, -0.06)

  // Scalloped lavender ruffle trim & glossy pearl beads ringing the beret rim
  const ruffles = 10
  for (let i = 0; i < ruffles; i++) {
    const a = (i / ruffles) * Math.PI * 2
    const rx = Math.sin(a) * 0.735
    const rz = Math.cos(a) * 0.735 - 0.012
    const ry = 2.71 - rx * 0.06
    disc(head, rx, ry, rz, 0.098, i % 2 === 0 ? lavender : iceLight, 0.068)
    if (i % 2 === 0) {
      disc(head, rx * 1.11, ry + 0.015, rz * 1.13, 0.032, pearl, 0.032)
    }
  }

  // Dainty pastel lavender side bow with short pearl-tipped ribbons on front-left rim
  head.box(-0.56, 2.71, 0.39, 0.15, 0.095, 0.060, lavender, 0.42, 0, -0.74)
  head.box(-0.46, 2.78, 0.48, 0.15, 0.095, 0.060, lavender, -0.24, 0, -0.66)
  head.box(-0.51, 2.74, 0.445, 0.078, 0.078, 0.068, lavDark, 0.08, 0, -0.70)
  head.flat(-0.57, 2.55, 0.40, 0.056, 0.15, 0.032, lavender, 0.20, 0, -0.76)
  head.flat(-0.49, 2.56, 0.47, 0.052, 0.13, 0.030, lavDark, -0.14, 0, -0.68)
  disc(head, -0.58, 2.47, 0.41, 0.028, pearl, 0.028)
}

// 26. Spring open-crown white lily-of-the-valley blossom cluster, sprout leaves & cream ribbon bow clip
function headwearSn1SpringClip(head: Kit) {
  const leaf = 0x6ab35d
  const leafDark = 0x4b8d42
  const white = 0xfffdf8
  const cream = 0xf5ead5
  const ribbon = 0xe8d7ba

  // Cream satin ribbon bow pinned cleanly on viewer's upper-left above temple
  head.box(-0.56, 2.86, 0.34, 0.16, 0.10, 0.056, cream, 0.36, 0, -0.64)
  head.box(-0.46, 2.91, 0.42, 0.16, 0.10, 0.056, cream, -0.22, 0, -0.56)
  head.box(-0.51, 2.88, 0.39, 0.082, 0.082, 0.068, ribbon, 0.08, 0, -0.60)
  head.flat(-0.58, 2.71, 0.35, 0.056, 0.15, 0.028, cream, 0.18, 0, -0.66)
  head.flat(-0.49, 2.72, 0.42, 0.052, 0.13, 0.028, ribbon, -0.14, 0, -0.58)

  // Two fresh spring-green sprout leaves arching upward behind the lily cluster
  head.box(-0.55, 3.04, 0.28, 0.10, 0.24, 0.044, leafDark, 0.38, -0.16, -0.46)
  head.box(-0.42, 3.12, 0.34, 0.10, 0.22, 0.042, leaf, -0.24, -0.14, -0.38)
  // Arched stem + dangling white lily-of-the-valley bell blossoms
  for (const [bx, by, bz] of [[-0.48, 3.04, 0.41], [-0.39, 3.14, 0.42], [-0.31, 3.21, 0.38], [-0.46, 2.95, 0.44]]) {
    disc(head, bx, by, bz, 0.046, white, 0.046)
  }
}

// 27. Spring closed-crown sage-green & cream-piped linen flat cap / ivy cap with sprout badge
function headwearSn2SpringCap(head: Kit) {
  const sage = 0x82aa7c
  const sageLight = 0x9ec497
  const sageDark = 0x5d8258
  const cream = 0xf4ecd6
  const sprout = 0x62b552

  const tilt = -0.05
  const lift = -0.03
  // Snug sage flat-cap base band wrapping deep over 10-sided head top (y = 2.846) & compressed hair
  head.cyl(0, 2.615, -0.012, 0.654, 0.18, sageDark, 0.674, tilt, lift)
  head.cyl(0.004, 2.69, -0.012, 0.684, 0.024, cream, 0.690, tilt, lift)
  // Low sleek flat-cap crown sloping gently forward into the brim
  head.cyl(0.008, 2.77, -0.004, 0.678, 0.18, sage, 0.720, tilt, lift)
  head.cyl(0.016, 2.93, 0.012, 0.715, 0.105, sageLight, 0.560, tilt, lift)
  // Curved forward visor bill tucked smoothly beneath the overhanging flat-cap brow
  head.box(0, 2.63, 0.59, 0.90, 0.068, 0.46, sageDark, 0, 0.16)
  head.box(0, 2.665, 0.55, 0.86, 0.048, 0.38, sage, 0, 0.12)
  // Tiny fresh-green two-leaf sprout enamel badge on front-left side
  head.flat(-0.46, 2.79, 0.48, 0.11, 0.052, 0.030, sprout, 0.52, 0, -0.68)
  head.flat(-0.37, 2.81, 0.54, 0.10, 0.048, 0.030, sageLight, -0.34, 0, -0.56)
}

// 28. Summer open-crown bright sky-blue headband with vivid golden sunflower & leaves
function headwearSn3SummerBand(head: Kit) {
  const sky = 0x4fa3e0
  const skyDark = 0x337db8
  const gold = 0xf6be2a
  const petalLight = 0xffd95c
  const center = 0x6b3f1d
  const leaf = 0x54a048

  const segs = 11
  for (let i = 0; i < segs; i++) {
    const t = (i / (segs - 1)) * 2 - 1
    const a = t * 1.44
    const x = Math.sin(a) * 0.665
    const y = 2.66 + Math.cos(a) * 0.595
    head.box(x, y, 0.08, 0.14, 0.068, 0.095, i % 2 === 0 ? sky : skyDark, -a)
  }

  // Two crisp green sunflower leaves behind the blossom on viewer's upper-left
  head.flat(-0.56, 3.02, 0.15, 0.16, 0.072, 0.032, leaf, 0.62, 0, -0.36)
  head.flat(-0.32, 3.24, 0.15, 0.16, 0.072, 0.032, leaf, -0.34, 0, -0.22)

  // Vivid golden sunflower (staggered petal squares + dark-brown seed center disc)
  head.box(-0.42, 3.12, 0.22, 0.26, 0.26, 0.042, gold, 0.24, 0, -0.26)
  head.box(-0.42, 3.12, 0.258, 0.24, 0.24, 0.036, petalLight, 1.02, 0, -0.26)
  disc(head, -0.43, 3.12, 0.296, 0.088, center, 0.034)
}

// 29. Summer open-top crisp sky-blue & white sporty sun visor with golden sunflower emblem
function headwearSn4SummerVisor(head: Kit) {
  const sky = 0x56a8e2
  const skyDark = 0x3581bc
  const white = 0xfaf8f2
  const gold = 0xf6be2a
  const center = 0x6b3f1d

  // Open-top forehead headband wrapping temples cleanly above eyebrows (y = 2.66..2.80)
  const segs = 9
  for (let i = 0; i < segs; i++) {
    const t = (i / (segs - 1)) * 2 - 1
    const a = t * 1.38
    const x = Math.sin(a) * 0.648
    const z = Math.cos(a) * 0.648
    head.box(x, 2.70, z, 0.17, 0.125, 0.082, i % 2 === 0 ? sky : skyDark, 0, 0, a)
  }
  // White sporty piping & curved front sun visor brim
  head.box(0, 2.625, 0.67, 0.96, 0.056, 0.44, white, 0, 0.20)
  head.box(0, 2.658, 0.64, 0.92, 0.046, 0.36, sky, 0, 0.17)
  // Centered golden sunflower emblem on the front forehead band
  head.box(0, 2.75, 0.706, 0.13, 0.13, 0.028, gold, 0.785)
  head.box(0, 2.75, 0.720, 0.115, 0.115, 0.022, gold)
  disc(head, 0, 2.75, 0.742, 0.044, center, 0.024)
}

// 30. Autumn closed-crown caramel-russet wool beret with crimson maple & golden ginkgo leaf brooch
function headwearSn5AutumnBeret(head: Kit) {
  const caramel = 0xb96832
  const caramelLight = 0xd48348
  const caramelDark = 0x8f491e
  const maple = 0xc83728
  const ginkgo = 0xebb42c

  // Snug ribbed knit beret band + plush tilted caramel wool crown
  head.cyl(0, 2.615, -0.012, 0.650, 0.155, caramelDark, 0.668, -0.04, -0.03)
  head.cyl(0.01, 2.71, -0.012, 0.676, 0.23, caramel, 0.805, -0.08, -0.04)
  head.cyl(0.04, 2.91, -0.020, 0.812, 0.155, caramelLight, 0.725, -0.10, -0.05)
  head.cyl(0.062, 3.04, -0.026, 0.730, 0.095, caramel, 0.430, -0.10, -0.05)
  // Classic wool beret top stem
  head.cyl(0.084, 3.125, -0.030, 0.042, 0.095, caramelDark, 0.036, -0.16, -0.06)

  // Crimson maple leaf + golden ginkgo leaf felt brooch on front-left rim
  head.box(-0.54, 2.76, 0.46, 0.17, 0.17, 0.042, maple, 0.56, 0, -0.68)
  head.box(-0.54, 2.76, 0.492, 0.13, 0.13, 0.034, maple, 1.32, 0, -0.68)
  head.box(-0.42, 2.84, 0.55, 0.15, 0.13, 0.040, ginkgo, -0.28, 0, -0.58)
}

// 31. Autumn closed-crown chestnut-brown herringbone tweed 8-panel newsboy cap with crimson maple pin
function headwearSn6AutumnCap(head: Kit) {
  const tweed = 0x7d4c2d
  const tweedLight = 0x996441
  const tweedDark = 0x5c341d
  const maple = 0xc83728

  const tilt = -0.05
  const lift = -0.04
  // Snug newsboy band wrapping deep around 10-sided head top & compressed hair
  head.cyl(0, 2.615, -0.012, 0.654, 0.17, tweedDark, 0.674, tilt, lift)
  // Full 8-panel puffed tweed crown with top button
  head.cyl(0.008, 2.75, -0.010, 0.682, 0.22, tweed, 0.775, tilt, lift)
  head.cyl(0.018, 2.95, -0.016, 0.770, 0.125, tweedLight, 0.520, tilt, lift)
  head.cyl(0.026, 3.07, -0.020, 0.075, 0.055, tweedDark, 0.068, tilt, lift)
  // Curved short tweed front visor
  head.box(0, 2.61, 0.61, 0.90, 0.068, 0.44, tweedDark, 0, 0.18)
  head.box(0, 2.645, 0.57, 0.86, 0.048, 0.36, tweed, 0, 0.14)
  // Crimson maple leaf enamel pin on front-left crown
  head.box(-0.49, 2.78, 0.49, 0.14, 0.14, 0.036, maple, 0.48, 0, -0.68)
  head.box(-0.49, 2.78, 0.518, 0.11, 0.11, 0.028, maple, 1.24, 0, -0.68)
}

// 32. Winter closed-crown frost ice-blue & snow-white Nordic snowflake knit beanie with fluffy pom-pom
function headwearSn7WinterBeanie(head: Kit) {
  const ice = 0x7eaad8
  const iceDark = 0x5d89bc
  const snow = 0xf7faff
  const cuffShade = 0xdde7f4

  const tilt = -0.03
  const lift = -0.02
  // Thick folded snow-white ribbed knit cuff wrapping snugly over ears/occiput
  head.cyl(0, 2.60, -0.012, 0.670, 0.195, snow, 0.682, tilt, lift)
  head.cyl(0.002, 2.61, -0.012, 0.688, 0.032, cuffShade, 0.688, tilt, lift)
  // Frost ice-blue knit dome with Nordic white snowflake stripe band
  head.cyl(0.006, 2.77, -0.014, 0.662, 0.24, ice, 0.615, tilt, lift)
  head.cyl(0.008, 2.845, -0.014, 0.664, 0.072, snow, 0.646, tilt, lift)
  head.cyl(0.012, 2.99, -0.018, 0.610, 0.14, iceDark, 0.340, tilt, lift)
  // Fluffy snow-white knit pom-pom perched on beanie top
  head.cyl(0.018, 3.12, -0.022, 0.145, 0.12, cuffShade, 0.185, tilt, lift)
  head.cyl(0.022, 3.23, -0.024, 0.185, 0.11, snow, 0.115, tilt, lift)
}

// 33. Winter closed-crown deep pine-navy quilted trapper ushanka with plush cream fur flaps & snowflake pin
function headwearSn8WinterUshanka(head: Kit) {
  const pine = 0x284d5e
  const pineDark = 0x1b3643
  const fur = 0xf5efe6
  const furShade = 0xded4c6
  const flake = 0x8aa8c8

  const tilt = -0.03
  const lift = -0.02
  // Quilted deep winter-pine crown enclosing 10-sided head top & compressed hair
  head.cyl(0, 2.62, -0.012, 0.656, 0.32, pine, 0.642, tilt, lift)
  head.cyl(0.008, 2.93, -0.018, 0.640, 0.155, pineDark, 0.450, tilt, lift)
  // Thick plush cream faux-fur front cuff & back brim
  head.box(0, 2.63, 0.56, 0.96, 0.25, 0.22, fur)
  head.box(0, 2.61, -0.56, 0.94, 0.20, 0.19, furShade)
  // Plush cream faux-fur side earflaps hugging left/right sides cleanly
  for (const s of sides) {
    head.box(s * 0.665, 2.52, 0.04, 0.19, 0.46, 0.50, fur, s * 0.08)
    head.box(s * 0.72, 2.48, 0.04, 0.11, 0.38, 0.42, furShade, s * 0.08)
  }
  // Tiny silver-blue snowflake pin centered on the front fur cuff
  head.box(0, 2.75, 0.685, 0.13, 0.13, 0.028, flake, 0.785)
  head.box(0, 2.75, 0.700, 0.115, 0.115, 0.022, flake)
  // Pine tie-ribbon knot on top of crown
  head.box(0, 3.09, -0.02, 0.20, 0.068, 0.095, pine)
}

const HEADWEAR_BUILDERS: Record<string, (head: Kit) => void> = {
  headwear_f1_straw_hat:        headwearF1StrawHat,
  headwear_f2_floral_wreath:    headwearF2FloralWreath,
  headwear_f3_gingham_bow:      headwearF3GinghamBow,
  headwear_f4_lace_bonnet:      headwearF4LaceBonnet,
  headwear_f5_cherry_clips:     headwearF5CherryClips,
  headwear_f6_strawberry_kc:    headwearF6StrawberryKc,
  headwear_f7_gothic_headdress: headwearF7GothicHeaddress,
  headwear_f8_rose_minihat:     headwearF8RoseMinihat,
  headwear_f9_alice_ribbon:     headwearF9AliceRibbon,
  headwear_f10_matcha_beret:    headwearF10MatchaBeret,
  headwear_m2_cowboy_straw:     headwearM2CowboyStraw,
  headwear_m3_bucket_hat:       headwearM3BucketHat,
  headwear_m4_goggles:          headwearM4Goggles,
  headwear_m5_deerstalker:      headwearM5Deerstalker,
  headwear_a1_rabbit_ears:      headwearA1RabbitEars,
  headwear_a2_sheep_bonnet:     headwearA2SheepBonnet,
  headwear_a3_cat_ears:         headwearA3CatEars,
  headwear_a4_puppy_beret:      headwearA4PuppyBeret,
  headwear_a5_hamster_hat:      headwearA5HamsterHat,
  headwear_fr1_peach_beret:     headwearFr1PeachBeret,
  headwear_fr2_lemon_cap:       headwearFr2LemonCap,
  headwear_fr3_watermelon_bow:  headwearFr3WatermelonBow,
  headwear_oc1_shell_crown:     headwearOc1ShellCrown,
  headwear_oc2_captain_cap:     headwearOc2CaptainCap,
  headwear_oc3_jellyfish_beret: headwearOc3JellyfishBeret,
  headwear_sn1_spring_clip:     headwearSn1SpringClip,
  headwear_sn2_spring_cap:      headwearSn2SpringCap,
  headwear_sn3_summer_band:     headwearSn3SummerBand,
  headwear_sn4_summer_visor:    headwearSn4SummerVisor,
  headwear_sn5_autumn_beret:    headwearSn5AutumnBeret,
  headwear_sn6_autumn_cap:      headwearSn6AutumnCap,
  headwear_sn7_winter_beanie:   headwearSn7WinterBeanie,
  headwear_sn8_winter_ushanka:  headwearSn8WinterUshanka,
}

export function buildManorOwnerHeadwear(head: Kit, headwearId: string | null) {
  if (headwearId === null) return
  const build = HEADWEAR_BUILDERS[headwearId]
  if (!build) {
    throw new Error(`Unknown manor owner headwear: ${headwearId}`)
  }
  build(head)
}

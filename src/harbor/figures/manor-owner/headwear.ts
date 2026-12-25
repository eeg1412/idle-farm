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
  head.flat(-0.63, 2.41, 0.06, 0.088, 0.38, 0.062, olive, -0.12)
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
      Math.sin(a + 0.15) * (r + 0.030),
      y + 0.032,
      -0.012 + Math.cos(a + 0.15) * (r + 0.030),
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
      head.box(fx, y + 0.01, fz, 0.118, 0.118, 0.052, cornflowerLight, 0, 0, a)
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
  head.box(0, 2.24, -0.44, 0.94, 0.44, 0.30, shade)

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

const HEADWEAR_BUILDERS: Record<string, (head: Kit) => void> = {
  headwear_f1_straw_hat:     headwearF1StrawHat,
  headwear_f2_floral_wreath: headwearF2FloralWreath,
  headwear_f3_gingham_bow:   headwearF3GinghamBow,
  headwear_f4_lace_bonnet:   headwearF4LaceBonnet,
  headwear_f5_cherry_clips:  headwearF5CherryClips,
  headwear_m2_cowboy_straw:  headwearM2CowboyStraw,
  headwear_m3_bucket_hat:    headwearM3BucketHat,
  headwear_m4_goggles:       headwearM4Goggles,
  headwear_m5_deerstalker:   headwearM5Deerstalker,
}

export function buildManorOwnerHeadwear(head: Kit, headwearId: string | null) {
  if (headwearId === null) return
  const build = HEADWEAR_BUILDERS[headwearId]
  if (!build) {
    throw new Error(`Unknown manor owner headwear: ${headwearId}`)
  }
  build(head)
}

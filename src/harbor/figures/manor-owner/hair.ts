import type { Kit } from '../../bricks'
import { disc, sides } from '../parts'

// Manager-grade sculpted brick-style hair base.
// Note: citizens.ts bake() converts figure cylinders via variant(geo, 2) into 10-sided
// straight frustums (cos(18 deg) = 0.9511). The skin head cylinder rises to y = 2.846
// at full vertex radius r = 0.546.
// - When `underClosedHat` is true: strictly compresses hair cap within y = 2.60..2.705,
//   r <= 0.560 and back z >= -0.575 so all 5 closed-crown hats enclose it with zero clipping
//   while staying strictly above the eyebrows (y <= 2.595).
// - When `underClosedHat` is false: builds a full, 3-tier rounded inner wig cap (y = 2.61..3.13,
//   inscribed radius >= 0.575 at y = 2.846 -> 360-degree zero skin ring) plus a cohesive
//   main-colored rounded cylindrical occiput/nape (no bulky square back brick and no abrupt
//   mid-head horizontal two-tone seam).
function crownBase(head: Kit, main: number, shade: number, underClosedHat: boolean) {
  if (underClosedHat) {
    head.cyl(0, 2.62, -0.008, 0.560, 0.085, main, 0.535)
    head.cyl(0, 2.10, -0.07, 0.495, 0.52, main, 0.505)
    head.cyl(0, 2.08, -0.06, 0.488, 0.14, shade, 0.495)
    return
  }
  // 3-tier seamless rounded inner wig cap (uniform `main` color — no swim-cap stripes)
  head.cyl(0, 2.61, -0.004, 0.634, 0.30, main, 0.602)
  head.cyl(0, 2.90, -0.005, 0.603, 0.15, main, 0.472)
  head.cyl(0, 3.04, -0.006, 0.478, 0.09, main, 0.285)
  // Cohesive rounded cylindrical occiput & nape with subtle lower nape shadow rim
  head.cyl(0, 2.10, -0.10, 0.515, 0.58, main, 0.560)
  head.cyl(0, 2.07, -0.095, 0.502, 0.14, shade, 0.514)
  head.cyl(0, 2.54, -0.06, 0.590, 0.32, main, 0.590)
}

// Chunky, proud brick-style parted crown arches + upper side-crown drape waves modeled after
// research-male.ts craftsmanship. Uses thick solid slabs (h = 0.16..0.18) seated clearly
// proud of the inner dome rather than thin grazing wafers, eliminating Z-fighting triangle
// shards and bare smooth helmet-shoulder specular rings while lifting visual crown height
// to y = 3.18..3.22.
function partedCrownArches(
  head: Kit,
  main: number,
  light: number,
  shade: number,
  partX = 0,
  lightOnRight = false,
  depth = 0.68,
) {
  // Clean recessed parting seam between the two crown arches
  head.box(partX, 3.03, -0.03, 0.07, 0.11, depth - 0.10, shade)

  for (const s of sides) {
    const isLightSide = lightOnRight ? s > 0 : s < 0
    const archColor = isLightSide ? light : main
    const drapeColor = isLightSide ? main : main
    const span = 0.38 - s * partX * 0.55
    const cx = partX + s * (span * 0.50 + 0.015)
    const tilt = -s * (span < 0.35 ? 0.36 : 0.33)
    head.box(cx, 2.98, -0.02, span, 0.17, depth, archColor, tilt, 0.04, -s * 0.12)

    // Chunky side-crown drape tucked cleanly into the rounded dome silhouette so the upper
    // temples stay smooth and curved without overhanging square corners or glossy bare rings.
    head.box(s * 0.415, 2.74, -0.03, 0.22, 0.27, depth - 0.22, drapeColor, -s * 0.44, 0, -s * 0.08)
  }
}

// Sculpted rear hair locks hugging the rounded occiput for short/medium hairstyles so
// the back 3/4 view has authentic brick-style hair dimension rather than a plain smooth drum.
function roundedBackLocks(head: Kit, main: number, light: number, shade: number, short = true) {
  const h = short ? 0.42 : 0.48
  const y = short ? 2.15 : 2.10
  for (const s of sides) {
    head.cyl(s * 0.22, y, -0.49, 0.048, h, s < 0 ? light : main, 0.145, s * 0.24, 0.22)
  }
  head.cyl(0, y - 0.02, -0.53, 0.052, h - 0.04, shade, 0.155, 0.06, 0.26)
}

// 1. Cream twin braids with swept bangs, sculpted braided crown halo & alternating angled plaits
function hairF1CreamBraids(head: Kit, underClosedHat: boolean) {
  const main = 0xe9c487
  const light = 0xfae0ad
  const shade = 0xc5985b
  const bow = 0x677e45
  const bowDark = 0x4b5f31
  const gold = 0xe5b352

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.04, false, 0.66)
    // Lush chunky braided crown halo (estate-female.ts craft), seated slightly behind
    // the headband line so floral wreath & gingham bow seat cleanly in front.
    for (let i = -4; i <= 4; i++) {
      const a = i * 0.285
      const sx = Math.sin(a)
      const cy = Math.cos(a)
      head.box(
        sx * 0.565,
        2.53 + cy * 0.575,
        -0.12 - sx * sx * 0.14,
        0.22,
        0.145,
        0.18,
        i % 2 === 0 ? light : main,
        -a,
        i % 2 === 0 ? 0.28 : -0.28,
      )
    }
    roundedBackLocks(head, main, light, shade, true)
  }

  // Sculpted off-center swept bangs
  if (underClosedHat) {
    head.box(-0.15, 2.53, 0.502, 0.32, 0.22, 0.15, light, -0.46, 0, -0.22)
    head.box(0.18, 2.55, 0.486, 0.26, 0.20, 0.145, main, 0.42, 0, 0.24)
    head.box(-0.02, 2.50, 0.535, 0.16, 0.20, 0.12, shade, -0.24)
  } else {
    head.box(-0.19, 2.58, 0.475, 0.36, 0.38, 0.18, light, -0.42, -0.24, -0.26)
    head.box(0.21, 2.60, 0.465, 0.32, 0.37, 0.175, main, 0.38, -0.24, 0.28)
    head.box(-0.01, 2.56, 0.515, 0.20, 0.37, 0.155, shade, -0.20, -0.22)
  }

  for (const s of sides) {
    // Curved temple locks wrapping softly past the ears into rounded occiput
    head.box(s * 0.43, 2.48, 0.39, 0.21, 0.32, 0.20, light, s * 0.38, 0, s * 0.58)
    head.box(s * 0.50, 2.24, 0.22, 0.20, 0.50, 0.26, main, s * 0.15)
    head.box(s * 0.48, 2.18, -0.14, 0.24, 0.62, 0.40, main, -s * 0.08, 0, -s * 0.28)

    // Twin front braids descending cleanly over chest (z = 0.415, clear of torso & arms)
    head.box(s * 0.46, 1.98, 0.24, 0.165, 0.22, 0.28, main, -s * 0.14, 0.34)
    // Upper sage bow + tiny gold bead
    for (const d of sides) {
      head.box(s * 0.445 + d * 0.068, 1.965, 0.42, 0.135, 0.075, 0.068, bow, d * 0.32)
    }
    disc(head, s * 0.445, 2.002, 0.464, 0.032, gold, 0.034)

    // 5 alternating angled weave blocks (inspired by field-male braid craft)
    for (let i = 0; i < 5; i++) {
      const alt = i % 2 === 0 ? 1 : -1
      head.box(
        s * (0.43 + alt * 0.024),
        1.845 - i * 0.092,
        0.416,
        0.132,
        0.165,
        // Overlapping blocks differ in depth on both faces.
        0.118 + [0, 0.012, -0.012][i % 3],
        i % 3 === 0 ? light : alt > 0 ? main : shade,
        alt * 0.52,
      )
    }
    // Lower bow + tapered conical tassel tip
    for (const d of sides) {
      head.box(s * 0.43 + d * 0.062, 1.44, 0.44, 0.125, 0.07, 0.062, bowDark, -d * 0.28)
    }
    disc(head, s * 0.43, 1.475, 0.472, 0.028, gold, 0.03)
    head.cyl(s * 0.43, 1.29, 0.412, 0.032, 0.17, light, 0.082, s * 0.08)
  }
}

// 2. Cherry-red side ponytail with lush asymmetric swept crown & conical cascading curls
function hairF2CherrySidepony(head: Kit, underClosedHat: boolean) {
  const main = 0xb83842
  const light = 0xdb5760
  const shade = 0x86232d
  const scrunchie = 0xf7e7cd
  const scrunchieShade = 0xd9bf9a

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    // Bold asymmetric right-parted crown sweeping toward the left side ponytail
    partedCrownArches(head, main, light, shade, 0.10, false, 0.68)
    head.box(-0.14, 3.04, -0.02, 0.36, 0.14, 0.46, light, 0.26, 0.04, 0.22)
    head.box(-0.26, 2.95, -0.18, 0.30, 0.15, 0.34, main, 0.42, -0.18, 0.34)
    head.box(0.08, 3.12, -0.06, 0.14, 0.13, 0.14, main, -0.26)
    head.box(-0.04, 3.20, -0.044, 0.24, 0.08, 0.12, light, 0.18)
    roundedBackLocks(head, main, light, shade, true)
  }

  if (underClosedHat) {
    head.box(-0.17, 2.53, 0.498, 0.33, 0.22, 0.15, main, -0.44, 0, -0.24)
    head.box(0.18, 2.54, 0.492, 0.30, 0.21, 0.15, light, 0.38, 0, 0.26)
    head.box(0.02, 2.49, 0.542, 0.15, 0.21, 0.115, shade, -0.22)
  } else {
    head.box(-0.19, 2.58, 0.475, 0.37, 0.38, 0.18, main, -0.40, -0.24, -0.26)
    head.box(0.20, 2.59, 0.47, 0.34, 0.37, 0.18, light, 0.36, -0.24, 0.28)
    head.box(0.02, 2.55, 0.515, 0.19, 0.37, 0.155, shade, -0.18, -0.22)
  }

  for (const s of sides) {
    head.box(s * 0.43, 2.48, 0.39, 0.20, 0.31, 0.19, light, s * 0.38, 0, s * 0.56)
    head.box(s * 0.48, 2.18, -0.14, 0.24, 0.60, 0.40, main, s * 0.08, 0, -s * 0.30)
    head.box(s * 0.49, 2.08, 0.25, 0.16, 0.52, 0.22, light, -s * 0.16, 0, s * 0.46)
    head.box(s * 0.48, 1.94, 0.31, 0.13, 0.20, 0.16, main, s * 0.38)
  }

  // Low gathered side ponytail on viewer's left with fluffy cream scrunchie
  head.cyl(-0.54, 2.00, 0.05, 0.125, 0.28, shade, 0.145, -0.35, 0.45)
  head.cyl(-0.50, 1.93, 0.24, 0.145, 0.115, scrunchie, 0.145, 0.26, 0.36)
  head.cyl(-0.48, 1.97, 0.30, 0.11, 0.07, scrunchieShade, 0.11, 0.26, 0.36)

  // Cascading conical curls sweeping cleanly down front-left chest
  head.cyl(-0.48, 1.66, 0.37, 0.155, 0.32, main, 0.13, 0.24, 0.22)
  head.cyl(-0.44, 1.44, 0.41, 0.135, 0.28, light, 0.15, -0.28, 0.12)
  head.cyl(-0.47, 1.24, 0.40, 0.055, 0.26, shade, 0.13, 0.32, -0.06)
  head.box(-0.41, 1.58, 0.44, 0.08, 0.26, 0.08, light, 0.18)
}

// 3. Silver-white waist-length straight hair with sleek center-parted crown & 3-tone locks
function hairF3SilverLong(head: Kit, underClosedHat: boolean) {
  const main = 0xe5e7ef
  const light = 0xfafbff
  const shade = 0xbec3d4

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    // Sleek symmetric center-parted crown with silky pearlescent volume
    partedCrownArches(head, main, light, shade, 0, false, 0.70)
    for (const s of sides) {
      head.box(s * 0.22, 3.04, -0.04, 0.24, 0.13, 0.58, light, -s * 0.30, 0.02, -s * 0.06)
    }
    // Smooth rear drape bridging rounded occiput seamlessly into the waist-length curtain
    head.box(0, 2.34, -0.50, 0.72, 0.36, 0.20, main, 0, -0.18)
    for (const s of sides) {
      head.box(s * 0.32, 2.34, -0.47, 0.26, 0.36, 0.18, light, s * 0.08, -0.16)
    }
  }

  if (underClosedHat) {
    head.box(0, 2.53, 0.515, 0.48, 0.19, 0.14, main)
    head.box(-0.20, 2.53, 0.518, 0.21, 0.20, 0.135, light, -0.22, 0, -0.24)
    head.box(0.20, 2.53, 0.518, 0.21, 0.20, 0.135, light, 0.22, 0, 0.24)
  } else {
    head.box(0, 2.59, 0.49, 0.48, 0.36, 0.17, main, 0, -0.23)
    head.box(-0.23, 2.60, 0.48, 0.25, 0.36, 0.17, light, -0.20, -0.23, -0.26)
    head.box(0.23, 2.60, 0.48, 0.25, 0.36, 0.17, light, 0.20, -0.23, 0.26)
  }

  for (const s of sides) {
    // Sleek hime cheek locks with subtle tapered ends
    head.box(s * 0.43, 2.48, 0.39, 0.19, 0.30, 0.19, light, s * 0.32, 0, s * 0.54)
    head.box(s * 0.48, 2.15, -0.14, 0.23, 0.62, 0.40, main, s * 0.07, 0, -s * 0.28)
    head.box(s * 0.50, 1.88, 0.25, 0.145, 0.72, 0.20, light, s * 0.06, 0, s * 0.46)
    head.cyl(s * 0.49, 1.72, 0.27, 0.038, 0.20, main, 0.072, -s * 0.08)

    // Layered multi-tier back side strands (front face stays <= -0.40, behind torso)
    head.box(s * 0.35, 1.54, -0.48, 0.26, 0.88, 0.18, light, s * 0.06)
    head.box(s * 0.33, 1.06, -0.50, 0.26, 0.58, 0.16, main, -s * 0.07)
    head.cyl(s * 0.31, 0.86, -0.51, 0.055, 0.28, shade, 0.125, s * 0.10)
  }

  // Sculpted layered back sheet transitioning smoothly from rounded occiput (all z <= -0.40)
  head.box(0, 1.48, -0.49, 0.76, 0.96, 0.18, main)
  head.box(0, 1.02, -0.51, 0.72, 0.54, 0.16, shade)
  head.flat(0, 1.74, -0.59, 0.72, 0.11, 0.04, light)
  head.flat(0, 1.24, -0.60, 0.66, 0.09, 0.036, light)
}

// 4. Caramel wavy long hair with sculpted undulating wave crown & cascading S-curls
function hairF4CaramelWaves(head: Kit, underClosedHat: boolean) {
  const main = 0xc27b47
  const light = 0xe19b62
  const shade = 0x8f502a

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.05, false, 0.68)
    // Plump, soft S-wave cushions rolling across top & rear crown
    head.box(-0.22, 3.04, 0.06, 0.29, 0.145, 0.34, light, 0.30, 0.10, -0.22)
    head.box(0.21, 3.03, -0.04, 0.30, 0.145, 0.36, light, -0.28, 0.04, 0.20)
    head.box(-0.20, 2.97, -0.26, 0.28, 0.15, 0.32, main, 0.28, -0.28, -0.24)
    head.box(0.20, 2.96, -0.26, 0.28, 0.15, 0.32, shade, -0.28, -0.28, 0.24)
    // Smooth wavy upper-back bridge into the cascading back waves
    head.box(0, 2.34, -0.525, 0.76, 0.38, 0.20, main, 0, -0.18)
  }

  if (underClosedHat) {
    head.box(-0.18, 2.53, 0.495, 0.33, 0.22, 0.155, light, -0.48, 0, -0.26)
    head.box(0.20, 2.54, 0.488, 0.30, 0.21, 0.155, main, 0.44, 0, 0.28)
    head.box(0.0, 2.55, 0.525, 0.16, 0.17, 0.13, shade, 0.12)
  } else {
    head.box(-0.20, 2.58, 0.475, 0.37, 0.38, 0.18, light, -0.44, -0.24, -0.28)
    head.box(0.22, 2.59, 0.47, 0.34, 0.37, 0.18, main, 0.40, -0.24, 0.28)
    head.box(0.01, 2.58, 0.51, 0.20, 0.34, 0.16, shade, 0.12, -0.22)
  }

  for (const s of sides) {
    // S-curved cheek-framing wavy locks (matching field-female rhythm)
    head.box(s * 0.42, 2.49, 0.40, 0.21, 0.32, 0.20, light, s * 0.40, 0, s * 0.58)
    head.box(s * 0.50, 2.26, 0.26, 0.19, 0.47, 0.24, main, s * 0.17)
    head.box(s * 0.49, 2.06, 0.32, 0.15, 0.26, 0.18, light, -s * 0.38)
    head.box(s * 0.48, 1.92, 0.33, 0.14, 0.20, 0.155, main, s * 0.42)

    // Back waves with lively alternating curl angles (strictly z <= -0.40)
    head.box(s * 0.44, 1.98, -0.17, 0.23, 0.72, 0.38, main, -s * 0.08, 0, -s * 0.24)
    head.box(s * 0.34, 1.66, -0.49, 0.30, 0.68, 0.22, light, s * 0.20)
    head.box(s * 0.37, 1.32, -0.52, 0.29, 0.42, 0.21, main, -s * 0.38)
    head.box(s * 0.31, 1.08, -0.54, 0.23, 0.30, 0.18, light, s * 0.44)
    head.cyl(s * 0.28, 0.94, -0.55, 0.055, 0.22, shade, 0.115, -s * 0.32)
  }

  head.box(0, 1.64, -0.49, 0.80, 0.84, 0.20, main)
  head.box(0, 1.28, -0.52, 0.84, 0.42, 0.20, shade)
  head.box(0, 1.10, -0.54, 0.74, 0.26, 0.18, light)
}

// 5. Raven-black sleek bob with 6/4 parted crown, glossy highlight wave & rounded bob hem
function hairF5RavenShort(head: Kit, underClosedHat: boolean) {
  const main = 0x2c2e3b
  const light = 0x45495e
  const shade = 0x1d1e28

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.08, true, 0.68)
    // Glossy raven bob top wave + petite playful curved ahoge
    head.box(-0.15, 3.04, 0.00, 0.34, 0.135, 0.56, light, 0.28, 0.02, 0.10)
    head.box(0.08, 3.12, -0.06, 0.12, 0.14, 0.12, main, -0.32)
    head.box(-0.02, 3.21, -0.06, 0.24, 0.08, 0.11, light, 0.18)
  }

  if (underClosedHat) {
    head.box(-0.20, 2.53, 0.485, 0.34, 0.21, 0.16, main, 0.36, 0, -0.32)
    head.box(0.24, 2.53, 0.47, 0.28, 0.20, 0.16, main, -0.26, 0, 0.42)
    head.box(0.03, 2.50, 0.538, 0.20, 0.22, 0.13, light, -0.20, -0.14)
  } else {
    // Sleek layered bob bangs with clean Z separation (no coplanar corner intersections)
    head.box(-0.21, 2.59, 0.475, 0.34, 0.33, 0.16, main, 0.30, -0.24, -0.30)
    head.box(0.25, 2.59, 0.465, 0.30, 0.32, 0.16, main, -0.22, -0.24, 0.38)
    head.box(0.03, 2.56, 0.515, 0.22, 0.34, 0.14, light, -0.14, -0.22)
  }

  for (const s of sides) {
    // Classic bob with inward-turned tips below the ears
    head.box(s * 0.48, 2.16, -0.16, 0.25, 0.62, 0.42, main, s * 0.12, 0, -s * 0.32)
    head.box(s * 0.53, 2.18, 0.14, 0.19, 0.58, 0.32, main, s * 0.08, 0, s * 0.30)
    head.box(s * 0.50, 2.06, 0.22, 0.155, 0.22, 0.24, light, -s * 0.44, 0, s * 0.36)
    head.box(s * 0.46, 2.42, 0.35, 0.16, 0.38, 0.19, light, s * 0.18, 0, s * 0.60)
  }
  // Rounded full bob lower silhouette at the back (smooth inward-tucked hem, zero square brick)
  if (!underClosedHat) {
    head.cyl(0, 2.04, -0.13, 0.51, 0.26, main, 0.56)
    roundedBackLocks(head, main, light, shade, true)
  }
}

// 6. Flaxen curly hair with fluffy multi-tuft brick-style curl crown & soft conical bangs
function hairM1FlaxCurly(head: Kit, underClosedHat: boolean) {
  const main = 0xdfb982
  const light = 0xf4daa8
  const shade = 0xb88f59

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.05, false, 0.66)
    // Plump fluffy flaxen curl pillows & playful conical curl tufts across the crown
    head.box(-0.20, 3.04, 0.06, 0.29, 0.15, 0.32, light, 0.26, 0.10, -0.20)
    head.box(0.20, 3.03, -0.04, 0.29, 0.15, 0.32, main, -0.26, 0.04, 0.18)
    head.box(-0.08, 3.06, -0.20, 0.30, 0.145, 0.30, light, 0.14, -0.22, -0.16)
    head.box(0.22, 2.98, -0.24, 0.26, 0.145, 0.28, shade, -0.32, -0.28, 0.26)
    head.cyl(-0.08, 3.08, -0.04, 0.125, 0.24, light, 0.032, -0.48, -0.12)
    head.cyl(0.15, 3.05, -0.12, 0.115, 0.22, main, 0.030, 0.52, -0.16)
    roundedBackLocks(head, main, light, shade, true)
  }

  if (underClosedHat) {
    head.cyl(-0.22, 2.45, 0.46, 0.042, 0.36, light, 0.145, -0.78, -0.20)
    head.cyl(0.05, 2.43, 0.525, 0.034, 0.34, main, 0.125, -0.24, -0.22)
    head.cyl(0.28, 2.45, 0.43, 0.040, 0.35, light, 0.135, 0.62, -0.24)
  } else {
    head.cyl(-0.23, 2.50, 0.455, 0.042, 0.58, light, 0.165, -0.76, -0.24)
    head.cyl(0.04, 2.49, 0.515, 0.034, 0.54, main, 0.15, -0.22, -0.26)
    head.cyl(0.28, 2.51, 0.435, 0.040, 0.56, light, 0.16, 0.64, -0.26)
  }

  for (const s of sides) {
    head.box(s * 0.48, 2.28, -0.12, 0.23, 0.48, 0.44, main, -s * 0.12)
    head.cyl(s * 0.51, 2.38, 0.24, 0.048, 0.40, light, 0.15, s * 0.34, 0.18)
    head.cyl(s * 0.53, 2.38, -0.12, 0.044, 0.42, light, 0.145, s * 0.68, 0.22)
    head.cyl(s * 0.40, 2.16, -0.40, 0.046, 0.40, shade, 0.15, s * 0.38, 0.32)
  }
}

// 7. Charcoal textured crop with forward-swept layered slabs & crisp tapered locks
function hairM2CharcoalCrop(head: Kit, underClosedHat: boolean) {
  const main = 0x333540
  const light = 0x4d5060
  const shade = 0x22232b

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    // Crisp forward-swept textured crop slabs (research-male.ts solid block craft)
    partedCrownArches(head, main, light, shade, 0.07, true, 0.70)
    head.box(-0.14, 3.04, 0.03, 0.28, 0.14, 0.50, light, 0.24, 0.06, -0.16)
    head.box(0.18, 3.03, -0.05, 0.26, 0.14, 0.48, main, -0.26, 0.04, 0.16)
    head.cyl(-0.02, 3.08, -0.04, 0.115, 0.24, light, 0.030, -0.40, 0.22)
    roundedBackLocks(head, main, light, shade, true)
  }

  if (underClosedHat) {
    head.cyl(-0.22, 2.45, 0.46, 0.036, 0.35, main, 0.13, -0.68, -0.20)
    head.cyl(-0.01, 2.43, 0.528, 0.030, 0.33, light, 0.115, -0.18, -0.22)
    head.cyl(0.22, 2.45, 0.45, 0.036, 0.34, main, 0.125, 0.56, -0.22)
  } else {
    head.cyl(-0.23, 2.51, 0.455, 0.038, 0.56, main, 0.155, -0.68, -0.24)
    head.cyl(-0.01, 2.49, 0.515, 0.032, 0.52, light, 0.14, -0.18, -0.26)
    head.cyl(0.23, 2.51, 0.445, 0.038, 0.54, main, 0.15, 0.58, -0.25)
  }

  for (const s of sides) {
    head.box(s * 0.47, 2.34, -0.11, 0.21, 0.44, 0.42, main, -s * 0.11)
    head.cyl(s * 0.50, 2.42, 0.24, 0.042, 0.36, light, 0.135, s * 0.28, 0.18)
    head.cyl(s * 0.42, 2.22, -0.38, 0.040, 0.38, shade, 0.14, s * 0.34, 0.30)
  }
}

// 8. Copper wolf cut with swept-back feathery crown layers, chunky ahoge & low nape tail
function hairM3CopperWolf(head: Kit, underClosedHat: boolean) {
  const main = 0xb85b35
  const light = 0xd9784a
  const shade = 0x853b1f
  const tie = 0x3a251d

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.05, false, 0.70)
    // Feathery swept-back wolf-cut top layers + signature curved copper ahoge (research-male craft)
    head.box(-0.16, 3.04, -0.04, 0.28, 0.14, 0.56, light, 0.28, -0.06, -0.16)
    head.box(0.18, 3.03, -0.08, 0.27, 0.14, 0.54, main, -0.26, -0.08, 0.16)
    head.box(0.08, 3.12, -0.04, 0.13, 0.16, 0.13, main, -0.28)
    head.box(-0.04, 3.22, -0.05, 0.30, 0.095, 0.125, light, -0.10)
    head.cyl(-0.22, 3.11, -0.05, 0.024, 0.20, light, 0.065, -0.82)
    roundedBackLocks(head, main, light, shade, true)
  }

  if (underClosedHat) {
    head.cyl(-0.22, 2.44, 0.455, 0.038, 0.38, light, 0.14, -0.82, -0.20)
    head.cyl(0.22, 2.44, 0.455, 0.038, 0.38, main, 0.14, 0.78, -0.20)
    head.cyl(0.04, 2.46, 0.51, 0.028, 0.30, light, 0.105, -0.26, -0.22)
  } else {
    head.cyl(-0.23, 2.49, 0.45, 0.040, 0.58, light, 0.165, -0.82, -0.24)
    head.cyl(0.23, 2.49, 0.45, 0.040, 0.58, main, 0.165, 0.78, -0.24)
    head.cyl(0.04, 2.51, 0.51, 0.030, 0.50, light, 0.135, -0.24, -0.25)
  }

  for (const s of sides) {
    head.box(s * 0.48, 2.22, -0.13, 0.24, 0.54, 0.44, main, -s * 0.12)
    head.cyl(s * 0.50, 2.16, 0.26, 0.044, 0.52, light, 0.145, s * 0.22, 0.18)
    head.cyl(s * 0.44, 2.16, -0.38, 0.042, 0.46, shade, 0.15, s * 0.42, 0.34)
  }

  // Low tied wolf-cut tail emerging cleanly from the rounded nape (z <= -0.58)
  head.cyl(0, 2.02, -0.58, 0.11, 0.095, tie, 0.11, 0, 0.30)
  head.cyl(-0.04, 1.75, -0.64, 0.055, 0.32, main, 0.125, 0.18, 0.24)
  head.cyl(0.08, 1.79, -0.62, 0.048, 0.26, light, 0.11, -0.26, 0.28)
}

// 9. Blonde 6/4 curtain-parted hair with sweeping sculpted top slabs & conical curtain locks
function hairM4BlondePart(head: Kit, underClosedHat: boolean) {
  const main = 0xe8cd8e
  const light = 0xf9e7b6
  const shade = 0xc4a466

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    // Classic 6/4 curtain-parted crown directly honoring research-male.ts sweeping slabs
    partedCrownArches(head, main, light, shade, -0.09, true, 0.72)
    head.box(0.17, 3.04, -0.02, 0.33, 0.145, 0.66, light, -0.28, 0.05, 0.16)
    head.box(-0.27, 3.02, -0.02, 0.26, 0.14, 0.64, main, 0.32, 0.05, -0.16)
    roundedBackLocks(head, main, light, shade, true)
  }

  // Signature 6/4 swept curtain bangs
  if (underClosedHat) {
    head.cyl(-0.24, 2.46, 0.45, 0.042, 0.38, light, 0.145, -0.88, -0.20)
    head.cyl(0.24, 2.46, 0.45, 0.042, 0.38, main, 0.145, 0.86, -0.20)
    head.cyl(-0.34, 2.34, 0.37, 0.036, 0.34, light, 0.12, -0.44, -0.14)
    head.cyl(0.34, 2.34, 0.37, 0.036, 0.34, main, 0.12, 0.44, -0.14)
  } else {
    head.cyl(-0.26, 2.51, 0.445, 0.042, 0.58, light, 0.17, -0.88, -0.24)
    head.cyl(0.24, 2.52, 0.445, 0.042, 0.60, main, 0.175, 0.84, -0.24)
    head.cyl(-0.35, 2.36, 0.375, 0.038, 0.44, light, 0.135, -0.44, -0.16)
    head.cyl(0.35, 2.36, 0.375, 0.038, 0.44, main, 0.135, 0.44, -0.16)
  }

  for (const s of sides) {
    head.box(s * 0.48, 2.24, -0.13, 0.23, 0.52, 0.42, main, -s * 0.11)
    head.cyl(s * 0.50, 2.30, 0.24, 0.042, 0.44, light, 0.14, s * 0.22, 0.18)
    head.cyl(s * 0.41, 2.18, -0.39, 0.042, 0.44, shade, 0.145, s * 0.36, 0.30)
  }
}

// 10. Mahogany spiky hair with sculpted crown base & bold radial conical brick-style spikes
function hairM5MahoganySpiky(head: Kit, underClosedHat: boolean) {
  const main = 0x722e25
  const light = 0x984236
  const shade = 0x4d1c16

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0, false, 0.64)
    // Energetic chunky radial brick-style spikes bursting cleanly above the dome (y up to 3.32)
    head.cyl(-0.25, 2.98, 0.22, 0.145, 0.34, main, 0.028, 0.48, 0.24)
    head.cyl(0.02, 3.04, -0.02, 0.155, 0.36, light, 0.028, -0.16, -0.10)
    head.cyl(0.26, 2.98, 0.20, 0.145, 0.34, light, 0.028, -0.48, 0.20)
    head.cyl(-0.24, 3.00, -0.18, 0.15, 0.35, shade, 0.030, 0.42, -0.32)
    head.cyl(0.24, 2.98, -0.22, 0.145, 0.34, main, 0.030, -0.44, -0.34)
    head.cyl(-0.02, 2.96, -0.34, 0.145, 0.33, light, 0.028, 0.08, -0.54)
    head.cyl(-0.38, 2.90, -0.06, 0.135, 0.30, light, 0.028, 0.66, -0.10)
    head.cyl(0.38, 2.90, -0.08, 0.135, 0.30, main, 0.028, -0.66, -0.12)
    roundedBackLocks(head, main, light, shade, true)
  }

  if (underClosedHat) {
    // Kept cleanly below y = 2.74 so deerstalker/bucket/straw hat crowns enclose with zero clipping
    head.cyl(-0.24, 2.43, 0.45, 0.035, 0.34, main, 0.13, -0.76, -0.20)
    head.cyl(-0.01, 2.41, 0.515, 0.032, 0.33, light, 0.12, -0.22, -0.22)
    head.cyl(0.24, 2.43, 0.44, 0.035, 0.34, main, 0.13, 0.72, -0.20)
  } else {
    head.cyl(-0.25, 2.50, 0.445, 0.036, 0.58, main, 0.16, -0.76, -0.25)
    head.cyl(-0.01, 2.48, 0.51, 0.032, 0.55, light, 0.15, -0.20, -0.27)
    head.cyl(0.25, 2.50, 0.44, 0.036, 0.58, main, 0.16, 0.72, -0.25)
  }

  for (const s of sides) {
    head.box(s * 0.48, 2.30, -0.12, 0.22, 0.46, 0.40, main, -s * 0.11)
    head.cyl(s * 0.50, 2.38, 0.23, 0.040, 0.38, light, 0.14, s * 0.36, 0.18)
    head.cyl(s * 0.42, 2.24, -0.38, 0.040, 0.40, shade, 0.145, s * 0.38, 0.32)
  }
}

// 11. Sakura-pink airy bangs & twin cascading spiral drill twintails behind shoulders
function hairF6SakuraTwintails(head: Kit, underClosedHat: boolean) {
  const main = 0xf2acc2
  const light = 0xffd4e3
  const shade = 0xc67892

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0, false, 0.68)
    for (const s of sides) {
      head.box(s * 0.20, 3.04, -0.02, 0.25, 0.13, 0.56, light, -s * 0.28, 0.04, -s * 0.06)
    }
    head.box(0, 2.34, -0.50, 0.70, 0.36, 0.19, main, 0, -0.16)
  }

  // Airy straight bangs with delicate parting accents
  if (underClosedHat) {
    head.box(0, 2.52, 0.512, 0.44, 0.19, 0.14, light)
    for (const s of sides) {
      head.box(s * 0.22, 2.52, 0.502, 0.20, 0.20, 0.14, main, s * 0.22, 0, s * 0.26)
    }
    head.flat(-0.07, 2.52, 0.580, 0.042, 0.145, 0.018, shade)
    head.flat(0.09, 2.52, 0.580, 0.038, 0.140, 0.018, shade)
  } else {
    head.box(0, 2.58, 0.488, 0.46, 0.36, 0.17, light, 0, -0.22)
    for (const s of sides) {
      head.box(s * 0.23, 2.59, 0.48, 0.24, 0.36, 0.17, main, s * 0.18, -0.22, s * 0.26)
    }
    head.flat(-0.07, 2.59, 0.568, 0.046, 0.24, 0.022, shade)
    head.flat(0.09, 2.59, 0.568, 0.042, 0.22, 0.022, shade)
  }

  // Light rear center sheet (strictly z <= -0.40)
  head.box(0, 1.56, -0.50, 0.64, 0.80, 0.18, main)
  head.box(0, 1.20, -0.52, 0.58, 0.42, 0.16, shade)

  for (const s of sides) {
    // Cheek-framing front locks
    head.box(s * 0.43, 2.48, 0.39, 0.19, 0.30, 0.19, light, s * 0.34, 0, s * 0.54)
    head.box(s * 0.48, 2.16, -0.14, 0.23, 0.60, 0.40, main, s * 0.08, 0, -s * 0.28)
    head.box(s * 0.49, 1.94, 0.26, 0.15, 0.62, 0.19, light, s * 0.06, 0, s * 0.46)
    head.cyl(s * 0.48, 1.76, 0.28, 0.042, 0.22, main, 0.078, -s * 0.12)

    // Twin spiral drill curls descending behind the shoulders (all front faces z <= -0.40)
    head.cyl(s * 0.52, 2.04, -0.46, 0.115, 0.24, shade, 0.14, s * 0.42, 0.28)
    head.cyl(s * 0.64, 1.82, -0.56, 0.15, 0.24, main, 0.135, s * 0.24, 0.12)
    head.cyl(s * 0.68, 1.74, -0.57, 0.125, 0.10, shade, 0.135, -s * 0.12, 0.08)
    head.cyl(s * 0.72, 1.60, -0.58, 0.165, 0.25, light, 0.15, -s * 0.26, 0.08)
    head.cyl(s * 0.69, 1.52, -0.58, 0.135, 0.10, shade, 0.145, s * 0.14, 0.02)
    head.cyl(s * 0.66, 1.38, -0.58, 0.155, 0.25, main, 0.165, s * 0.28, -0.06)
    head.cyl(s * 0.70, 1.30, -0.59, 0.13, 0.10, shade, 0.14, -s * 0.14, 0.02)
    head.cyl(s * 0.73, 1.16, -0.59, 0.145, 0.25, light, 0.155, -s * 0.28, 0.06)
    head.cyl(s * 0.67, 0.90, -0.58, 0.042, 0.28, shade, 0.14, s * 0.22, -0.08)
  }
}

// 12. Lavender blunt bangs, jaw-length hime-cut sidelocks & sleek waist-length straight back hair
function hairF7LavenderHime(head: Kit, underClosedHat: boolean) {
  const main = 0xa690d4
  const light = 0xd0c1f0
  const shade = 0x755fa6

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0, false, 0.70)
    for (const s of sides) {
      head.box(s * 0.22, 3.04, -0.04, 0.24, 0.13, 0.58, light, -s * 0.30, 0.02, -s * 0.06)
    }
    head.box(0, 2.34, -0.50, 0.74, 0.36, 0.20, main, 0, -0.18)
  }

  // Crisp blunt bangs
  if (underClosedHat) {
    head.box(0, 2.525, 0.515, 0.52, 0.185, 0.14, main)
    for (const s of sides) {
      head.box(s * 0.22, 2.525, 0.512, 0.18, 0.174, 0.135, light, 0, 0, s * 0.22)
    }
  } else {
    head.box(0, 2.585, 0.49, 0.52, 0.355, 0.17, main, 0, -0.22)
    for (const s of sides) {
      head.box(s * 0.22, 2.59, 0.482, 0.22, 0.355, 0.168, light, s * 0.10, -0.22, s * 0.24)
    }
    head.flat(0, 2.71, 0.568, 0.46, 0.048, 0.024, light)
  }

  for (const s of sides) {
    // Signature straight jaw-length blunt hime sidelocks
    head.box(s * 0.43, 2.48, 0.39, 0.19, 0.30, 0.19, light, s * 0.30, 0, s * 0.52)
    head.box(s * 0.505, 2.04, 0.26, 0.165, 0.52, 0.21, main, 0, 0, s * 0.44)
    head.flat(s * 0.51, 2.045, 0.320, 0.155, 0.045, 0.11, shade, 0, 0, s * 0.44)
    head.box(s * 0.48, 2.15, -0.14, 0.23, 0.62, 0.40, main, s * 0.07, 0, -s * 0.28)

    // Sleek straight waist-length side panels behind torso (z <= -0.40)
    head.box(s * 0.36, 1.54, -0.49, 0.28, 0.90, 0.18, light, s * 0.04)
    head.box(s * 0.35, 0.98, -0.51, 0.28, 0.60, 0.16, main, s * 0.02)
    head.box(s * 0.33, 0.86, -0.526, 0.24, 0.18, 0.14, shade)
  }

  head.box(0, 1.48, -0.50, 0.78, 0.96, 0.18, main)
  head.box(0, 0.96, -0.52, 0.76, 0.58, 0.16, shade)
  head.flat(0, 1.76, -0.598, 0.74, 0.095, 0.036, light)
  head.flat(0, 1.24, -0.608, 0.70, 0.085, 0.032, light)
}

// 13. Mint-green side-parted wavy bangs, left accent braid & jaw-length curled vintage doll bob
function hairF8MintDollBob(head: Kit, underClosedHat: boolean) {
  const main = 0x76c2b3
  const light = 0xa8e2d6
  const shade = 0x498f82

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.07, false, 0.68)
    head.box(0.14, 3.04, 0.02, 0.32, 0.14, 0.52, light, -0.26, 0.04, 0.12)
    head.box(-0.20, 3.03, -0.02, 0.28, 0.14, 0.50, main, 0.28, 0.04, -0.14)
    head.cyl(0, 2.02, -0.14, 0.535, 0.30, main, 0.575)
    roundedBackLocks(head, main, light, shade, true)
  }

  if (underClosedHat) {
    head.box(-0.18, 2.52, 0.498, 0.32, 0.20, 0.15, light, -0.42, 0, -0.26)
    head.box(0.18, 2.53, 0.492, 0.30, 0.20, 0.15, main, 0.36, 0, 0.28)
    head.cyl(-0.02, 2.48, 0.535, 0.036, 0.24, light, 0.105, -0.24, -0.18)
  } else {
    head.box(-0.20, 2.58, 0.478, 0.36, 0.36, 0.175, light, -0.38, -0.24, -0.28)
    head.box(0.21, 2.59, 0.472, 0.34, 0.35, 0.175, main, 0.34, -0.24, 0.28)
    head.box(0.01, 2.56, 0.515, 0.18, 0.34, 0.15, shade, -0.18, -0.22)
  }

  for (const s of sides) {
    head.box(s * 0.44, 2.46, 0.37, 0.18, 0.34, 0.19, light, s * 0.28, 0, s * 0.56)
    head.box(s * 0.535, 2.12, 0.14, 0.21, 0.58, 0.34, main, s * 0.10, 0, s * 0.28)
    head.box(s * 0.49, 2.12, -0.16, 0.25, 0.62, 0.42, main, s * 0.14, 0, -s * 0.32)
    // Curled inward doll-bob lower hem + delicate outer flip
    head.box(s * 0.48, 1.98, 0.22, 0.18, 0.22, 0.26, light, -s * 0.46, 0, s * 0.34)
    head.cyl(s * 0.58, 1.97, 0.06, 0.038, 0.20, light, 0.095, s * 0.62, 0.12)
  }

  // Delicate thin accent braid on viewer's left temple
  for (let i = 0; i < 4; i++) {
    const alt = i % 2 === 0 ? 1 : -1
    head.box(
      -0.56 + alt * 0.018,
      2.46 - i * 0.105,
      0.28,
      0.095,
      0.12,
      0.092,
      i % 2 === 0 ? light : shade,
      alt * 0.48,
      0,
      -0.35,
    )
  }
  head.cyl(-0.56, 1.98, 0.28, 0.024, 0.12, light, 0.052, 0.14)
}

// 14. Sapphire-indigo side-swept bangs, left half-up braid & romantic waist-length big waves
function hairF9SapphireHalfup(head: Kit, underClosedHat: boolean) {
  const main = 0x364f82
  const light = 0x5d7db8
  const shade = 0x1f3157

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.06, true, 0.68)
    head.box(-0.18, 3.04, 0.04, 0.30, 0.14, 0.48, light, 0.28, 0.08, -0.18)
    head.box(0.20, 3.03, -0.04, 0.30, 0.14, 0.48, main, -0.28, 0.04, 0.18)
    head.box(0, 2.34, -0.52, 0.78, 0.38, 0.20, main, 0, -0.18)
    // Rear half-up gathered knot (omitted under closed hats to keep occiput z >= -0.575)
    head.box(0, 2.32, -0.57, 0.30, 0.12, 0.11, light)
    head.box(0, 2.33, -0.60, 0.10, 0.116, 0.08, shade)
  }

  if (underClosedHat) {
    head.box(-0.18, 2.53, 0.496, 0.34, 0.21, 0.15, light, -0.44, 0, -0.26)
    head.box(0.20, 2.54, 0.488, 0.28, 0.20, 0.15, main, 0.40, 0, 0.28)
    head.box(0.02, 2.52, 0.532, 0.16, 0.19, 0.125, shade, -0.22)
  } else {
    head.box(-0.20, 2.58, 0.475, 0.38, 0.37, 0.18, light, -0.40, -0.24, -0.28)
    head.box(0.22, 2.59, 0.47, 0.32, 0.36, 0.18, main, 0.38, -0.24, 0.28)
    head.box(0.02, 2.56, 0.512, 0.19, 0.35, 0.155, shade, -0.18, -0.22)
  }

  // Left-side braided half-up band sweeping neatly below the hat rim toward the back
  for (let i = 0; i < 4; i++) {
    const alt = i % 2 === 0 ? 1 : -1
    head.box(
      -0.57 + i * 0.025,
      2.46 - i * 0.03,
      0.18 - i * 0.18,
      0.095,
      0.105,
      0.16,
      i % 2 === 0 ? light : main,
      alt * 0.32,
      0.18,
      -0.24,
    )
  }

  for (const s of sides) {
    // Wavy cheek-framing front locks
    head.box(s * 0.42, 2.48, 0.40, 0.20, 0.32, 0.19, light, s * 0.38, 0, s * 0.56)
    head.box(s * 0.50, 2.24, 0.26, 0.18, 0.46, 0.23, main, s * 0.16)
    head.box(s * 0.49, 2.02, 0.31, 0.15, 0.26, 0.175, light, -s * 0.40)
    head.box(s * 0.47, 1.84, 0.33, 0.135, 0.22, 0.155, main, s * 0.42)
    head.cyl(s * 0.49, 1.66, 0.32, 0.038, 0.20, light, 0.075, -s * 0.28)

    // Romantic big-wave rear side cascades (strictly z <= -0.40)
    head.box(s * 0.45, 1.98, -0.17, 0.23, 0.72, 0.38, main, -s * 0.08, 0, -s * 0.24)
    head.box(s * 0.38, 1.64, -0.516, 0.32, 0.68, 0.21, light, s * 0.22)
    head.box(s * 0.42, 1.28, -0.54, 0.32, 0.44, 0.20, main, -s * 0.40)
    head.box(s * 0.36, 1.00, -0.56, 0.27, 0.34, 0.18, light, s * 0.44)
    head.cyl(s * 0.33, 0.84, -0.57, 0.052, 0.24, shade, 0.115, -s * 0.34)
  }

  head.box(0, 1.62, -0.505, 0.84, 0.86, 0.20, main)
  head.box(0, 1.24, -0.535, 0.88, 0.44, 0.20, shade)
  head.box(0, 0.98, -0.555, 0.78, 0.30, 0.18, light)
  head.flat(0, 1.78, -0.612, 0.76, 0.09, 0.032, light)
}

// 15. Rosewood cocoa-brown center-parted bangs, curled tendrils & low braided twin buns behind ears
function hairF10RosewoodBuns(head: Kit, underClosedHat: boolean) {
  const main = 0x6d4145
  const light = 0x986469
  const shade = 0x462529

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0, false, 0.68)
    for (const s of sides) {
      head.box(s * 0.22, 3.04, -0.02, 0.24, 0.135, 0.56, light, -s * 0.30, 0.04, -s * 0.08)
    }
    roundedBackLocks(head, main, light, shade, true)
  }

  // Light center-parted curtain bangs
  if (underClosedHat) {
    for (const s of sides) {
      head.box(s * 0.22, 2.53, 0.492, 0.28, 0.20, 0.15, s < 0 ? light : main, s * 0.48, 0, s * 0.28)
    }
  } else {
    for (const s of sides) {
      head.box(s * 0.24, 2.59, 0.472, 0.32, 0.36, 0.175, s < 0 ? light : main, s * 0.44, -0.24, s * 0.30)
      head.cyl(s * 0.16, 2.48, 0.505, 0.028, 0.32, light, 0.095, s * 0.52, -0.20)
    }
  }

  for (const s of sides) {
    // Softly curled cheek tendrils
    head.box(s * 0.44, 2.46, 0.38, 0.19, 0.32, 0.19, light, s * 0.36, 0, s * 0.54)
    head.box(s * 0.49, 2.22, 0.25, 0.14, 0.34, 0.18, main, s * 0.18)
    head.box(s * 0.47, 2.04, 0.31, 0.115, 0.19, 0.15, light, -s * 0.42)
    head.cyl(s * 0.49, 1.94, 0.32, 0.028, 0.14, shade, 0.062, s * 0.38)

    // Gathered side wrap leading into low neck-side braided buns (y = 1.95..2.28 << closed-hat rim 2.62)
    head.box(s * 0.47, 2.16, -0.14, 0.22, 0.56, 0.38, main, s * 0.10, 0, -s * 0.28)
    head.cyl(s * 0.54, 1.98, -0.22, 0.195, 0.28, main, 0.185, s * 0.22, 0.14)
    head.cyl(s * 0.53, 1.95, -0.22, 0.155, 0.08, shade, 0.175, s * 0.20, 0.14)
    // Sculpted braided-twist surface blocks wrapping each low bun
    head.box(s * 0.62, 2.06, -0.14, 0.13, 0.14, 0.16, light, s * 0.48, 0.22, s * 0.35)
    head.box(s * 0.58, 2.15, -0.28, 0.15, 0.13, 0.16, shade, -s * 0.42, -0.18, -s * 0.30)
    head.box(s * 0.50, 1.99, -0.32, 0.16, 0.12, 0.15, light, s * 0.36, 0.24, -s * 0.40)
  }
}

// 16. Rabbit creamy pastel-pink low floppy twin ponytails with pink ribbons
function hairA1RabbitTwintails(head: Kit, underClosedHat: boolean) {
  const main = 0xf4c4c8
  const light = 0xffdfe2
  const shade = 0xd6969d
  const ribbon = 0xe87b92
  const ribbonDark = 0xc95a73

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.02, false, 0.66)
    roundedBackLocks(head, main, light, shade, true)
  }

  // Soft airy parted bangs
  if (underClosedHat) {
    head.box(-0.16, 2.53, 0.502, 0.30, 0.21, 0.145, light, -0.44, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.26, 0.20, 0.140, main, 0.40, 0, 0.22)
    head.box(0.01, 2.50, 0.534, 0.14, 0.19, 0.118, shade, -0.18)
  } else {
    head.box(-0.18, 2.59, 0.476, 0.34, 0.37, 0.175, light, -0.40, -0.24, -0.24)
    head.box(0.20, 2.60, 0.466, 0.31, 0.36, 0.170, main, 0.36, -0.24, 0.26)
    head.box(0.01, 2.56, 0.514, 0.18, 0.35, 0.150, shade, -0.16, -0.22)
  }

  for (const s of sides) {
    // Cheek-framing front strands
    head.box(s * 0.44, 2.42, 0.35, 0.18, 0.36, 0.18, light, s * 0.32, 0, s * 0.48)
    head.box(s * 0.48, 2.16, 0.24, 0.14, 0.34, 0.16, main, s * 0.14)
    head.cyl(s * 0.46, 1.94, 0.26, 0.030, 0.18, shade, 0.068, -s * 0.22)

    // Low ribbon ties below ears (y = 2.02 << hat rim 2.62) + floppy bunny-ear low long ponytails behind shoulders
    head.box(s * 0.49, 2.12, -0.16, 0.21, 0.44, 0.34, main, s * 0.12, 0, -s * 0.24)
    head.box(s * 0.56, 2.00, -0.26, 0.14, 0.10, 0.12, ribbonDark)
    head.box(s * 0.62, 2.04, -0.22, 0.16, 0.12, 0.08, ribbon, s * 0.32, 0, s * 0.24)
    head.box(s * 0.58, 1.92, -0.24, 0.08, 0.18, 0.06, ribbon, s * 0.26)

    // Long softly waving low twintails draping behind shoulders (strictly z <= -0.40)
    head.box(s * 0.52, 1.72, -0.48, 0.24, 0.52, 0.22, main, -s * 0.18, 0.14)
    head.box(s * 0.58, 1.38, -0.52, 0.26, 0.44, 0.20, light, s * 0.24, 0.12)
    head.box(s * 0.54, 1.08, -0.55, 0.22, 0.34, 0.18, main, -s * 0.28, 0.10)
    head.cyl(s * 0.50, 0.88, -0.57, 0.045, 0.24, shade, 0.105, s * 0.30)
  }
}

// 17. Sheep fluffy cream lamb-wool short-medium curls below ears
function hairA2SheepCurls(head: Kit, underClosedHat: boolean) {
  const main = 0xf5ebd2
  const light = 0xfff8e8
  const shade = 0xd8c6a1

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.02, true, 0.68)
    for (const s of sides) {
      head.box(s * 0.24, 3.04, 0.01, 0.26, 0.14, 0.54, s > 0 ? light : main, -s * 0.32, 0.04, -s * 0.08)
    }
    roundedBackLocks(head, main, light, shade, true)
  }

  // Fluffy soft curly bangs
  if (underClosedHat) {
    head.box(-0.15, 2.52, 0.502, 0.29, 0.21, 0.145, light, -0.42, 0, -0.22)
    head.box(0.17, 2.53, 0.488, 0.27, 0.20, 0.140, main, 0.42, 0, 0.24)
    head.box(0.0, 2.49, 0.532, 0.16, 0.18, 0.118, shade, 0.16)
  } else {
    head.box(-0.18, 2.58, 0.476, 0.34, 0.36, 0.178, light, -0.38, -0.22, -0.24)
    head.box(0.20, 2.59, 0.466, 0.32, 0.35, 0.172, main, 0.38, -0.22, 0.26)
    head.box(0.0, 2.54, 0.514, 0.19, 0.33, 0.152, shade, 0.14, -0.20)
  }

  for (const s of sides) {
    // Fluffy rounded sheep-wool curl clusters around and below the ears (y = 1.98..2.44)
    head.box(s * 0.46, 2.40, 0.32, 0.20, 0.30, 0.22, light, s * 0.34, 0, s * 0.42)
    head.box(s * 0.54, 2.18, 0.16, 0.22, 0.28, 0.24, main, -s * 0.28, 0.12, s * 0.22)
    head.box(s * 0.52, 2.02, 0.02, 0.24, 0.24, 0.26, light, s * 0.38, -0.14, -s * 0.18)
    head.box(s * 0.44, 1.98, -0.24, 0.24, 0.26, 0.28, shade, -s * 0.32, 0.16, -s * 0.32)
    head.box(s * 0.56, 2.26, -0.16, 0.20, 0.26, 0.24, light, s * 0.24, -0.10, -s * 0.26)
  }
  // Fluffy back-nape lamb curls
  head.box(0, 2.02, -0.46, 0.56, 0.28, 0.22, main)
  head.box(0, 1.96, -0.49, 0.44, 0.20, 0.18, shade)
}

// 18. Cat milk-tea brown bob with playful outward-flicked cat-tail tips
function hairA3CatFlick(head: Kit, underClosedHat: boolean) {
  const main = 0xc99c74
  const light = 0xe5be98
  const shade = 0x9e714c

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.05, false, 0.66)
    roundedBackLocks(head, main, light, shade, true)
  }

  // Light wispy bangs
  if (underClosedHat) {
    head.box(-0.15, 2.53, 0.502, 0.30, 0.21, 0.145, light, -0.44, 0, -0.20)
    head.box(0.18, 2.54, 0.488, 0.26, 0.20, 0.140, main, 0.38, 0, 0.22)
    head.box(0.01, 2.50, 0.532, 0.15, 0.19, 0.118, shade, -0.22)
  } else {
    head.box(-0.18, 2.59, 0.476, 0.34, 0.37, 0.175, light, -0.42, -0.24, -0.24)
    head.box(0.20, 2.60, 0.466, 0.31, 0.36, 0.170, main, 0.38, -0.24, 0.26)
    head.box(0.01, 2.55, 0.514, 0.18, 0.35, 0.150, shade, -0.18, -0.22)
  }

  for (const s of sides) {
    // Sleek side bob framing cheeks
    head.box(s * 0.45, 2.40, 0.34, 0.18, 0.36, 0.20, light, s * 0.26, 0, s * 0.44)
    head.box(s * 0.48, 2.16, 0.10, 0.18, 0.38, 0.34, main, s * 0.12)
    // Signature playful outward-flicked cat-tail ends below ears
    head.cyl(s * 0.57, 2.02, 0.18, 0.032, 0.22, light, 0.082, -s * 0.72, 0.16)
    head.cyl(s * 0.56, 1.98, -0.10, 0.034, 0.24, main, 0.088, -s * 0.68, -0.18)
    head.cyl(s * 0.48, 1.94, -0.32, 0.034, 0.20, shade, 0.082, -s * 0.56, -0.26)
  }
}

// 19. Dog warm caramel-brown fluffy floppy-ear wavy short-medium hair
function hairA4DogWaves(head: Kit, underClosedHat: boolean) {
  const main = 0xb57745
  const light = 0xd49967
  const shade = 0x875229

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.06, false, 0.68)
    roundedBackLocks(head, main, light, shade, true)
  }

  // Relaxed parted puppy-fluff bangs
  if (underClosedHat) {
    head.box(-0.18, 2.53, 0.502, 0.32, 0.21, 0.145, light, -0.46, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.28, 0.20, 0.140, main, 0.42, 0, 0.24)
    head.box(-0.02, 2.50, 0.532, 0.16, 0.18, 0.118, shade, -0.20)
  } else {
    head.box(-0.20, 2.59, 0.476, 0.36, 0.37, 0.178, light, -0.44, -0.24, -0.26)
    head.box(0.20, 2.60, 0.466, 0.32, 0.36, 0.172, main, 0.40, -0.24, 0.28)
    head.box(-0.02, 2.55, 0.514, 0.19, 0.34, 0.152, shade, -0.18, -0.22)
  }

  for (const s of sides) {
    // Full floppy-dog-ear silhouette soft waves draping beside the ears and jaw
    head.box(s * 0.46, 2.40, 0.28, 0.20, 0.34, 0.24, light, s * 0.30, 0, s * 0.38)
    head.box(s * 0.54, 2.16, 0.04, 0.22, 0.40, 0.38, main, -s * 0.18, 0.08, s * 0.14)
    head.box(s * 0.55, 1.98, -0.06, 0.21, 0.24, 0.32, light, s * 0.26, -0.10, -s * 0.16)
    head.cyl(s * 0.52, 1.90, 0.12, 0.034, 0.20, shade, 0.082, -s * 0.46, 0.18)
    head.cyl(s * 0.48, 1.90, -0.24, 0.036, 0.22, shade, 0.086, -s * 0.40, -0.20)
  }
  head.box(0, 2.02, -0.46, 0.58, 0.28, 0.20, shade)
}

// 20. Hamster honey-gold plump inward-curving apple bob
function hairA5HamsterBob(head: Kit, underClosedHat: boolean) {
  const main = 0xe6be7c
  const light = 0xf8db9f
  const shade = 0xc29352

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0, false, 0.68)
    roundedBackLocks(head, main, light, shade, true)
  }

  // Full soft straight bangs
  if (underClosedHat) {
    head.box(0, 2.53, 0.504, 0.56, 0.20, 0.145, main)
    head.box(-0.16, 2.55, 0.528, 0.22, 0.17, 0.115, light, -0.18)
    head.box(0.16, 2.55, 0.528, 0.22, 0.17, 0.115, light, 0.18)
  } else {
    head.box(0, 2.60, 0.478, 0.60, 0.35, 0.175, main, 0, -0.22)
    head.box(-0.18, 2.62, 0.498, 0.24, 0.31, 0.148, light, -0.16, -0.22)
    head.box(0.18, 2.62, 0.498, 0.24, 0.31, 0.148, light, 0.16, -0.22)
  }

  for (const s of sides) {
    // Plump rounded apple-bob sides curving snugly inward around cheeks like hamster cheeks
    head.box(s * 0.46, 2.40, 0.26, 0.20, 0.36, 0.28, light, s * 0.20, 0, s * 0.30)
    head.box(s * 0.51, 2.18, 0.08, 0.21, 0.34, 0.42, main, -s * 0.14)
    head.box(s * 0.45, 2.02, 0.18, 0.19, 0.20, 0.32, light, s * 0.44, 0.14, s * 0.24)
    head.box(s * 0.41, 2.00, -0.18, 0.22, 0.24, 0.30, shade, s * 0.30, -0.12, -s * 0.22)
  }
  head.box(0, 2.04, -0.45, 0.58, 0.26, 0.20, main)
}

// 21. Peach warm pastel-peach ombre petite short low twintails with fresh green peach-leaf ties
function hairFr1PeachTwintails(head: Kit, underClosedHat: boolean) {
  const main = 0xf4a690
  const light = 0xfcd5bf
  const shade = 0xd6806b
  const leaf = 0x67ae54
  const leafDark = 0x4b873c

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.04, false, 0.66)
    roundedBackLocks(head, main, light, shade, true)
  }

  // Soft wispy side-swept peach bangs
  if (underClosedHat) {
    head.box(-0.16, 2.53, 0.502, 0.30, 0.21, 0.145, light, -0.44, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.26, 0.20, 0.140, main, 0.40, 0, 0.22)
    head.box(0.01, 2.50, 0.534, 0.14, 0.19, 0.118, shade, -0.18)
  } else {
    head.box(-0.18, 2.59, 0.476, 0.34, 0.37, 0.175, light, -0.40, -0.24, -0.24)
    head.box(0.20, 2.60, 0.466, 0.31, 0.36, 0.170, main, 0.36, -0.24, 0.26)
    head.box(0.01, 2.56, 0.514, 0.18, 0.35, 0.150, shade, -0.16, -0.22)
  }

  for (const s of sides) {
    // Soft cheek-framing front strands
    head.box(s * 0.44, 2.42, 0.35, 0.18, 0.36, 0.18, light, s * 0.32, 0, s * 0.48)
    head.box(s * 0.48, 2.16, 0.24, 0.14, 0.32, 0.16, main, s * 0.14)
    head.cyl(s * 0.46, 1.94, 0.26, 0.030, 0.17, shade, 0.068, -s * 0.22)

    // Low green peach-leaf hair ties below ears (y = 2.02 << hat rim 2.62) + petite short flared pigtail tufts
    head.box(s * 0.49, 2.12, -0.14, 0.21, 0.44, 0.34, main, s * 0.12, 0, -s * 0.24)
    head.box(s * 0.56, 2.02, -0.18, 0.13, 0.09, 0.11, leafDark)
    head.box(s * 0.65, 2.07, -0.14, 0.17, 0.075, 0.06, leaf, s * 0.42, 0, s * 0.20)
    head.box(s * 0.62, 1.98, -0.16, 0.15, 0.068, 0.055, leafDark, -s * 0.36, 0, s * 0.18)

    // Short cute flared peach-to-cream pigtail tufts resting right above shoulder level (no long back hair)
    head.box(s * 0.57, 1.85, -0.20, 0.22, 0.24, 0.19, main, -s * 0.22, 0.10)
    head.cyl(s * 0.59, 1.69, -0.21, 0.038, 0.20, light, 0.105, -s * 0.26, 0.08)
  }
  head.box(0, 2.04, -0.44, 0.56, 0.26, 0.19, shade)
}

// 22. Lemon sunny golden-blond energetic short layered hair
function hairFr2LemonBob(head: Kit, underClosedHat: boolean) {
  const main = 0xf2d468
  const light = 0xfef1a6
  const shade = 0xcfa438

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.08, true, 0.66)
    head.box(-0.14, 3.04, 0.04, 0.30, 0.135, 0.48, light, 0.28, 0.06, -0.14)
    head.box(0.20, 3.02, -0.02, 0.28, 0.135, 0.48, main, -0.26, 0.04, 0.16)
    roundedBackLocks(head, main, light, shade, false)
  }

  // Breezy layered side-parted lemon bangs
  if (underClosedHat) {
    head.box(-0.18, 2.53, 0.502, 0.32, 0.20, 0.145, light, -0.46, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.28, 0.19, 0.140, main, 0.42, 0, 0.24)
    head.box(-0.02, 2.50, 0.532, 0.15, 0.18, 0.118, shade, -0.22)
  } else {
    head.box(-0.20, 2.59, 0.476, 0.36, 0.36, 0.178, light, -0.42, -0.24, -0.26)
    head.box(0.20, 2.60, 0.466, 0.32, 0.35, 0.172, main, 0.38, -0.24, 0.28)
    head.box(-0.02, 2.55, 0.514, 0.18, 0.33, 0.152, shade, -0.20, -0.22)
  }

  for (const s of sides) {
    // Tapered ear-side short locks + light feathered nape tips
    head.box(s * 0.45, 2.40, 0.28, 0.19, 0.32, 0.24, light, s * 0.28, 0, s * 0.38)
    head.box(s * 0.50, 2.18, 0.04, 0.18, 0.32, 0.34, main, -s * 0.16, 0.06, s * 0.12)
    head.cyl(s * 0.49, 1.98, 0.12, 0.030, 0.18, light, 0.074, -s * 0.48, 0.16)
    head.cyl(s * 0.46, 1.96, -0.24, 0.034, 0.20, shade, 0.080, -s * 0.38, -0.20)
  }
  head.box(0, 2.04, -0.45, 0.54, 0.26, 0.19, shade)
}

// 23. Watermelon cocoa-brown bob with watermelon-red dipped tips & low emerald-tied twin buns
function hairFr3WatermelonBuns(head: Kit, underClosedHat: boolean) {
  const main = 0x5c382e
  const light = 0x805346
  const shade = 0x3e221a
  const redTip = 0xe85a63
  const redDark = 0xc43f48
  const greenTie = 0x3c9656
  const greenDark = 0x266b3a

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0, false, 0.67)
    for (const s of sides) {
      head.box(s * 0.22, 3.04, -0.02, 0.24, 0.135, 0.54, light, -s * 0.30, 0.04, -s * 0.08)
    }
    roundedBackLocks(head, main, light, shade, true)
  }

  // Airy bangs with playful watermelon-red center dip highlight
  if (underClosedHat) {
    head.box(0, 2.53, 0.504, 0.56, 0.19, 0.142, main)
    head.box(0, 2.50, 0.526, 0.15, 0.09, 0.112, redTip)
  } else {
    head.box(0, 2.60, 0.478, 0.60, 0.34, 0.172, main, 0, -0.22)
    head.box(-0.18, 2.62, 0.506, 0.22, 0.28, 0.144, light, -0.16, -0.22)
    head.box(0.18, 2.62, 0.506, 0.22, 0.28, 0.144, light, 0.16, -0.22)
    head.box(0, 2.53, 0.514, 0.15, 0.12, 0.128, redTip, 0, -0.22)
  }

  for (const s of sides) {
    // Cheek-framing strands with watermelon-red dipped tips
    head.box(s * 0.44, 2.44, 0.37, 0.18, 0.32, 0.18, light, s * 0.34, 0, s * 0.52)
    head.box(s * 0.48, 2.20, 0.25, 0.14, 0.30, 0.17, main, s * 0.16)
    head.box(s * 0.46, 2.01, 0.29, 0.13, 0.17, 0.15, redTip, -s * 0.38)

    // Low twin buns below ear level (y = 1.94..2.22 << closed-hat rim 2.62) + green striped scrunchie
    head.box(s * 0.47, 2.16, -0.14, 0.21, 0.50, 0.36, main, s * 0.10, 0, -s * 0.26)
    head.cyl(s * 0.52, 2.06, -0.18, 0.135, 0.085, greenTie, 0.135, s * 0.32, 0.12)
    head.cyl(s * 0.525, 2.06, -0.18, 0.142, 0.028, greenDark, 0.142, s * 0.32, 0.12)
    head.cyl(s * 0.59, 1.97, -0.21, 0.185, 0.24, main, 0.175, s * 0.24, 0.14)
    head.cyl(s * 0.595, 1.91, -0.22, 0.168, 0.12, redTip, 0.145, s * 0.24, 0.14)
    head.cyl(s * 0.60, 1.88, -0.22, 0.132, 0.06, redDark, 0.115, s * 0.24, 0.14)
  }
}

// 24. Ocean coral-shell seafoam-aqua wavy shoulder bob with coral-pink dipped tips & pearl hairpins
function hairOc1CoralWaves(head: Kit, underClosedHat: boolean) {
  const main = 0x89d6cc
  const light = 0xbef0e8
  const shade = 0x5ca8a0
  const coral = 0xf2a09a
  const coralShade = 0xd9807a
  const pearl = 0xfffaf2

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.04, false, 0.67)
    for (const s of sides) {
      head.box(s * 0.22, 3.04, 0.0, 0.24, 0.135, 0.54, s < 0 ? light : main, -s * 0.30, 0.04, -s * 0.08)
    }
    roundedBackLocks(head, main, light, shade, true)
  }

  // Soft wispy side-swept seafoam bangs
  if (underClosedHat) {
    head.box(-0.16, 2.53, 0.502, 0.30, 0.21, 0.145, light, -0.44, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.26, 0.20, 0.140, main, 0.40, 0, 0.22)
    head.box(0.01, 2.50, 0.534, 0.14, 0.19, 0.118, shade, -0.18)
  } else {
    head.box(-0.18, 2.59, 0.476, 0.34, 0.37, 0.175, light, -0.40, -0.24, -0.24)
    head.box(0.20, 2.60, 0.466, 0.31, 0.36, 0.170, main, 0.36, -0.24, 0.26)
    head.box(0.01, 2.56, 0.514, 0.18, 0.35, 0.150, shade, -0.16, -0.22)
  }

  for (const s of sides) {
    // Soft wavy seafoam cheek-framing locks fading into warm coral-pink curled tips at collarbone height
    head.box(s * 0.45, 2.40, 0.32, 0.19, 0.36, 0.22, light, s * 0.28, 0, s * 0.42)
    head.box(s * 0.52, 2.18, 0.10, 0.20, 0.36, 0.40, main, -s * 0.14)
    head.box(s * 0.51, 2.00, 0.14, 0.20, 0.22, 0.30, coral, s * 0.34, 0.10, s * 0.18)
    head.cyl(s * 0.57, 1.94, 0.04, 0.036, 0.20, coral, 0.088, -s * 0.58, 0.12)
    head.box(s * 0.46, 2.02, -0.20, 0.23, 0.30, 0.30, coralShade, -s * 0.24, -0.10, -s * 0.24)
  }
  head.box(0, 2.02, -0.45, 0.58, 0.26, 0.20, coralShade)

  // Twin glossy white pearl hairpins tucked on viewer's left temple below hat rim
  head.box(-0.55, 2.45, 0.30, 0.056, 0.056, 0.056, pearl, 0.24, 0, 0.42)
  head.box(-0.57, 2.35, 0.26, 0.052, 0.052, 0.052, pearl, 0.24, 0, 0.42)
}

// 25. Ocean deep-navy windswept short layered captain hair with sea-blue highlights
function hairOc2CaptainCrop(head: Kit, underClosedHat: boolean) {
  const main = 0x1e3557
  const light = 0x3b6594
  const shade = 0x122038

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.08, true, 0.66)
    head.box(-0.14, 3.04, 0.04, 0.30, 0.135, 0.48, light, 0.28, 0.06, -0.14)
    head.box(0.20, 3.02, -0.02, 0.28, 0.135, 0.48, main, -0.26, 0.04, 0.16)
    roundedBackLocks(head, main, light, shade, false)
  }

  // Windswept layered side-parted deep-navy bangs with sea-blue highlight
  if (underClosedHat) {
    head.box(-0.18, 2.53, 0.502, 0.32, 0.20, 0.145, light, -0.46, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.28, 0.19, 0.140, main, 0.42, 0, 0.24)
    head.box(-0.02, 2.50, 0.532, 0.15, 0.18, 0.118, shade, -0.22)
  } else {
    head.box(-0.20, 2.59, 0.476, 0.36, 0.36, 0.178, light, -0.42, -0.24, -0.26)
    head.box(0.20, 2.60, 0.466, 0.32, 0.35, 0.172, main, 0.38, -0.24, 0.28)
    head.box(-0.02, 2.55, 0.514, 0.18, 0.33, 0.152, shade, -0.20, -0.22)
  }

  for (const s of sides) {
    head.box(s * 0.45, 2.40, 0.28, 0.19, 0.32, 0.24, light, s * 0.28, 0, s * 0.38)
    head.box(s * 0.50, 2.18, 0.04, 0.18, 0.32, 0.34, main, -s * 0.16, 0.06, s * 0.12)
    head.cyl(s * 0.49, 1.98, 0.12, 0.030, 0.18, light, 0.074, -s * 0.48, 0.16)
    head.cyl(s * 0.46, 1.96, -0.24, 0.034, 0.20, shade, 0.080, -s * 0.38, -0.20)
  }
  head.box(0, 2.04, -0.45, 0.54, 0.26, 0.19, shade)
}

// 26. Ocean dreamy ice-blue to pastel lavender jellyfish-cut bob with wispy collarbone tendrils
function hairOc3JellyfishBob(head: Kit, underClosedHat: boolean) {
  const main = 0x9ec4f5
  const light = 0xcce3ff
  const shade = 0x7699d6
  const lavender = 0xb8a4ec

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0, false, 0.68)
    for (const s of sides) {
      head.box(s * 0.22, 3.04, -0.01, 0.24, 0.135, 0.54, s < 0 ? light : main, -s * 0.30, 0.04, -s * 0.08)
    }
    roundedBackLocks(head, main, light, shade, true)
  }

  // Airy straight-across parted translucent-feel bangs
  if (underClosedHat) {
    head.box(0, 2.53, 0.504, 0.56, 0.20, 0.145, main)
    head.box(-0.16, 2.55, 0.528, 0.22, 0.17, 0.115, light, -0.18)
    head.box(0.16, 2.55, 0.528, 0.22, 0.17, 0.115, light, 0.18)
  } else {
    head.box(0, 2.60, 0.478, 0.60, 0.35, 0.175, main, 0, -0.22)
    head.box(-0.18, 2.62, 0.504, 0.23, 0.30, 0.146, light, -0.16, -0.22)
    head.box(0.18, 2.62, 0.504, 0.23, 0.30, 0.146, light, 0.16, -0.22)
  }

  for (const s of sides) {
    // Rounded jellyfish-dome cheek-framing bob + slender lavender collarbone tendrils
    head.box(s * 0.46, 2.40, 0.28, 0.20, 0.36, 0.26, light, s * 0.22, 0, s * 0.34)
    head.box(s * 0.52, 2.18, 0.08, 0.21, 0.34, 0.40, main, -s * 0.14)
    head.box(s * 0.48, 2.02, 0.14, 0.19, 0.20, 0.30, lavender, s * 0.40, 0.10, s * 0.22)
    head.box(s * 0.44, 2.00, -0.18, 0.22, 0.24, 0.30, shade, s * 0.28, -0.12, -s * 0.22)
    // Slender jellyfish-tentacle cheek tendrils tapering neatly just above shoulder height
    head.cyl(s * 0.47, 1.90, 0.28, 0.028, 0.22, lavender, 0.064, s * 0.16, 0.12)
  }
  head.box(0, 2.04, -0.45, 0.58, 0.26, 0.20, lavender)
}

// 27. Spring warm honey-tea blonde collarbone waves with delicate front side-braids & tiny lily buds
function hairSn1SpringBraid(head: Kit, underClosedHat: boolean) {
  const main = 0xd8a86e
  const light = 0xf2cf9c
  const shade = 0xb17f48
  const bud = 0xfffdf8
  const leaf = 0x6ab35d

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.02, false, 0.67)
    roundedBackLocks(head, main, light, shade, true)
  }

  // Soft wispy parted honey-blonde bangs
  if (underClosedHat) {
    head.box(-0.16, 2.53, 0.502, 0.30, 0.21, 0.145, light, -0.44, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.26, 0.20, 0.140, main, 0.40, 0, 0.22)
    head.box(0.01, 2.50, 0.534, 0.14, 0.19, 0.118, shade, -0.18)
  } else {
    head.box(-0.18, 2.59, 0.476, 0.34, 0.37, 0.175, light, -0.40, -0.24, -0.24)
    head.box(0.20, 2.60, 0.466, 0.31, 0.36, 0.170, main, 0.36, -0.24, 0.26)
    head.box(0.01, 2.56, 0.514, 0.18, 0.35, 0.150, shade, -0.16, -0.22)
  }

  for (const s of sides) {
    // Soft wavy cheek & shoulder-framing side locks (d=0.40 clears ear cleanly)
    head.box(s * 0.46, 2.40, 0.28, 0.20, 0.36, 0.26, light, s * 0.26, 0, s * 0.38)
    head.box(s * 0.52, 2.18, 0.08, 0.21, 0.36, 0.40, main, -s * 0.14)
    head.box(s * 0.48, 2.00, -0.16, 0.22, 0.28, 0.32, shade, s * 0.24, -0.10, -s * 0.20)
    // Delicate slender front side-braid segments with alternating depths (diff >= 0.012)
    head.box(s * 0.46, 2.10, 0.30, 0.11, 0.14, 0.115, light, s * 0.18, 0.06)
    head.box(s * 0.44, 1.98, 0.318, 0.105, 0.13, 0.100, main, -s * 0.16, 0.08)
    head.cyl(s * 0.42, 1.86, 0.33, 0.032, 0.15, shade, 0.064, s * 0.14, 0.10)
    // Tiny white lily-of-the-valley bud & sprout leaf tucked beside each ear
    head.flat(s * 0.60, 2.25, 0.16, 0.056, 0.095, 0.030, leaf, s * 0.34, 0, s * 0.42)
    head.cyl(s * 0.62, 2.19, 0.20, 0.042, 0.056, bud, 0.036, s * 0.20)
  }
  head.box(0, 2.04, -0.45, 0.58, 0.26, 0.20, shade)
}

// 28. Spring soft light chestnut-brown airy tousled short crop
function hairSn2SpringCrop(head: Kit, underClosedHat: boolean) {
  const main = 0x8f6b47
  const light = 0xb48c64
  const shade = 0x67492d

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.06, true, 0.66)
    head.box(-0.15, 3.04, 0.04, 0.29, 0.135, 0.48, light, 0.26, 0.06, -0.14)
    head.box(0.20, 3.02, -0.02, 0.27, 0.135, 0.48, main, -0.24, 0.04, 0.16)
    roundedBackLocks(head, main, light, shade, false)
  }

  // Feathered side-swept spring bangs
  if (underClosedHat) {
    head.box(-0.18, 2.53, 0.502, 0.32, 0.20, 0.145, light, -0.46, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.28, 0.19, 0.140, main, 0.42, 0, 0.24)
    head.box(-0.02, 2.50, 0.532, 0.15, 0.18, 0.118, shade, -0.22)
  } else {
    head.box(-0.20, 2.59, 0.476, 0.36, 0.36, 0.178, light, -0.42, -0.24, -0.26)
    head.box(0.20, 2.60, 0.466, 0.32, 0.35, 0.172, main, 0.38, -0.24, 0.28)
    head.box(-0.02, 2.55, 0.514, 0.18, 0.33, 0.152, shade, -0.20, -0.22)
  }

  for (const s of sides) {
    head.box(s * 0.45, 2.40, 0.28, 0.19, 0.32, 0.24, light, s * 0.28, 0, s * 0.38)
    head.box(s * 0.50, 2.18, 0.04, 0.18, 0.32, 0.40, main, -s * 0.16, 0.06, s * 0.12)
    head.cyl(s * 0.48, 1.98, 0.14, 0.030, 0.18, light, 0.072, -s * 0.48, 0.16)
    head.cyl(s * 0.46, 1.96, -0.24, 0.034, 0.20, shade, 0.078, -s * 0.38, -0.20)
  }
  head.box(0, 2.04, -0.45, 0.54, 0.26, 0.19, shade)
}

// 29. Summer sunlit golden-amber lively layered bob with tiny sky-blue side ribbon
function hairSn3SummerBob(head: Kit, underClosedHat: boolean) {
  const main = 0xe8a838
  const light = 0xfcd16a
  const shade = 0xc07c1c
  const ribbon = 0x4fa3e0
  const ribbonDark = 0x337db8

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.04, false, 0.67)
    roundedBackLocks(head, main, light, shade, true)
  }

  // Airy side-swept golden bangs
  if (underClosedHat) {
    head.box(-0.16, 2.53, 0.502, 0.31, 0.21, 0.145, light, -0.44, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.27, 0.20, 0.140, main, 0.40, 0, 0.24)
    head.box(0.0, 2.50, 0.534, 0.14, 0.19, 0.118, shade, -0.18)
  } else {
    head.box(-0.18, 2.59, 0.476, 0.35, 0.37, 0.175, light, -0.40, -0.24, -0.24)
    head.box(0.20, 2.60, 0.466, 0.31, 0.36, 0.170, main, 0.36, -0.24, 0.26)
    head.box(0.0, 2.56, 0.514, 0.18, 0.35, 0.150, shade, -0.16, -0.22)
  }

  for (const s of sides) {
    head.box(s * 0.46, 2.40, 0.28, 0.20, 0.36, 0.26, light, s * 0.24, 0, s * 0.36)
    head.box(s * 0.52, 2.18, 0.08, 0.21, 0.36, 0.40, main, -s * 0.14)
    head.box(s * 0.48, 2.02, 0.16, 0.18, 0.20, 0.28, light, s * 0.36, 0.12, s * 0.22)
    head.cyl(s * 0.54, 1.98, -0.12, 0.032, 0.22, shade, 0.084, -s * 0.54, -0.16)
  }
  // Tiny sky-blue side ribbon tie on viewer's left side below ear
  head.box(-0.62, 2.16, 0.14, 0.085, 0.085, 0.095, ribbonDark)
  head.flat(-0.65, 2.06, 0.15, 0.055, 0.14, 0.032, ribbon, 0.22, 0, 0.34)
  head.box(0, 2.04, -0.45, 0.58, 0.26, 0.20, main)
}

// 30. Summer warm sunlit bronze-brown crisp sporty center-side parted short hair
function hairSn4SummerShort(head: Kit, underClosedHat: boolean) {
  const main = 0x6b4a33
  const light = 0x90694b
  const shade = 0x493020

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.0, true, 0.66)
    for (const s of sides) {
      head.box(s * 0.20, 3.03, 0.02, 0.28, 0.135, 0.48, s < 0 ? light : main, -s * 0.28, 0.05, -s * 0.10)
    }
    roundedBackLocks(head, main, light, shade, false)
  }

  // Breezy sporty center-side parted bangs
  if (underClosedHat) {
    head.box(-0.20, 2.53, 0.502, 0.30, 0.20, 0.145, light, -0.50, 0, -0.24)
    head.box(0.20, 2.54, 0.488, 0.30, 0.19, 0.140, main, 0.50, 0, 0.24)
  } else {
    head.box(-0.22, 2.59, 0.476, 0.34, 0.36, 0.178, light, -0.46, -0.24, -0.28)
    head.box(0.22, 2.60, 0.466, 0.34, 0.35, 0.172, main, 0.46, -0.24, 0.28)
  }

  for (const s of sides) {
    head.box(s * 0.45, 2.40, 0.28, 0.18, 0.32, 0.24, light, s * 0.28, 0, s * 0.38)
    head.box(s * 0.49, 2.18, 0.04, 0.18, 0.30, 0.40, main, -s * 0.14, 0.06, s * 0.12)
    head.cyl(s * 0.47, 1.98, -0.22, 0.032, 0.18, shade, 0.076, -s * 0.36, -0.18)
  }
  head.box(0, 2.04, -0.45, 0.52, 0.25, 0.18, shade)
}

// 31. Autumn rich warm maple-auburn collarbone gentle waves with inward-curled tips
function hairSn5AutumnWaves(head: Kit, underClosedHat: boolean) {
  const main = 0xb44c2e
  const light = 0xd86e48
  const shade = 0x87321b

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.05, false, 0.68)
    roundedBackLocks(head, main, light, shade, true)
  }

  // Soft sweeping side-parted auburn bangs
  if (underClosedHat) {
    head.box(-0.18, 2.53, 0.502, 0.32, 0.21, 0.145, light, -0.46, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.26, 0.20, 0.140, main, 0.38, 0, 0.22)
    head.box(-0.02, 2.50, 0.534, 0.14, 0.19, 0.118, shade, -0.20)
  } else {
    head.box(-0.20, 2.59, 0.476, 0.36, 0.37, 0.175, light, -0.42, -0.24, -0.26)
    head.box(0.20, 2.60, 0.466, 0.30, 0.36, 0.170, main, 0.34, -0.24, 0.26)
    head.box(-0.02, 2.56, 0.514, 0.18, 0.35, 0.150, shade, -0.18, -0.22)
  }

  for (const s of sides) {
    // Rich autumn wave volume curving down past cheeks to collarbones
    head.box(s * 0.46, 2.40, 0.28, 0.20, 0.36, 0.26, light, s * 0.26, 0, s * 0.38)
    head.box(s * 0.53, 2.16, 0.08, 0.22, 0.38, 0.40, main, -s * 0.16)
    head.box(s * 0.48, 1.98, 0.18, 0.19, 0.24, 0.28, light, s * 0.36, 0.12, s * 0.22)
    head.box(s * 0.46, 1.96, -0.18, 0.22, 0.28, 0.32, shade, s * 0.26, -0.12, -s * 0.22)
    head.cyl(s * 0.47, 1.84, 0.22, 0.034, 0.18, shade, 0.082, s * 0.32, 0.14)
  }
  head.box(0, 2.02, -0.45, 0.58, 0.28, 0.21, shade)
}

// 32. Autumn warm toasted-chestnut tidy scholarly side-parted medium-short layered hair
function hairSn6AutumnLayers(head: Kit, underClosedHat: boolean) {
  const main = 0x7c482b
  const light = 0xa36844
  const shade = 0x572f1a

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, -0.07, false, 0.67)
    head.box(-0.18, 3.03, 0.02, 0.30, 0.135, 0.50, light, 0.24, 0.04, -0.12)
    head.box(0.18, 3.01, -0.02, 0.28, 0.135, 0.50, main, -0.22, 0.04, 0.14)
    roundedBackLocks(head, main, light, shade, false)
  }

  // Tidy scholarly side-parted bangs
  if (underClosedHat) {
    head.box(-0.18, 2.53, 0.502, 0.34, 0.20, 0.145, light, -0.44, 0, -0.20)
    head.box(0.19, 2.54, 0.488, 0.26, 0.19, 0.140, main, 0.42, 0, 0.24)
  } else {
    head.box(-0.20, 2.59, 0.476, 0.38, 0.36, 0.178, light, -0.40, -0.24, -0.24)
    head.box(0.20, 2.60, 0.466, 0.30, 0.35, 0.172, main, 0.38, -0.24, 0.28)
  }

  for (const s of sides) {
    head.box(s * 0.45, 2.40, 0.28, 0.19, 0.33, 0.24, light, s * 0.26, 0, s * 0.36)
    head.box(s * 0.50, 2.18, 0.06, 0.19, 0.32, 0.40, main, -s * 0.14, 0.06, s * 0.10)
    head.cyl(s * 0.47, 1.98, -0.22, 0.032, 0.18, shade, 0.078, -s * 0.34, -0.18)
  }
  head.box(0, 2.04, -0.45, 0.54, 0.26, 0.19, shade)
}

// 33. Winter pale frost-silver moonlight-white fluffy inward-curled winter bob
function hairSn7WinterBob(head: Kit, underClosedHat: boolean) {
  const main = 0xdbe6f5
  const light = 0xf3f8ff
  const shade = 0xa7bddc

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.0, false, 0.68)
    for (const s of sides) {
      head.box(s * 0.22, 3.04, -0.01, 0.25, 0.135, 0.54, s < 0 ? light : main, -s * 0.30, 0.04, -s * 0.08)
    }
    roundedBackLocks(head, main, light, shade, true)
  }

  // Airy blunt-feathered frost-silver bangs
  if (underClosedHat) {
    head.box(0, 2.53, 0.504, 0.56, 0.20, 0.145, main)
    head.box(-0.16, 2.55, 0.528, 0.22, 0.17, 0.115, light, -0.18)
    head.box(0.16, 2.55, 0.528, 0.22, 0.17, 0.115, light, 0.18)
  } else {
    head.box(0, 2.60, 0.478, 0.60, 0.35, 0.175, main, 0, -0.22)
    head.box(-0.18, 2.62, 0.504, 0.23, 0.30, 0.146, light, -0.16, -0.22)
    head.box(0.18, 2.62, 0.504, 0.23, 0.30, 0.146, light, 0.16, -0.22)
  }

  for (const s of sides) {
    head.box(s * 0.46, 2.40, 0.28, 0.20, 0.36, 0.26, light, s * 0.22, 0, s * 0.32)
    head.box(s * 0.52, 2.18, 0.08, 0.21, 0.34, 0.40, main, -s * 0.14)
    head.box(s * 0.46, 2.02, 0.18, 0.19, 0.20, 0.30, light, s * 0.44, 0.14, s * 0.24)
    head.box(s * 0.43, 2.00, -0.18, 0.22, 0.24, 0.30, shade, s * 0.30, -0.12, -s * 0.22)
  }
  head.box(0, 2.04, -0.45, 0.58, 0.26, 0.20, shade)
}

// 34. Winter cool ash-slate navy-silver neat textured diagonal-fringe winter short crop
function hairSn8WinterCrop(head: Kit, underClosedHat: boolean) {
  const main = 0x53657e
  const light = 0x8399b8
  const shade = 0x374559

  crownBase(head, main, shade, underClosedHat)

  if (!underClosedHat) {
    partedCrownArches(head, main, light, shade, 0.05, true, 0.66)
    head.box(-0.14, 3.04, 0.03, 0.30, 0.135, 0.48, light, 0.26, 0.05, -0.14)
    head.box(0.20, 3.02, -0.02, 0.28, 0.135, 0.48, main, -0.24, 0.04, 0.16)
    roundedBackLocks(head, main, light, shade, false)
  }

  // Soft diagonal swept slate-silver fringe
  if (underClosedHat) {
    head.box(-0.17, 2.53, 0.502, 0.34, 0.20, 0.145, light, -0.46, 0, -0.22)
    head.box(0.18, 2.54, 0.488, 0.26, 0.19, 0.140, main, 0.40, 0, 0.22)
    head.box(-0.01, 2.50, 0.532, 0.15, 0.18, 0.118, shade, -0.22)
  } else {
    head.box(-0.19, 2.59, 0.476, 0.38, 0.36, 0.178, light, -0.42, -0.24, -0.26)
    head.box(0.20, 2.60, 0.466, 0.30, 0.35, 0.172, main, 0.36, -0.24, 0.28)
    head.box(-0.01, 2.55, 0.514, 0.18, 0.33, 0.152, shade, -0.20, -0.22)
  }

  for (const s of sides) {
    head.box(s * 0.45, 2.40, 0.28, 0.19, 0.32, 0.24, light, s * 0.28, 0, s * 0.38)
    head.box(s * 0.50, 2.18, 0.04, 0.18, 0.32, 0.40, main, -s * 0.14, 0.06, s * 0.12)
    head.cyl(s * 0.46, 1.96, -0.22, 0.032, 0.18, shade, 0.076, -s * 0.36, -0.18)
  }
  head.box(0, 2.04, -0.45, 0.54, 0.25, 0.19, shade)
}

const HAIR_BUILDERS: Record<string, (head: Kit, underClosedHat: boolean) => void> = {
  hair_f1_cream_braids:     hairF1CreamBraids,
  hair_f2_cherry_sidepony:  hairF2CherrySidepony,
  hair_f3_silver_long:      hairF3SilverLong,
  hair_f4_caramel_waves:    hairF4CaramelWaves,
  hair_f5_raven_short:      hairF5RavenShort,
  hair_f6_sakura_twintails: hairF6SakuraTwintails,
  hair_f7_lavender_hime:    hairF7LavenderHime,
  hair_f8_mint_doll_bob:    hairF8MintDollBob,
  hair_f9_sapphire_halfup:  hairF9SapphireHalfup,
  hair_f10_rosewood_buns:   hairF10RosewoodBuns,
  hair_m1_flax_curly:       hairM1FlaxCurly,
  hair_m2_charcoal_crop:    hairM2CharcoalCrop,
  hair_m3_copper_wolf:      hairM3CopperWolf,
  hair_m4_blonde_part:      hairM4BlondePart,
  hair_m5_mahogany_spiky:   hairM5MahoganySpiky,
  hair_a1_rabbit_twintails: hairA1RabbitTwintails,
  hair_a2_sheep_curls:      hairA2SheepCurls,
  hair_a3_cat_flick:        hairA3CatFlick,
  hair_a4_dog_waves:        hairA4DogWaves,
  hair_a5_hamster_bob:      hairA5HamsterBob,
  hair_fr1_peach_twintails: hairFr1PeachTwintails,
  hair_fr2_lemon_bob:       hairFr2LemonBob,
  hair_fr3_watermelon_buns: hairFr3WatermelonBuns,
  hair_oc1_coral_waves:     hairOc1CoralWaves,
  hair_oc2_captain_crop:    hairOc2CaptainCrop,
  hair_oc3_jellyfish_bob:   hairOc3JellyfishBob,
  hair_sn1_spring_braid:    hairSn1SpringBraid,
  hair_sn2_spring_crop:     hairSn2SpringCrop,
  hair_sn3_summer_bob:      hairSn3SummerBob,
  hair_sn4_summer_short:    hairSn4SummerShort,
  hair_sn5_autumn_waves:    hairSn5AutumnWaves,
  hair_sn6_autumn_layers:   hairSn6AutumnLayers,
  hair_sn7_winter_bob:      hairSn7WinterBob,
  hair_sn8_winter_crop:     hairSn8WinterCrop,
}

export function buildManorOwnerHair(head: Kit, hairId: string, underClosedHat: boolean) {
  const build = HAIR_BUILDERS[hairId]
  if (!build) {
    throw new Error(`Unknown manor owner hair: ${hairId}`)
  }
  build(head, underClosedHat)
}

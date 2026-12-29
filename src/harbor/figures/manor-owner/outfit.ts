import { Kit } from '../../bricks'
import { disc, hand, sides, type Figure } from '../parts'
import type { ManorOwnerBodyType, SkinPalette } from './palette'

export type LegCoverage = 'pants' | 'skirt'

// Knee axis of the seated mesh, in the unscaled standing figure.
export const seatedKneeY = 0.60

export type LegKit = (side: number) => Kit

interface OutfitFigure extends Figure {
  // Standing skirt shell. Standing figures bake it with the body; seated ones discard it.
  skirt: Kit
  // Lower leg kits, given for the seated mesh only. leg() then holds the thighs.
  shin?: LegKit
}

interface SeatedSkirt {
  main: number
  hem: number
  band?: number
  line?: number
  apron?: number
  apronHalf?: number
}

interface Fit {
  armW: number
  armD: number
}

// All outfits strictly match manager torso dimensions: body.box(0, 0.854, 0, 1.0, 1.026, 0.66).
// body_b distinguishes itself via slightly slimmer sleeve gauge (0.32) alongside cheek blush.
function fitFor(bodyType: ManorOwnerBodyType): Fit {
  if (bodyType === 'body_a') {
    return { armW: 0.34, armD: 0.465 }
  }
  return { armW: 0.32, armD: 0.45 }
}

// Manager-standard legs: 0.465 × 0.57 at x = s * 0.25, y = 0.23..0.92.
function buildTrouserLegs(figure: OutfitFigure, color: number, cuffColor?: number) {
  if (figure.shin) {
    buildSeatedLegs(figure, figure.shin, color)
    // Fill the space between the torso and the seat behind the thighs.
    figure.body.box(0, 0.607, -0.11, 0.98, 0.267, 0.42, color)
    if (cuffColor !== undefined) {
      // Narrower than the leg, so the cuff never shows through the side of a bent thigh.
      for (const s of sides) figure.shin(s).box(s * 0.25, 0.31, 0, 0.455, 0.08, 0.582, cuffColor)
    }
    return
  }
  for (const s of sides) {
    const l = figure.leg(s)
    const p = s * 0.25
    l.box(p, 0.23, 0, 0.465, 0.69, 0.57, color)
    if (cuffColor !== undefined) {
      l.box(p, 0.31, 0, 0.474, 0.08, 0.582, cuffColor)
    }
  }
}

// Manager-standard bare legs under high-waisted skirts (matches field-female.ts).
function buildSkirtBaseLegs(figure: OutfitFigure, skin: number, seated: SeatedSkirt) {
  if (figure.shin) {
    buildSeatedLegs(figure, figure.shin, skin)
    buildSeatedSkirt(figure, seated)
    return
  }
  for (const s of sides) {
    const l = figure.leg(s)
    l.box(s * 0.25, 0.23, 0, 0.465, 0.69, 0.57, skin)
  }
}

// The same leg gauge split at the knee. The thigh runs 0.265 past the axis and the shin 0.12 above it,
// so the two blocks close the knee at every angle.
function buildSeatedLegs(figure: OutfitFigure, shin: LegKit, color: number) {
  for (const s of sides) {
    const p = s * 0.25
    figure.leg(s).box(p, seatedKneeY - 0.265, 0, 0.465, 0.585, 0.57, color)
    shin(s).box(p, 0.23, 0, 0.465, seatedKneeY + 0.12 - 0.23, 0.572, color)
  }
}

// Lap half on each thigh plus the seat behind it. In the thigh kit +z ends up on top and lower y
// reaches further towards the knee, which stays bare. Trims stand 0.022 proud of the main colour and
// lie side by side.
function buildSeatedSkirt(figure: OutfitFigure, look: SeatedSkirt) {
  figure.body.box(0, 0.607, -0.153, 1.10, 0.383, 0.406, look.main)
  figure.body.box(0, 0.612, -0.15, 1.144, 0.05, 0.44, look.hem)
  for (const s of sides) {
    const l = figure.leg(s)
    const trim = s * 0.281
    l.box(s * 0.273, 0.432, 0.021, 0.554, 0.46, 0.572, look.main)
    l.box(trim, 0.412, 0.0245, 0.582, 0.045, 0.609, look.hem)
    if (look.band !== undefined) l.flat(trim, 0.457, 0.0245, 0.582, 0.03, 0.609, look.band)
    if (look.line !== undefined) l.flat(trim, 0.507, 0.0245, 0.582, 0.025, 0.609, look.line)
    if (look.apron !== undefined) {
      const half = look.apronHalf ?? 0.39
      const y = look.band === undefined ? 0.457 : 0.487
      l.flat(s * (half - 0.01) / 2, y, 0.309, half + 0.01, 0.642 - y, 0.04, look.apron)
    }
  }
}

// 1. Olive pastoral apron dress — modeled after field-female.ts high-waisted craft
function outfitF1OliveApron(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const cream = 0xffebd7
  const white = 0xfff9ed
  const olive = 0x7b803f
  const leaf = 0x515e2b
  const leather = 0x835034
  const gold = 0xe3aa51
  const gem = 0x4f7836

  // Standard manager torso + high-waisted layered skirt (y = 0.70..0.92) exposing full legs
  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, cream)
  fig.skirt.box(0, 0.70, 0, 1.18, 0.14, 0.80, white)
  fig.skirt.box(0, 0.78, 0, 1.12, 0.22, 0.75, olive)
  fig.skirt.flat(0, 0.80, 0.382, 1.10, 0.032, 0.022, 0xf1d29b)

  // Crisp front apron panel, pocket & olive bib
  fig.skirt.box(0, 0.76, 0.388, 0.78, 0.44, 0.072, white)
  fig.skirt.flat(0, 0.81, 0.428, 0.76, 0.03, 0.022, gold)
  fig.skirt.flat(-0.20, 0.90, 0.434, 0.22, 0.19, 0.032, olive)
  fig.body.box(0, 1.24, 0.335, 0.64, 0.37, 0.078, olive)

  // Leather waist belt + sculpted gold buckle
  fig.body.box(0, 1.16, 0, 1.045, 0.145, 0.785, leather)
  fig.body.flat(0.06, 1.165, 0.415, 0.205, 0.142, 0.048, gold)
  fig.body.flat(0.06, 1.195, 0.442, 0.132, 0.082, 0.02, leather)

  // Olive apron straps with gold clasps & collar leaves (no blocky black X-lacing)
  for (const s of sides) {
    fig.body.flat(s * 0.33, 1.52, 0.34, 0.13, 0.36, 0.062, leaf, -s * 0.28)
    disc(fig.body, s * 0.305, 1.59, 0.385, 0.044, gold, 0.032)
    fig.body.flat(s * 0.34, 1.30, -0.338, 0.145, 0.56, 0.062, olive, -s * 0.14)
    fig.body.flat(s * 0.105, 1.68, 0.375, 0.165, 0.14, 0.08, leaf, s * 0.36)

    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.43, 0, fit.armW + 0.025, 0.445, fit.armD + 0.015, cream)
    a.box(x, 1.38, 0, fit.armW + 0.01, 0.09, fit.armD - 0.01, leaf)
    a.box(x, 1.295, 0, fit.armW + 0.02, 0.098, fit.armD + 0.005, white)
    a.box(x, 1.18, 0, 0.258, 0.148, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  // Jewel neckline brooch (matching field-female.ts)
  disc(fig.body, 0, 1.758, 0.425, 0.094, gold, 0.05)
  disc(fig.body, 0, 1.758, 0.452, 0.066, gem, 0.032)

  buildSkirtBaseLegs(fig, skin.skin, { main: olive, hem: white, band: 0xf1d29b, apron: white, apronHalf: 0.39 })
  return 'skirt'
}

// 2. Harbor sailor blouse with coral neckerchief & high-waisted pleated skirt (tasks-female craft)
function outfitF2HarborSailor(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const white = 0xfff8f2
  const blue = 0x6292bf
  const blueDark = 0x456e99
  const coral = 0xd9564e
  const coralDark = 0xb03a34
  const gold = 0xedb65e

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, white)
  // Square back sailor flap with double white stripes
  fig.body.box(0, 1.56, -0.355, 1.04, 0.31, 0.085, blue)
  fig.body.flat(0, 1.59, -0.402, 0.98, 0.032, 0.024, white)
  fig.body.flat(0, 1.65, -0.402, 0.98, 0.032, 0.024, white)
  // Front V-sailor collar lapels + coral bow
  for (const s of sides) {
    fig.body.box(s * 0.27, 1.58, 0.34, 0.34, 0.28, 0.075, blue, -s * 0.38)
    fig.body.flat(s * 0.27, 1.59, 0.382, 0.28, 0.03, 0.024, white, -s * 0.38)
    fig.body.flat(s * 0.14, 1.59, 0.375, 0.20, 0.115, 0.075, coral, s * 0.22)
    fig.body.flat(s * 0.09, 1.40, 0.375, 0.095, 0.23, 0.055, coral, s * 0.24)
  }
  disc(fig.body, 0, 1.67, 0.422, 0.086, gold, 0.05)
  disc(fig.body, 0, 1.67, 0.448, 0.058, coralDark, 0.03)

  // High-waisted pleated skirt + petticoat edge (y = 0.69..0.95)
  fig.body.box(0, 0.96, 0, 1.03, 0.115, 0.70, blueDark)
  fig.skirt.box(0, 0.74, 0, 1.12, 0.24, 0.765, blue)
  fig.skirt.box(0, 0.69, 0, 1.15, 0.08, 0.798, white)
  for (const s of sides) {
    fig.skirt.flat(0, 0.77, s * 0.388, 1.10, 0.034, 0.026, white)
    fig.skirt.flat(s * 0.558, 0.77, 0, 0.028, 0.034, 0.765, white)
    for (const end of sides) {
      fig.skirt.flat(s * 0.30, 0.80, end * 0.39, 0.125, 0.17, 0.032, blueDark, s * 0.20)
    }

    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.45, 0, fit.armW, 0.43, fit.armD, white)
    a.box(x, 1.41, 0, fit.armW + 0.028, 0.11, fit.armD + 0.028, blue)
    a.flat(x, 1.445, 0, fit.armW + 0.042, 0.032, fit.armD + 0.042, white)
    a.box(x, 1.185, 0, 0.258, 0.24, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }
  fig.body.box(0.11, 0.955, 0.375, 0.20, 0.095, 0.055, coral, -0.18)

  buildSkirtBaseLegs(fig, skin.skin, { main: blue, hem: white, line: white })
  return 'skirt'
}

// 3. Vineyard wine cardigan, ivory jabot blouse & high-waisted plaid skirt
function outfitF3VineyardCardigan(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const wine = 0x7e2b38
  const wineDark = 0x591c26
  const ivory = 0xfff2e3
  const leather = 0x693e28
  const gold = 0xe5b352
  const plaid = 0xb98c60
  const plaidDark = 0x6b452e
  const plaidCream = 0xebd2b0

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, wine)
  // Ivory ruffled blouse center + collar & pearl brooch
  fig.body.box(0, 1.02, 0.312, 0.34, 0.84, 0.078, ivory)
  fig.body.box(0, 1.77, 0, 0.72, 0.117, 0.69, ivory)
  fig.body.box(0, 1.56, 0.37, 0.28, 0.135, 0.088, ivory)
  disc(fig.body, 0, 1.755, 0.415, 0.085, gold, 0.048)
  disc(fig.body, 0, 1.755, 0.442, 0.056, wineDark, 0.028)

  // Sculpted cardigan lapels & disc buttons
  for (const s of sides) {
    fig.body.flat(s * 0.24, 1.28, 0.345, 0.145, 0.56, 0.048, wineDark, -s * 0.30)
  }
  for (const y of [1.18, 1.33, 1.48]) {
    disc(fig.body, 0.21, y, 0.365, 0.032, gold, 0.032)
  }

  // Leather belt + gold buckle
  fig.body.box(0, 1.01, 0, 1.03, 0.125, 0.714, leather)
  fig.body.flat(0, 1.005, 0.368, 0.22, 0.138, 0.052, gold)
  fig.body.flat(0, 1.035, 0.396, 0.142, 0.078, 0.024, leather)

  // High-waisted checkered plaid skirt + ivory hem petticoat (y = 0.69..0.98)
  fig.skirt.box(0, 0.74, 0, 1.13, 0.27, 0.77, plaid)
  fig.skirt.box(0, 0.69, 0, 1.16, 0.075, 0.80, ivory)
  for (const s of sides) {
    const zf = s * 0.392
    fig.skirt.flat(0, 0.785, zf, 1.11, 0.038, 0.024, plaidDark)
    fig.skirt.flat(0, 0.895, zf, 1.11, 0.034, 0.024, plaidCream)
    for (const vx of [-0.34, 0, 0.34]) {
      fig.skirt.flat(vx, 0.745, zf + s * 0.008, 0.052, 0.25, 0.022, plaidDark)
    }

    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.24, 0, fit.armW, 0.64, fit.armD, wine)
    a.box(x, 1.23, 0, fit.armW + 0.022, 0.125, fit.armD + 0.022, wineDark)
    a.flat(x, 1.255, 0, fit.armW + 0.032, 0.032, fit.armD + 0.032, gold)
    a.box(x, 1.175, 0, fit.armW - 0.02, 0.085, fit.armD - 0.02, ivory)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: plaid, hem: ivory, band: plaidDark, line: plaidCream })
  return 'skirt'
}

// 4. Apricot floral tea dress with square lace neck, sage sash & high-waisted tiered skirt
function outfitF4ApricotTea(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const peach = 0xf2b594
  const peachShade = 0xd99272
  const lace = 0xfff8ee
  const sage = 0x739260
  const sageDark = 0x547044
  const gold = 0xe8b954

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, peach)
  // Square neckline with delicate cream lace trim & pearl clasp
  fig.body.box(0, 1.71, 0.33, 0.46, 0.16, 0.055, skin.skin)
  fig.body.flat(0, 1.68, 0.355, 0.52, 0.048, 0.032, lace)
  for (const s of sides) {
    fig.body.flat(s * 0.245, 1.71, 0.355, 0.048, 0.16, 0.032, lace)
  }
  disc(fig.body, 0, 1.69, 0.382, 0.046, gold, 0.032)
  disc(fig.body, 0, 1.69, 0.402, 0.028, lace, 0.02)

  // Sage-green satin waist sash + sculpted bow & ribbons
  fig.body.box(0, 1.02, 0, 1.04, 0.135, 0.72, sage)
  fig.body.box(0, 1.015, 0.384, 0.125, 0.115, 0.06, sageDark)
  for (const s of sides) {
    fig.body.box(s * 0.16, 1.01, 0.375, 0.165, 0.105, 0.055, sage, s * 0.22)
    fig.skirt.flat(s * 0.09, 0.81, 0.39, 0.082, 0.23, 0.036, sage, s * 0.12)
  }

  // High-waisted two-tier floral tea skirt (y = 0.69..1.02)
  fig.skirt.box(0, 0.78, 0, 1.11, 0.25, 0.755, peach)
  fig.skirt.box(0, 0.695, 0, 1.175, 0.125, 0.798, peachShade)
  fig.skirt.flat(0, 0.715, 0.408, 1.15, 0.032, 0.022, lace)
  for (const fx of [-0.36, -0.10, 0.18, 0.38]) {
    disc(fig.skirt, fx, 0.81, 0.39, 0.044, lace, 0.03)
    disc(fig.skirt, fx, 0.81, 0.408, 0.022, gold, 0.02)
  }

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.46, 0, fit.armW + 0.035, 0.41, fit.armD + 0.025, peach)
    a.box(x, 1.40, 0, fit.armW + 0.045, 0.082, fit.armD + 0.035, lace)
    a.box(x, 1.185, 0, 0.258, 0.24, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: peach, hem: peachShade, band: lace })
  return 'skirt'
}

// 5. Orange gingham plaid shirt under medium-blue denim overalls
function outfitF5OrangeOveralls(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const orange = 0xe88b4a
  const cream = 0xfff3e0
  const denim = 0x587ea6
  const denimDark = 0x416287
  const brass = 0xe3b350

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, cream)
  for (const y of [1.24, 1.46, 1.68]) {
    fig.body.flat(0, y, 0.336, 0.98, 0.068, 0.024, orange)
  }
  fig.body.box(0, 1.79, 0, 0.70, 0.095, 0.68, cream)
  // Denim hips, bib & front pocket
  fig.body.box(0, 0.854, 0, 1.025, 0.31, 0.685, denim)
  fig.body.box(0, 1.14, 0.325, 0.64, 0.44, 0.088, denim)
  fig.body.flat(0, 1.24, 0.382, 0.38, 0.22, 0.032, denimDark)
  fig.body.flat(0, 1.429, 0.398, 0.392, 0.026, 0.02, brass)
  fig.body.box(0, 1.05, 0, 1.04, 0.095, 0.70, denimDark)

  for (const s of sides) {
    fig.body.box(s * 0.25, 1.52, 0, 0.14, 0.36, 0.715, denim)
    disc(fig.body, s * 0.25, 1.54, 0.376, 0.048, brass, 0.036)
    disc(fig.body, s * 0.25, 1.54, 0.396, 0.024, denimDark, 0.018)

    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.42, 0, fit.armW, 0.46, fit.armD, orange)
    a.flat(x, 1.53, 0, fit.armW + 0.024, 0.075, fit.armD + 0.024, cream)
    a.flat(x, 1.69, 0, fit.armW + 0.024, 0.075, fit.armD + 0.024, cream)
    a.box(x, 1.37, 0, fit.armW + 0.032, 0.095, fit.armD + 0.032, cream)
    a.box(x, 1.185, 0, 0.258, 0.21, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildTrouserLegs(fig, denim, denimDark)
  return 'pants'
}

// 6. Cognac leather vest over laced linen shirt + utility belt & pouch (field-male craft)
function outfitM1LeatherVest(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const linen = 0xffedda
  const vest = 0x8e522c
  const vestDark = 0x693a1e
  const leather = 0x5c3420
  const bronze = 0xdba04c
  const jeans = 0x4b5c6e
  const jeansDark = 0x394756

  fig.body.box(0, 0.854, 0, 0.98, 0.24, 0.64, jeans)
  fig.body.box(0, 1.04, 0, 1.0, 0.84, 0.66, vest)
  fig.body.box(0, 1.16, 0.315, 0.36, 0.727, 0.072, linen)

  for (const s of sides) {
    fig.body.flat(s * 0.205, 1.41, 0.365, 0.135, 0.45, 0.052, bronze, -s * 0.36)
    fig.body.flat(s * 0.212, 1.43, 0.378, 0.118, 0.435, 0.052, vestDark, -s * 0.36)
    fig.body.box(s * 0.21, 1.74, 0.35, 0.18, 0.17, 0.12, linen, -s * 0.48)
    fig.body.flat(0, 1.63, 0.36, 0.032, 0.21, 0.036, leather, s * 1.02)
  }
  for (const y of [1.16, 1.29, 1.42]) {
    disc(fig.body, 0.06, y, 0.362, 0.034, bronze, 0.032)
  }

  // Leather utility belt, recessed bronze buckle & left hip pouch
  fig.body.box(0, 1.00, 0, 1.03, 0.155, 0.70, leather)
  fig.body.flat(0.08, 1.00, 0.368, 0.23, 0.16, 0.056, bronze)
  fig.body.flat(0.08, 1.032, 0.398, 0.15, 0.098, 0.024, leather)
  fig.body.box(-0.54, 0.82, 0.10, 0.155, 0.25, 0.24, vest)
  fig.body.flat(-0.62, 0.94, 0.10, 0.032, 0.095, 0.22, vestDark)
  fig.body.flat(-0.638, 0.955, 0.10, 0.022, 0.044, 0.052, bronze)

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.41, 0, fit.armW, 0.47, fit.armD, linen)
    a.box(x, 1.37, 0, fit.armW + 0.032, 0.14, fit.armD + 0.03, 0xf2d6bc)
    a.flat(s * 0.83, 1.49, 0, 0.032, 0.175, 0.095, leather)
    a.box(x, 1.195, 0, 0.258, 0.23, 0.324, skin.skin)
    if (s === 1) a.box(x, 1.19, 0, 0.285, 0.125, 0.365, leather)
    hand(a, s, skin.skin)
  }

  buildTrouserLegs(fig, jeans, jeansDark)
  return 'pants'
}

// 7. Forest-green sherpa-collar corduroy jacket over cream Henley & caramel khakis
function outfitM2CorduroyJacket(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const forest = 0x3f5b3b
  const forestDark = 0x2c4229
  const sherpa = 0xf7eee0
  const henley = 0xfff5e8
  const khaki = 0xa87544
  const khakiDark = 0x885c31
  const leather = 0x5c3723
  const brass = 0xdfa94e

  fig.body.box(0, 0.854, 0, 1.0, 0.24, 0.66, khaki)
  fig.body.box(0, 1.02, 0, 1.02, 0.86, 0.68, forest)
  fig.body.box(0, 1.04, 0.325, 0.30, 0.82, 0.088, henley)
  for (const y of [1.46, 1.60]) {
    disc(fig.body, 0, y, 0.376, 0.028, khakiDark, 0.024)
  }

  // Plush shearling collar + flap chest pockets with brass buttons
  fig.body.box(0, 1.77, -0.05, 0.78, 0.135, 0.72, sherpa)
  for (const s of sides) {
    fig.body.box(s * 0.25, 1.68, 0.36, 0.25, 0.20, 0.10, sherpa, -s * 0.38)
    fig.body.flat(s * 0.31, 1.40, 0.362, 0.22, 0.18, 0.032, forestDark)
    disc(fig.body, s * 0.31, 1.51, 0.385, 0.032, brass, 0.026)
  }
  for (const y of [1.14, 1.29, 1.44, 1.59]) {
    disc(fig.body, -0.19, y, 0.368, 0.032, brass, 0.028)
  }
  fig.body.box(0, 0.98, 0, 1.04, 0.11, 0.70, leather)
  fig.body.flat(0, 0.985, 0.368, 0.19, 0.115, 0.044, brass)
  fig.body.flat(0, 1.01, 0.392, 0.11, 0.068, 0.02, leather)

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.24, 0, fit.armW + 0.015, 0.64, fit.armD + 0.015, forest)
    a.box(x, 1.19, 0, fit.armW + 0.025, 0.11, fit.armD + 0.025, forestDark)
    a.flat(x + s * (fit.armW * 0.525), 1.225, 0.06, 0.024, 0.042, 0.042, brass)
    hand(a, s, skin.skin)
  }

  buildTrouserLegs(fig, khaki, khakiDark)
  return 'pants'
}

// 8. Cream & marine-blue Breton striped sweater + sand-beige chinos
function outfitM3HarborStripe(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const cream = 0xf7efe2
  const marine = 0x456b96
  const belt = 0x6b3e26
  const gold = 0xdfa94e
  const sand = 0xd2ba94
  const sandDark = 0xb69c74

  fig.body.box(0, 0.854, 0, 1.0, 0.23, 0.66, sand)
  fig.body.box(0, 1.04, 0, 1.0, 0.84, 0.66, cream)
  fig.body.cyl(0, 1.80, 0, 0.37, 0.10, marine, 0.36)
  for (let i = 0; i < 4; i++) {
    fig.body.flat(0, 1.14 + i * 0.165, 0, 1.032, 0.056, 0.692, marine)
  }
  // Small golden harbor crest badge on left chest
  disc(fig.body, 0.28, 1.60, 0.355, 0.052, gold, 0.034)
  disc(fig.body, 0.28, 1.60, 0.376, 0.032, marine, 0.02)

  // Leather belt + recessed buckle
  fig.body.box(0, 0.98, 0, 1.035, 0.11, 0.695, belt)
  fig.body.flat(0, 0.985, 0.366, 0.185, 0.115, 0.044, gold)
  fig.body.flat(0, 1.01, 0.39, 0.11, 0.068, 0.02, belt)

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.36, 0, fit.armW, 0.52, fit.armD, cream)
    for (let i = 0; i < 3; i++) {
      a.flat(x, 1.44 + i * 0.13, 0, fit.armW + 0.028, 0.048, fit.armD + 0.028, marine)
    }
    a.box(x, 1.32, 0, fit.armW + 0.03, 0.085, fit.armD + 0.03, 0xe8decb)
    a.box(x, 1.185, 0, 0.258, 0.165, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildTrouserLegs(fig, sand, sandDark)
  return 'pants'
}

// 9. Oatmeal cable-knit V-neck vest over crisp white shirt, forest tie & espresso trousers
function outfitM4OatmealVest(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const oatmeal = 0xe5d9c3
  const oatmealShade = 0xcabaa0
  const shirt = 0xfffaf6
  const tie = 0x2c5d40
  const gold = 0xe3b152
  const espresso = 0x594236
  const espressoDark = 0x423026

  fig.body.box(0, 0.854, 0, 1.0, 0.24, 0.66, espresso)
  fig.body.box(0, 1.04, 0, 1.0, 0.84, 0.66, oatmeal)
  fig.body.box(0, 1.02, 0, 1.03, 0.10, 0.69, oatmealShade)
  for (const rx of [-0.28, 0, 0.28]) {
    fig.body.flat(rx, 1.14, 0.344, 0.088, 0.48, 0.024, oatmealShade)
  }

  // White shirt V-collar + tailored green tie + gold tie bar
  fig.body.box(0, 1.54, 0.322, 0.32, 0.347, 0.08, shirt)
  for (const s of sides) {
    fig.body.box(s * 0.185, 1.755, 0.352, 0.185, 0.13, 0.085, shirt, -s * 0.40)
    fig.body.flat(s * 0.15, 1.56, 0.365, 0.055, 0.30, 0.032, oatmealShade, -s * 0.42)
  }
  fig.body.flat(0, 1.70, 0.378, 0.095, 0.082, 0.038, tie)
  fig.body.flat(0, 1.48, 0.376, 0.112, 0.26, 0.034, tie)
  fig.body.flat(0, 1.57, 0.396, 0.13, 0.026, 0.022, gold)

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.24, 0, fit.armW, 0.64, fit.armD, shirt)
    a.box(x, 1.185, 0, fit.armW + 0.015, 0.105, fit.armD + 0.015, 0xede8e2)
    a.flat(x + s * (fit.armW * 0.52), 1.22, 0.06, 0.022, 0.04, 0.04, gold)
    hand(a, s, skin.skin)
  }

  buildTrouserLegs(fig, espresso, espressoDark)
  return 'pants'
}

// 10. Indigo denim chore coat over mustard work shirt & olive cargo trousers
function outfitM5DenimChore(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const indigo = 0x3c5f87
  const indigoDark = 0x2b4666
  const mustard = 0xcc8c3e
  const mustardDark = 0xa46c29
  const olive = 0x737550
  const oliveDark = 0x595b3c
  const brass = 0xe3b350

  fig.body.box(0, 0.854, 0, 1.0, 0.24, 0.66, olive)
  fig.body.box(0, 1.00, 0, 1.03, 0.88, 0.69, indigo)
  fig.body.box(0, 1.02, 0.335, 0.30, 0.84, 0.088, mustard)

  for (const s of sides) {
    fig.body.box(s * 0.175, 1.74, 0.36, 0.165, 0.135, 0.075, mustardDark, -s * 0.36)
    fig.body.box(s * 0.34, 1.74, 0.368, 0.225, 0.145, 0.082, indigoDark, -s * 0.30)
    // Upper & lower chore patch pockets with brass rivets
    fig.body.flat(s * 0.32, 1.43, 0.366, 0.22, 0.18, 0.032, indigoDark)
    disc(fig.body, s * 0.32, 1.54, 0.388, 0.032, brass, 0.026)
    fig.body.flat(s * 0.32, 1.07, 0.366, 0.24, 0.22, 0.034, indigoDark)
  }
  for (const y of [1.11, 1.27, 1.43, 1.59]) {
    disc(fig.body, -0.185, y, 0.374, 0.034, brass, 0.028)
  }

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.24, 0, fit.armW + 0.015, 0.64, fit.armD + 0.015, indigo)
    a.box(x, 1.19, 0, fit.armW + 0.025, 0.105, fit.armD + 0.025, indigoDark)
    a.flat(x + s * (fit.armW * 0.525), 1.22, 0.06, 0.024, 0.042, 0.042, brass)
    hand(a, s, skin.skin)
  }

  buildTrouserLegs(fig, olive, oliveDark)
  // Upper-thigh cargo pockets placed cleanly above riding boot shafts (y = 0.70..0.86)
  for (const s of sides) {
    if (fig.shin) {
      // Seated: forward of the torso and above the boot shaft.
      fig.leg(s).flat(s * 0.487, 0.38, 0.14, 0.032, 0.15, 0.24, oliveDark)
      continue
    }
    fig.leg(s).flat(s * 0.482, 0.71, 0, 0.032, 0.15, 0.24, oliveDark)
  }
  return 'pants'
}

// 11. Strawberry sweet Lolita JSK over cream puff-sleeve blouse with cake & berry hem
function outfitF6StrawberrySweet(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const cream = 0xfff5e8
  const lace = 0xffffff
  const pink = 0xf4a8be
  const pinkLight = 0xffcad9
  const pinkDeep = 0xe07b9a
  const berry = 0xc93048
  const berryDark = 0x981f34
  const leaf = 0x5c9646
  const gold = 0xebc05c
  const cake = 0xffe4b8

  // Standard manager torso (cream blouse base) + pink JSK bodice
  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, cream)
  fig.body.box(0, 1.02, 0, 1.015, 0.56, 0.68, pink)
  fig.body.box(0, 1.79, 0.01, 0.62, 0.104, 0.694, lace)

  // JSK shoulder straps with front lace trim & bodice princess seams
  for (const s of sides) {
    fig.body.box(s * 0.34, 1.54, 0, 0.165, 0.347, 0.70, pink)
    fig.body.flat(s * 0.25, 1.598, 0.358, 0.042, 0.262, 0.026, lace)
    fig.body.flat(s * 0.18, 1.12, 0.354, 0.036, 0.40, 0.024, pinkLight)
    // Berry-red neck bow wings & ribbon tails
    fig.body.box(s * 0.12, 1.66, 0.365, 0.15, 0.095, 0.056, berry, s * 0.24)
    fig.body.flat(s * 0.06, 1.54, 0.362, 0.058, 0.14, 0.034, berryDark, s * 0.18)
  }
  fig.body.flat(0, 1.545, 0.354, 0.64, 0.054, 0.030, lace)
  fig.body.flat(0, 1.515, 0.358, 0.58, 0.024, 0.022, pinkLight)
  disc(fig.body, 0, 1.705, 0.398, 0.038, gold, 0.032)

  // High waist sash + pink waist bow with gold bead
  fig.body.box(0, 0.99, 0, 1.055, 0.115, 0.73, pinkDeep)
  fig.body.box(0, 0.995, 0.395, 0.115, 0.11, 0.068, pinkDeep)
  for (const s of sides) {
    fig.body.box(s * 0.165, 0.99, 0.39, 0.18, 0.115, 0.062, pink, s * 0.24)
    fig.skirt.flat(s * 0.095, 0.83, 0.408, 0.082, 0.18, 0.032, pinkDeep, s * 0.18)
  }
  disc(fig.body, 0, 1.048, 0.436, 0.036, gold, 0.032)

  // Tiered high-waisted sweet Lolita skirt (y = 0.68..1.00) + white petticoat lace
  fig.skirt.box(0, 0.68, 0, 1.20, 0.085, 0.825, lace)
  fig.skirt.box(0, 0.735, 0, 1.17, 0.095, 0.80, pinkLight)
  fig.skirt.box(0, 0.785, 0, 1.135, 0.22, 0.77, pink)
  for (const s of sides) {
    fig.skirt.flat(0, 0.84, s * 0.396, 1.12, 0.030, 0.022, lace)
    fig.skirt.flat(s * 0.576, 0.84, 0, 0.022, 0.030, 0.75, lace)
    // Front strawberry motifs (disc berries + green calyx)
    disc(fig.skirt, s * 0.36, 0.79, 0.412, 0.042, berry, 0.026)
    fig.skirt.flat(s * 0.36, 0.822, 0.420, 0.056, 0.022, 0.022, leaf)
    // Shortcake motifs flanked by strawberries
    fig.skirt.flat(s * 0.13, 0.755, 0.410, 0.092, 0.054, 0.024, cake)
    fig.skirt.flat(s * 0.13, 0.796, 0.414, 0.098, 0.024, 0.022, lace)
    disc(fig.skirt, s * 0.13, 0.825, 0.422, 0.022, berry, 0.020)
    // Back accent berries for 360-degree richness
    disc(fig.skirt, s * 0.26, 0.79, -0.412, 0.036, berry, 0.024)
  }

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.46, 0, fit.armW + 0.045, 0.41, fit.armD + 0.035, cream)
    a.box(x, 1.41, 0, fit.armW + 0.055, 0.072, fit.armD + 0.045, lace)
    a.box(x, 1.185, 0, 0.258, 0.235, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: pink, hem: lace, band: pinkLight, line: lace })
  return 'skirt'
}

// 12. Midnight velvet gothic Lolita OP with high white ruffle collar, corset lacing & violet arches
function outfitF7MidnightGothic(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const velvet = 0x252130
  const velvetDeep = 0x181520
  const white = 0xfaf7fc
  const purple = 0x6f4396
  const purpleLight = 0x9c6ec4
  const purpleDark = 0x4b286b
  const silver = 0xdce0eb
  const silverLight = 0xf4f7ff

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, velvet)
  // High white ruffled collar & front jabot panel
  fig.body.cyl(0, 1.80, 0, 0.365, 0.125, white, 0.375)
  fig.body.box(0, 1.56, 0.315, 0.46, 0.30, 0.068, white)

  // Corset panel & violet criss-cross lacing (offset Z per diagonal to prevent Z-fighting)
  fig.body.flat(0, 1.12, 0.342, 0.36, 0.42, 0.024, velvetDeep)
  for (const cy of [1.18, 1.30, 1.42]) {
    fig.body.flat(0, cy, 0.362, 0.030, 0.25, 0.018, purpleLight, 0.92)
    fig.body.flat(0, cy, 0.370, 0.030, 0.25, 0.018, purpleLight, -0.92)
  }

  for (const s of sides) {
    fig.body.flat(s * 0.215, 1.12, 0.346, 0.036, 0.44, 0.024, white)
    // Royal purple neck bow wings & tails
    fig.body.box(s * 0.145, 1.65, 0.368, 0.175, 0.11, 0.058, purple, s * 0.24)
    fig.body.flat(s * 0.08, 1.51, 0.369, 0.068, 0.16, 0.034, purpleDark, s * 0.20)
  }
  // Silver rose brooch at neckline
  disc(fig.body, 0, 1.705, 0.405, 0.054, silver, 0.036)
  disc(fig.body, 0, 1.705, 0.426, 0.028, silverLight, 0.020)

  // Waistband + royal purple waist bow & silver drop charm
  fig.body.box(0, 0.995, 0, 1.05, 0.105, 0.72, purpleDark)
  fig.body.box(0, 1.00, 0.39, 0.115, 0.105, 0.062, purpleDark)
  for (const s of sides) {
    fig.body.box(s * 0.16, 0.995, 0.386, 0.175, 0.11, 0.058, purple, s * 0.22)
    fig.skirt.flat(s * 0.095, 0.83, 0.402, 0.075, 0.18, 0.030, purple, s * 0.16)
  }
  disc(fig.body, 0, 0.955, 0.424, 0.036, silver, 0.028)

  // Dual black-and-white petticoat + midnight velvet skirt with gothic violet arches (y = 0.68..1.00)
  fig.skirt.box(0, 0.68, 0, 1.20, 0.058, 0.825, velvetDeep)
  fig.skirt.box(0, 0.725, 0, 1.18, 0.078, 0.808, white)
  fig.skirt.box(0, 0.785, 0, 1.14, 0.22, 0.775, velvet)
  for (const s of sides) {
    fig.skirt.flat(0, 0.80, s * 0.398, 1.12, 0.028, 0.022, purpleLight)
    fig.skirt.flat(s * 0.578, 0.81, 0, 0.022, 0.034, 0.75, purpleLight)
    for (const ax of [-0.40, -0.20, 0, 0.20, 0.40]) {
      fig.skirt.flat(ax, 0.82, s * 0.402, 0.078, 0.082, 0.024, purple)
      fig.skirt.flat(ax, 0.875, s * 0.408, 0.054, 0.054, 0.020, purpleLight, 0.785)
    }
  }

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.44, 0, fit.armW + 0.045, 0.43, fit.armD + 0.035, velvet)
    a.box(x, 1.33, 0, fit.armW + 0.015, 0.14, fit.armD + 0.01, velvetDeep)
    a.box(x, 1.29, 0, fit.armW + 0.06, 0.068, fit.armD + 0.05, velvet)
    a.box(x, 1.255, 0, fit.armW + 0.072, 0.048, fit.armD + 0.062, white)
    a.box(x, 1.185, 0, 0.258, 0.09, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: velvet, hem: velvetDeep, band: white, line: purpleLight })
  return 'skirt'
}

// 13. Classic burgundy rose Lolita OP with champagne pleated bodice, 3 rose bows & draped bustle
function outfitF8RoseClassic(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const burgundy = 0x7c2030
  const burgundyDark = 0x57121f
  const burgundyLight = 0xa13346
  const champagne = 0xf5e5c8
  const champagneShade = 0xdcc39b
  const lace = 0xfdf3e2
  const gold = 0xd9a84c

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, burgundy)
  // Burgundy collar with antique-gold edge
  fig.body.box(0, 1.79, 0.01, 0.66, 0.095, 0.685, burgundyDark)
  fig.body.flat(0, 1.775, 0.354, 0.56, 0.028, 0.026, gold)

  // Champagne pleated stomacher with antique-gold framing & 3 tiered mini rose bows
  fig.body.box(0, 1.12, 0.325, 0.40, 0.54, 0.056, champagne)
  for (const px of [-0.12, 0.12]) {
    fig.body.flat(px, 1.14, 0.358, 0.026, 0.49, 0.018, champagneShade)
  }
  fig.body.flat(0, 1.105, 0.358, 0.45, 0.032, 0.026, gold)
  for (const s of sides) {
    fig.body.flat(s * 0.215, 1.11, 0.356, 0.036, 0.55, 0.026, gold)
    fig.body.box(s * 0.125, 1.655, 0.37, 0.145, 0.092, 0.054, burgundyDark, s * 0.26)
  }
  disc(fig.body, 0, 1.70, 0.406, 0.050, gold, 0.034)
  disc(fig.body, 0, 1.70, 0.428, 0.032, burgundyLight, 0.020)

  for (const by of [1.50, 1.36, 1.22]) {
    for (const s of sides) {
      fig.body.flat(s * 0.058, by, 0.372, 0.088, 0.052, 0.030, burgundy, s * 0.22)
    }
    disc(fig.body, 0, by + 0.026, 0.394, 0.022, gold, 0.022)
  }

  // Waistband with gold trim
  fig.body.box(0, 0.995, 0, 1.045, 0.105, 0.715, burgundyDark)
  fig.body.flat(0, 1.035, 0.368, 1.02, 0.024, 0.020, gold)

  // Scalloped ivory lace hem + burgundy skirt + sculpted side swags & golden rose damask border
  fig.skirt.box(0, 0.68, 0, 1.195, 0.08, 0.82, lace)
  fig.skirt.box(0, 0.74, 0, 1.145, 0.26, 0.78, burgundy)
  for (const s of sides) {
    fig.skirt.box(s * 0.54, 0.80, 0.02, 0.14, 0.20, 0.70, burgundyDark, -s * 0.14)
    fig.skirt.flat(s * 0.44, 0.82, 0.402, 0.24, 0.16, 0.028, burgundyDark, s * 0.26)
    fig.skirt.flat(0, 0.758, s * 0.402, 1.13, 0.022, 0.022, gold)
    fig.skirt.flat(0, 0.835, s * 0.402, 1.13, 0.022, 0.022, gold)
    fig.skirt.flat(s * 0.585, 0.77, 0, 0.022, 0.065, 0.752, gold)
  }
  for (const rx of [-0.38, -0.19, 0, 0.19, 0.38]) {
    disc(fig.skirt, rx, 0.806, 0.412, 0.030, gold, 0.022)
    disc(fig.skirt, rx, 0.806, 0.426, 0.015, burgundyLight, 0.016)
  }

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.38, 0, fit.armW + 0.045, 0.49, fit.armD + 0.035, burgundy)
    a.box(x, 1.35, 0, fit.armW + 0.025, 0.045, fit.armD + 0.02, gold)
    a.box(x, 1.305, 0, fit.armW + 0.052, 0.058, fit.armD + 0.042, lace)
    a.box(x, 1.185, 0, 0.258, 0.135, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: burgundy, hem: lace, band: gold, line: gold })
  return 'skirt'
}

// 14. Sky-blue Alice Lolita dress with puff blouse, gold key bow, heart-pocket apron & watch hem
function outfitF9SkyAlice(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const sky = 0x6ea6db
  const skyLight = 0x99c6ee
  const navy = 0x264374
  const white = 0xfafcff
  const lace = 0xe9f2fb
  const gold = 0xebbc54
  const watchFace = 0xfff8e4

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, white)
  fig.body.box(0, 1.01, 0, 1.015, 0.56, 0.68, sky)
  fig.body.box(0, 1.79, 0.01, 0.64, 0.104, 0.694, white)

  // Front white apron bib with sky-blue criss-cross lacing
  fig.body.flat(0, 1.12, 0.352, 0.38, 0.44, 0.024, white)
  for (const cy of [1.22, 1.38]) {
    fig.body.flat(0, cy, 0.368, 0.028, 0.24, 0.018, skyLight, 0.90)
    fig.body.flat(0, cy, 0.376, 0.028, 0.24, 0.018, skyLight, -0.90)
  }

  for (const s of sides) {
    fig.body.box(s * 0.34, 1.54, 0, 0.17, 0.347, 0.70, sky)
    fig.body.box(s * 0.44, 1.56, 0, 0.08, 0.30, 0.72, white)
    // Navy neck bow & tails
    fig.body.box(s * 0.135, 1.66, 0.368, 0.16, 0.095, 0.056, navy, s * 0.24)
    fig.body.flat(s * 0.07, 1.52, 0.364, 0.06, 0.15, 0.034, navy, s * 0.20)
  }
  // Golden key pendant under the navy bow
  disc(fig.body, 0, 1.65, 0.404, 0.036, gold, 0.028)
  fig.body.flat(0, 1.54, 0.402, 0.026, 0.095, 0.024, gold)
  fig.body.flat(0.028, 1.555, 0.403, 0.028, 0.020, 0.018, gold)

  // White apron waistband & rear apron bow
  fig.body.box(0, 0.99, 0, 1.055, 0.105, 0.73, white)
  for (const s of sides) {
    fig.body.box(s * 0.18, 0.98, -0.40, 0.20, 0.13, 0.065, white, -s * 0.24)
    fig.body.flat(s * 0.10, 0.80, -0.41, 0.08, 0.20, 0.032, lace, -s * 0.16)
  }

  // White petticoat lace + sky-blue skirt (y = 0.68..1.00) + white ruffled apron with heart pockets
  fig.skirt.box(0, 0.68, 0, 1.20, 0.082, 0.825, white)
  fig.skirt.box(0, 0.74, 0, 1.15, 0.26, 0.785, sky)
  fig.skirt.box(0, 0.815, 0.402, 0.80, 0.185, 0.044, lace)
  fig.skirt.box(0, 0.835, 0.412, 0.72, 0.172, 0.042, white)
  for (const s of sides) {
    // Heart-shaped apron pockets (sky-blue outline + staggered white heart fill to prevent Z-fighting)
    disc(fig.skirt, s * 0.21 - 0.028, 0.916, 0.440, 0.042, skyLight, 0.022)
    disc(fig.skirt, s * 0.21 + 0.028, 0.916, 0.443, 0.042, skyLight, 0.022)
    fig.skirt.flat(s * 0.21, 0.873, 0.438, 0.074, 0.062, 0.020, skyLight, 0.785)
    disc(fig.skirt, s * 0.21 - 0.026, 0.916, 0.451, 0.030, white, 0.018)
    disc(fig.skirt, s * 0.21 + 0.026, 0.916, 0.454, 0.030, white, 0.018)
    fig.skirt.flat(s * 0.21, 0.879, 0.449, 0.052, 0.046, 0.016, white, 0.785)
    // Gold border trim
    fig.skirt.flat(0, 0.762, s * 0.402, 1.13, 0.022, 0.020, gold)
    fig.skirt.flat(s * 0.585, 0.762, 0, 0.020, 0.022, 0.75, gold)
    // Tiny teacup motifs along front hem
    fig.skirt.flat(s * 0.17, 0.768, 0.408, 0.056, 0.036, 0.022, white)
    fig.skirt.flat(s * 0.17, 0.760, 0.415, 0.074, 0.014, 0.020, gold)
  }
  // Golden pocket-watch motifs along the sky-blue border
  for (const wx of [-0.35, 0, 0.35]) {
    disc(fig.skirt, wx, 0.788, 0.406, 0.036, gold, 0.024)
    disc(fig.skirt, wx, 0.788, 0.420, 0.023, watchFace, 0.018)
  }

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.46, 0, fit.armW + 0.045, 0.41, fit.armD + 0.035, white)
    a.box(x, 1.41, 0, fit.armW + 0.055, 0.068, fit.armD + 0.045, lace)
    a.box(x, 1.185, 0, 0.258, 0.235, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: sky, hem: white, band: gold, apron: white, apronHalf: 0.40 })
  return 'skirt'
}

// 15. Matcha tea-party Lolita OP with scalloped cape collar, cream pintuck front & split overskirt
function outfitF10MatchaTea(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const matcha = 0x76aa82
  const matchaLight = 0x9ec9a6
  const matchaDark = 0x52805e
  const cream = 0xfaf0d6
  const creamShade = 0xe3d1aa
  const lace = 0xfffcf2
  const gold = 0xe5b856
  const flower = 0xffdf78

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, matcha)
  // Cream pintuck buttoned front panel
  fig.body.box(0, 1.08, 0.322, 0.40, 0.66, 0.054, cream)
  for (const px of [-0.12, 0.12]) {
    fig.body.flat(px, 1.10, 0.354, 0.026, 0.60, 0.018, creamShade)
  }
  for (const by of [1.20, 1.33, 1.46, 1.59]) {
    disc(fig.body, 0, by, 0.368, 0.024, gold, 0.024)
  }

  // Scalloped white-lace cape collar (back flap + arched front lapels)
  fig.body.box(0, 1.66, -0.345, 0.96, 0.20, 0.075, matchaLight)
  fig.body.flat(0, 1.635, -0.39, 0.98, 0.040, 0.026, lace)
  for (const s of sides) {
    fig.body.flat(s * 0.215, 1.09, 0.354, 0.036, 0.62, 0.024, lace)
    fig.body.box(s * 0.25, 1.67, 0.348, 0.34, 0.18, 0.068, matchaLight, -s * 0.22)
    fig.body.flat(s * 0.26, 1.645, 0.388, 0.34, 0.038, 0.026, lace, -s * 0.22)
  }
  disc(fig.body, 0, 1.72, 0.392, 0.034, gold, 0.028)

  // Matcha & gold-edged waist sash + large waist bow
  fig.body.box(0, 0.995, 0, 1.055, 0.105, 0.725, matchaDark)
  fig.body.flat(0, 1.08, 0.372, 1.04, 0.020, 0.020, gold)
  fig.body.box(0, 1.00, 0.395, 0.115, 0.105, 0.064, matchaDark)
  for (const s of sides) {
    fig.body.box(s * 0.175, 0.995, 0.39, 0.20, 0.115, 0.060, matchaLight, s * 0.24)
    fig.body.flat(s * 0.175, 1.04, 0.426, 0.16, 0.022, 0.018, gold, s * 0.24)
    fig.skirt.flat(s * 0.10, 0.81, 0.408, 0.082, 0.20, 0.030, matchaLight, s * 0.18)
  }

  // Cream underskirt reveal + split white-lace overskirt with yellow blossoms & gold leaf hem
  fig.skirt.box(0, 0.68, 0, 1.20, 0.078, 0.825, lace)
  fig.skirt.box(0, 0.738, 0, 1.15, 0.262, 0.785, matcha)
  fig.skirt.box(0, 0.77, 0.398, 0.44, 0.228, 0.036, cream)
  for (const s of sides) {
    fig.skirt.flat(s * 0.26, 0.815, 0.416, 0.044, 0.205, 0.026, lace, -s * 0.24)
    fig.skirt.flat(s * 0.42, 0.82, 0.406, 0.30, 0.034, 0.024, lace, s * 0.14)
    fig.skirt.flat(0, 0.76, s * 0.402, 1.13, 0.024, 0.022, gold)
    fig.skirt.flat(s * 0.585, 0.76, 0, 0.022, 0.024, 0.75, gold)
    // Cream underskirt yellow tea blossoms
    disc(fig.skirt, s * 0.11, 0.82, 0.424, 0.034, flower, 0.022)
    disc(fig.skirt, s * 0.11, 0.82, 0.438, 0.016, gold, 0.016)
    // Side skirt yellow blossoms on golden vine
    disc(fig.skirt, s * 0.37, 0.785, 0.412, 0.030, flower, 0.022)
    disc(fig.skirt, s * 0.37, 0.785, 0.426, 0.014, gold, 0.016)
  }
  disc(fig.skirt, 0, 0.785, 0.422, 0.028, flower, 0.022)
  disc(fig.skirt, 0, 0.785, 0.436, 0.014, gold, 0.016)

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.46, 0, fit.armW + 0.045, 0.41, fit.armD + 0.035, matcha)
    a.box(x, 1.41, 0, fit.armW + 0.055, 0.068, fit.armD + 0.045, lace)
    a.box(x, 1.185, 0, 0.258, 0.235, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: matcha, hem: lace, band: gold, apron: cream, apronHalf: 0.22 })
  return 'skirt'
}

// Helper for cuffed knee-length shorts with bare calves underneath (standing + seated).
// Uses exact leg gauge (0.465 × 0.57) for thigh shorts and places cuffs strictly above sock top (y = 0.508)
// and narrower than riding boots (0.491 × 0.615) so all 15 shoes clear every face by >= 0.006.
function buildShortsLegs(
  figure: OutfitFigure,
  skin: number,
  shortsColor: number,
  cuffColor?: number,
) {
  if (figure.shin) {
    buildSeatedLegs(figure, figure.shin, skin)
    for (const s of sides) {
      const p = s * 0.254
      figure.leg(s).box(p, 0.535, 0, 0.524, 0.385, 0.642, shortsColor)
      if (cuffColor !== undefined) {
        figure.leg(s).box(p, 0.535, 0, 0.562, 0.055, 0.656, cuffColor)
      }
    }
    figure.body.box(0, 0.607, -0.11, 0.94, 0.267, 0.42, shortsColor)
    return
  }
  for (const s of sides) {
    const l = figure.leg(s)
    const p = s * 0.25
    l.box(p, 0.23, 0, 0.465, 0.305, 0.57, skin)
    l.box(p, 0.535, 0, 0.465, 0.385, 0.57, shortsColor)
    if (cuffColor !== undefined) {
      l.box(p, 0.535, 0, 0.474, 0.055, 0.586, cuffColor)
    }
  }
}

// 16. Rabbit creamy-pink apron jumper dress with dropped bunny-ear hood, pink bow & carrot pocket
function outfitA1RabbitDress(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const blouse = 0xfff6ea
  const pink = 0xf4a8b4
  const pinkLight = 0xffc6cf
  const pinkDark = 0xdc8496
  const lace = 0xfffaf2
  const carrot = 0xf28d35
  const leaf = 0x599c4a

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, blouse)
  // Pink jumper bib & shoulder straps
  fig.body.box(0, 1.04, 0.342, 0.58, 0.62, 0.044, pink)
  fig.body.flat(0, 1.655, 0.368, 0.56, 0.028, 0.020, lace)
  for (const s of sides) {
    fig.body.box(s * 0.285, 1.66, 0.01, 0.125, 0.23, 0.695, pinkDark)
    // Dropped cream bunny-ear hood resting on shoulders/upper back
    fig.body.box(s * 0.28, 1.72, -0.355, 0.44, 0.19, 0.11, blouse, s * 0.16)
    fig.body.box(s * 0.46, 1.38, -0.39, 0.16, 0.38, 0.085, blouse, s * 0.36)
    fig.body.flat(s * 0.47, 1.38, -0.440, 0.085, 0.26, 0.020, pinkLight, s * 0.36)
  }
  // Collar & waist sash + front pink bow
  fig.body.box(0, 1.76, 0.346, 0.42, 0.11, 0.056, lace)
  fig.body.box(0, 0.995, 0, 1.055, 0.105, 0.750, pinkDark)
  fig.body.box(0, 1.00, 0.408, 0.115, 0.105, 0.064, pinkDark)
  for (const s of sides) {
    fig.body.box(s * 0.175, 0.995, 0.402, 0.20, 0.115, 0.060, pinkLight, s * 0.24)
    fig.skirt.flat(s * 0.10, 0.81, 0.408, 0.085, 0.20, 0.030, pinkLight, s * 0.18)
  }

  // Flared pink apron skirt with lace hem, bunny pom-poms & carrot pocket
  fig.skirt.box(0, 0.68, 0, 1.20, 0.078, 0.825, lace)
  fig.skirt.box(0, 0.738, 0, 1.15, 0.262, 0.785, pink)
  fig.skirt.flat(0, 0.755, 0.402, 1.13, 0.032, 0.024, lace)
  fig.skirt.box(-0.24, 0.78, 0.408, 0.24, 0.19, 0.036, pinkLight)
  fig.skirt.flat(-0.24, 0.955, 0.428, 0.23, 0.026, 0.020, lace)
  fig.skirt.box(-0.24, 0.81, 0.432, 0.075, 0.11, 0.022, carrot, 0.24)
  fig.skirt.box(-0.22, 0.91, 0.440, 0.065, 0.04, 0.020, leaf)
  for (const s of sides) {
    disc(fig.skirt, s * 0.44, 0.75, 0.414, 0.048, lace, 0.045)
  }

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.47, 0, fit.armW + 0.055, 0.40, fit.armD + 0.045, blouse)
    a.box(x, 1.42, 0, fit.armW + 0.065, 0.062, fit.armD + 0.055, lace)
    a.box(x, 1.185, 0, 0.258, 0.245, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: pink, hem: lace, band: pinkLight })
  return 'skirt'
}

// 17. Sheep fluffy cream lamb-wool capelet, warm apricot knit & layered cloud-pleated skirt
function outfitA2SheepCape(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const knit = 0xf2ad82
  const knitDark = 0xd98e62
  const wool = 0xfbf4e4
  const woolLight = 0xfffaf0
  const woolShade = 0xe6d7ba
  const oat = 0xe8d4b8
  const toggle = 0x9e693b
  const ribbon = 0xf5dfbe
  const gold = 0xf2c249

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, knit)
  // Fluffy lamb-wool capelet draped across upper torso & shoulders (high above waist)
  fig.body.box(0, 1.38, 0, 1.14, 0.46, 0.78, wool)
  fig.body.box(0, 1.76, 0, 0.78, 0.14, 0.74, woolLight)
  fig.body.box(0, 1.34, 0, 1.17, 0.075, 0.805, woolShade)
  // Twin caramel toggle buttons + golden bell bow at capelet front
  for (const ty of [1.66, 1.52]) {
    fig.body.box(0, ty, 0.408, 0.24, 0.056, 0.046, toggle)
    for (const s of sides) {
      fig.body.flat(s * 0.16, ty, 0.414, 0.065, 0.036, 0.028, woolShade)
    }
  }
  fig.body.box(0, 1.39, 0.415, 0.26, 0.088, 0.048, ribbon)
  disc(fig.body, 0, 1.36, 0.448, 0.046, gold, 0.046)

  // Cream waistband + tiered cloud-pleated cream & oat skirt
  fig.body.box(0, 0.99, 0, 1.045, 0.095, 0.71, woolShade)
  fig.skirt.box(0, 0.68, 0, 1.20, 0.085, 0.825, woolLight)
  fig.skirt.box(0, 0.74, 0, 1.17, 0.095, 0.805, oat)
  fig.skirt.box(0, 0.80, 0, 1.13, 0.20, 0.775, wool)

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.54, 0, fit.armW + 0.065, 0.34, fit.armD + 0.055, wool)
    a.box(x, 1.40, 0, fit.armW + 0.035, 0.16, fit.armD + 0.025, knit)
    a.box(x, 1.36, 0, fit.armW + 0.045, 0.055, fit.armD + 0.035, knitDark)
    a.box(x, 1.185, 0, 0.258, 0.195, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: wool, hem: woolLight, band: oat })
  return 'skirt'
}

// 18. Cat cream & charcoal sailor hoodie sweatshirt + caramel plaid pleated skirt
function outfitA3CatSailor(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const cream = 0xfbf4ea
  const charcoal = 0x3b3536
  const trim = 0xf5ece0
  const bow = 0xd9a16c
  const bowDark = 0x9c6638
  const gold = 0xf2c249
  const plaid = 0xb88558
  const plaidDark = 0x4a3931
  const plaidLight = 0xe3be92
  const innerPink = 0xf2b3b8

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, cream)
  // Dark charcoal sailor collar + dropped cat-ear hood on upper back
  fig.body.box(0, 1.54, -0.355, 0.90, 0.33, 0.075, charcoal)
  fig.body.flat(0, 1.57, -0.398, 0.84, 0.032, 0.022, trim)
  for (const s of sides) {
    fig.body.box(s * 0.26, 1.66, 0.352, 0.42, 0.21, 0.060, charcoal, -s * 0.32)
    fig.body.flat(s * 0.27, 1.635, 0.388, 0.40, 0.028, 0.022, trim, -s * 0.32)
    // Cute small cat ears on dropped collar hood at shoulder backs
    fig.body.cyl(s * 0.42, 1.80, -0.34, 0.095, 0.17, charcoal, 0.028, -s * 0.24)
    fig.body.cyl(s * 0.42, 1.81, -0.30, 0.055, 0.11, innerPink, 0.018, -s * 0.24)
  }
  // Caramel cat-paw bow + tiny golden bell on chest
  for (const s of sides) {
    fig.body.box(s * 0.16, 1.50, 0.365, 0.21, 0.13, 0.056, bow, s * 0.26)
    fig.body.flat(s * 0.12, 1.38, 0.368, 0.09, 0.16, 0.030, bowDark, s * 0.22)
  }
  fig.body.box(0, 1.50, 0.38, 0.10, 0.10, 0.062, bowDark)
  disc(fig.body, 0, 1.46, 0.422, 0.044, gold, 0.044)

  // Cream sweatshirt hem + caramel-charcoal plaid pleated skirt + black side ribbon
  fig.body.box(0, 0.99, 0, 1.035, 0.088, 0.70, trim)
  fig.skirt.box(0, 0.69, 0, 1.16, 0.30, 0.78, plaid)
  for (const s of sides) {
    fig.skirt.flat(0, 0.78, s * 0.398, 1.14, 0.036, 0.022, plaidDark)
    fig.skirt.flat(0, 0.87, s * 0.398, 1.14, 0.028, 0.022, plaidLight)
    fig.skirt.flat(s * 0.588, 0.78, 0, 0.022, 0.036, 0.76, plaidDark)
  }
  for (const px of [-0.36, -0.12, 0.12, 0.36]) {
    fig.skirt.flat(px, 0.70, 0.405, 0.042, 0.28, 0.022, plaidDark)
  }
  fig.skirt.box(-0.42, 0.92, 0.402, 0.15, 0.10, 0.046, charcoal)
  fig.skirt.flat(-0.44, 0.68, 0.408, 0.058, 0.26, 0.026, charcoal, 0.10)

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.45, 0, fit.armW + 0.04, 0.42, fit.armD + 0.03, cream)
    a.box(x, 1.40, 0, fit.armW + 0.05, 0.072, fit.armD + 0.04, charcoal)
    a.flat(x, 1.425, 0, fit.armW + 0.064, 0.022, fit.armD + 0.054, trim)
    a.box(x, 1.185, 0, 0.258, 0.235, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin, { main: plaid, hem: plaidDark, band: plaidLight })
  return 'skirt'
}

// 19. Dog cream shirt, green bow tie & warm caramel plaid cuffed overall shorts
function outfitA4DogOveralls(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const shirt = 0xfbf4ea
  const green = 0x629648
  const greenDark = 0x477332
  const plaid = 0xb87e4b
  const plaidDark = 0x8c5930
  const cuff = 0xd4a472
  const brass = 0xd9a648
  const bone = 0xf8ebd4

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, shirt)
  // Shirt collar + grass-green bow tie
  fig.body.box(0, 1.78, 0.344, 0.44, 0.10, 0.052, shirt)
  for (const s of sides) {
    fig.body.box(s * 0.12, 1.72, 0.368, 0.15, 0.095, 0.052, green, s * 0.18)
  }
  fig.body.box(0, 1.72, 0.382, 0.075, 0.075, 0.056, greenDark)

  // Warm caramel plaid overall bib, straps, waist band & pocket with bone emblem
  fig.body.box(0, 0.854, 0, 1.035, 0.38, 0.695, plaid)
  fig.body.box(0, 1.18, 0.348, 0.64, 0.44, 0.048, plaid)
  fig.body.box(0, 1.24, 0.376, 0.38, 0.24, 0.034, plaidDark)
  // Mini cream bone & paw accent on chest pocket
  fig.body.box(0.06, 1.30, 0.398, 0.14, 0.046, 0.022, bone, -0.22)
  disc(fig.body, -0.09, 1.36, 0.398, 0.044, bone, 0.022)
  fig.body.box(0, 1.06, 0, 1.055, 0.095, 0.72, plaidDark)
  for (const s of sides) {
    fig.body.box(s * 0.29, 1.56, 0.01, 0.13, 0.34, 0.70, plaidDark)
    disc(fig.body, s * 0.29, 1.58, 0.386, 0.038, brass, 0.032)
    disc(fig.body, s * 0.44, 1.08, 0.368, 0.032, brass, 0.028)
  }

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.46, 0, fit.armW + 0.035, 0.41, fit.armD + 0.025, shirt)
    a.box(x, 1.185, 0, 0.258, 0.285, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildShortsLegs(fig, skin.skin, plaid, cuff)
  return 'skirt'
}

// 20. Hamster cream-striped tee & honey-brown plush sunflower-pocket bloomer overalls
function outfitA5HamsterRomper(fig: OutfitFigure, skin: SkinPalette, fit: Fit): LegCoverage {
  const tee = 0xfcf2d6
  const stripe = 0xe6c88a
  const honey = 0xc48a52
  const honeyDark = 0x9e6836
  const honeyLight = 0xdfa76f
  const tail = 0xfff8eb
  const sunflower = 0xf5c63d
  const sunCenter = 0x6b4423
  const leaf = 0x599646

  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, tee)
  for (const sy of [1.72, 1.54, 1.36]) {
    fig.body.flat(0, sy, 0.338, 0.96, 0.036, 0.020, stripe)
  }

  // Plush honey-brown romper bib, straps & rounded bloomer waist
  fig.body.box(0, 0.854, 0, 1.055, 0.40, 0.715, honey)
  fig.body.box(0, 1.20, 0.352, 0.66, 0.44, 0.052, honey)
  fig.body.box(0, 1.24, 0.382, 0.44, 0.26, 0.036, honeyLight)
  // Cute sunflower emblem on chest pocket
  fig.body.flat(-0.08, 1.34, 0.406, 0.10, 0.044, 0.020, leaf, 0.42)
  fig.body.box(0.02, 1.34, 0.408, 0.13, 0.13, 0.028, sunflower, 0.785)
  fig.body.box(0.02, 1.34, 0.416, 0.115, 0.115, 0.022, sunflower)
  disc(fig.body, 0.02, 1.34, 0.432, 0.042, sunCenter, 0.024)

  for (const s of sides) {
    fig.body.box(s * 0.295, 1.58, 0.01, 0.135, 0.32, 0.70, honeyDark)
    disc(fig.body, s * 0.295, 1.60, 0.388, 0.038, sunflower, 0.030)
  }
  // Fluffy cream hamster pom-pom tail charm on back/hip
  disc(fig.body, 0, 0.96, -0.39, 0.115, tail, 0.115)

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.46, 0, fit.armW + 0.035, 0.41, fit.armD + 0.025, tee)
    a.flat(x, 1.56, 0, fit.armW + 0.048, 0.034, fit.armD + 0.038, stripe)
    a.box(x, 1.185, 0, 0.258, 0.285, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildShortsLegs(fig, skin.skin, honey, honeyDark)
  return 'skirt'
}

const OUTFIT_BUILDERS: Record<string, (fig: OutfitFigure, skin: SkinPalette, fit: Fit) => LegCoverage> = {
  outfit_f1_olive_apron:       outfitF1OliveApron,
  outfit_f2_harbor_sailor:     outfitF2HarborSailor,
  outfit_f3_vineyard_cardigan: outfitF3VineyardCardigan,
  outfit_f4_apricot_tea:       outfitF4ApricotTea,
  outfit_f5_orange_overalls:   outfitF5OrangeOveralls,
  outfit_f6_strawberry_sweet:  outfitF6StrawberrySweet,
  outfit_f7_midnight_gothic:   outfitF7MidnightGothic,
  outfit_f8_rose_classic:      outfitF8RoseClassic,
  outfit_f9_sky_alice:         outfitF9SkyAlice,
  outfit_f10_matcha_tea:       outfitF10MatchaTea,
  outfit_m1_leather_vest:      outfitM1LeatherVest,
  outfit_m2_corduroy_jacket:   outfitM2CorduroyJacket,
  outfit_m3_harbor_stripe:     outfitM3HarborStripe,
  outfit_m4_oatmeal_vest:      outfitM4OatmealVest,
  outfit_m5_denim_chore:       outfitM5DenimChore,
  outfit_a1_rabbit_dress:      outfitA1RabbitDress,
  outfit_a2_sheep_cape:        outfitA2SheepCape,
  outfit_a3_cat_sailor:        outfitA3CatSailor,
  outfit_a4_dog_overalls:      outfitA4DogOveralls,
  outfit_a5_hamster_romper:    outfitA5HamsterRomper,
}

export function buildManorOwnerOutfit(
  figure: Figure,
  outfitId: string,
  skin: SkinPalette,
  bodyType: ManorOwnerBodyType,
  shin?: LegKit,
): LegCoverage {
  const build = OUTFIT_BUILDERS[outfitId]
  if (!build) {
    throw new Error(`Unknown manor owner outfit: ${outfitId}`)
  }
  const { body, head, arm, leg } = figure
  return build({ body, head, arm, leg, skirt: shin ? new Kit() : body, shin }, skin, fitFor(bodyType))
}

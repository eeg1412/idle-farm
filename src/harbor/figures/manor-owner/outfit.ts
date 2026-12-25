import { disc, hand, sides, type Figure } from '../parts'
import type { ManorOwnerBodyType, SkinPalette } from './palette'

export type LegCoverage = 'pants' | 'skirt'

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
function buildTrouserLegs(figure: Figure, color: number, cuffColor?: number) {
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
function buildSkirtBaseLegs(figure: Figure, skin: number) {
  for (const s of sides) {
    const l = figure.leg(s)
    l.box(s * 0.25, 0.23, 0, 0.465, 0.69, 0.57, skin)
  }
}

// 1. Olive pastoral apron dress — modeled after field-female.ts high-waisted craft
function outfitF1OliveApron(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
  const cream = 0xffebd7
  const white = 0xfff9ed
  const olive = 0x7b803f
  const leaf = 0x515e2b
  const leather = 0x835034
  const gold = 0xe3aa51
  const gem = 0x4f7836

  // Standard manager torso + high-waisted layered skirt (y = 0.70..0.92) exposing full legs
  fig.body.box(0, 0.854, 0, 1.0, 1.026, 0.66, cream)
  fig.body.box(0, 0.70, 0, 1.18, 0.14, 0.80, white)
  fig.body.box(0, 0.78, 0, 1.12, 0.22, 0.75, olive)
  fig.body.flat(0, 0.80, 0.382, 1.10, 0.032, 0.022, 0xf1d29b)

  // Crisp front apron panel, pocket & olive bib
  fig.body.box(0, 0.76, 0.388, 0.78, 0.44, 0.072, white)
  fig.body.flat(0, 0.81, 0.428, 0.76, 0.03, 0.022, gold)
  fig.body.flat(-0.20, 0.90, 0.434, 0.22, 0.19, 0.032, olive)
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

  buildSkirtBaseLegs(fig, skin.skin)
  return 'skirt'
}

// 2. Harbor sailor blouse with coral neckerchief & high-waisted pleated skirt (tasks-female craft)
function outfitF2HarborSailor(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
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
  fig.body.box(0, 0.74, 0, 1.12, 0.24, 0.765, blue)
  fig.body.box(0, 0.69, 0, 1.15, 0.08, 0.798, white)
  for (const s of sides) {
    fig.body.flat(0, 0.77, s * 0.388, 1.10, 0.034, 0.026, white)
    fig.body.flat(s * 0.558, 0.77, 0, 0.028, 0.034, 0.765, white)
    for (const end of sides) {
      fig.body.flat(s * 0.30, 0.80, end * 0.39, 0.125, 0.17, 0.032, blueDark, s * 0.20)
    }

    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.45, 0, fit.armW, 0.43, fit.armD, white)
    a.box(x, 1.41, 0, fit.armW + 0.028, 0.11, fit.armD + 0.028, blue)
    a.flat(x, 1.445, 0, fit.armW + 0.042, 0.032, fit.armD + 0.042, white)
    a.box(x, 1.185, 0, 0.258, 0.24, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }
  fig.body.box(0.11, 0.955, 0.375, 0.20, 0.095, 0.055, coral, -0.18)

  buildSkirtBaseLegs(fig, skin.skin)
  return 'skirt'
}

// 3. Vineyard wine cardigan, ivory jabot blouse & high-waisted plaid skirt
function outfitF3VineyardCardigan(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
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
  fig.body.box(0, 1.77, 0, 0.72, 0.11, 0.69, ivory)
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
  fig.body.box(0, 1.01, 0, 1.03, 0.125, 0.70, leather)
  fig.body.flat(0, 1.005, 0.368, 0.22, 0.138, 0.052, gold)
  fig.body.flat(0, 1.035, 0.396, 0.142, 0.078, 0.024, leather)

  // High-waisted checkered plaid skirt + ivory hem petticoat (y = 0.69..0.98)
  fig.body.box(0, 0.74, 0, 1.13, 0.27, 0.77, plaid)
  fig.body.box(0, 0.69, 0, 1.16, 0.075, 0.80, ivory)
  for (const s of sides) {
    const zf = s * 0.392
    fig.body.flat(0, 0.785, zf, 1.11, 0.038, 0.024, plaidDark)
    fig.body.flat(0, 0.895, zf, 1.11, 0.034, 0.024, plaidCream)
    for (const vx of [-0.34, 0, 0.34]) {
      fig.body.flat(vx, 0.745, zf + s * 0.008, 0.052, 0.25, 0.022, plaidDark)
    }

    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.24, 0, fit.armW, 0.64, fit.armD, wine)
    a.box(x, 1.23, 0, fit.armW + 0.022, 0.125, fit.armD + 0.022, wineDark)
    a.flat(x, 1.255, 0, fit.armW + 0.032, 0.032, fit.armD + 0.032, gold)
    a.box(x, 1.175, 0, fit.armW - 0.02, 0.085, fit.armD - 0.02, ivory)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin)
  return 'skirt'
}

// 4. Apricot floral tea dress with square lace neck, sage sash & high-waisted tiered skirt
function outfitF4ApricotTea(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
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
  fig.body.box(0, 1.015, 0.38, 0.125, 0.115, 0.06, sageDark)
  for (const s of sides) {
    fig.body.box(s * 0.16, 1.01, 0.375, 0.165, 0.105, 0.055, sage, s * 0.22)
    fig.body.flat(s * 0.09, 0.81, 0.39, 0.082, 0.23, 0.036, sage, s * 0.12)
  }

  // High-waisted two-tier floral tea skirt (y = 0.69..1.02)
  fig.body.box(0, 0.78, 0, 1.11, 0.25, 0.755, peach)
  fig.body.box(0, 0.695, 0, 1.175, 0.125, 0.798, peachShade)
  fig.body.flat(0, 0.715, 0.408, 1.15, 0.032, 0.022, lace)
  for (const fx of [-0.36, -0.10, 0.18, 0.38]) {
    disc(fig.body, fx, 0.81, 0.39, 0.044, lace, 0.03)
    disc(fig.body, fx, 0.81, 0.408, 0.022, gold, 0.02)
  }

  for (const s of sides) {
    const a = fig.arm(s), x = s * 0.665
    a.box(x, 1.46, 0, fit.armW + 0.035, 0.41, fit.armD + 0.025, peach)
    a.box(x, 1.40, 0, fit.armW + 0.045, 0.082, fit.armD + 0.035, lace)
    a.box(x, 1.185, 0, 0.258, 0.24, 0.324, skin.skin)
    hand(a, s, skin.skin)
  }

  buildSkirtBaseLegs(fig, skin.skin)
  return 'skirt'
}

// 5. Orange gingham plaid shirt under medium-blue denim overalls
function outfitF5OrangeOveralls(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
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
  fig.body.flat(0, 1.43, 0.398, 0.38, 0.026, 0.02, brass)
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
function outfitM1LeatherVest(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
  const linen = 0xffedda
  const vest = 0x8e522c
  const vestDark = 0x693a1e
  const leather = 0x5c3420
  const bronze = 0xdba04c
  const jeans = 0x4b5c6e
  const jeansDark = 0x394756

  fig.body.box(0, 0.854, 0, 0.98, 0.24, 0.64, jeans)
  fig.body.box(0, 1.04, 0, 1.0, 0.84, 0.66, vest)
  fig.body.box(0, 1.16, 0.315, 0.36, 0.72, 0.072, linen)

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
function outfitM2CorduroyJacket(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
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
function outfitM3HarborStripe(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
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
function outfitM4OatmealVest(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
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
  fig.body.box(0, 1.54, 0.322, 0.32, 0.34, 0.08, shirt)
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
function outfitM5DenimChore(fig: Figure, skin: SkinPalette, fit: Fit): LegCoverage {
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
    fig.leg(s).flat(s * 0.482, 0.71, 0, 0.032, 0.15, 0.24, oliveDark)
  }
  return 'pants'
}

const OUTFIT_BUILDERS: Record<string, (fig: Figure, skin: SkinPalette, fit: Fit) => LegCoverage> = {
  outfit_f1_olive_apron:       outfitF1OliveApron,
  outfit_f2_harbor_sailor:     outfitF2HarborSailor,
  outfit_f3_vineyard_cardigan: outfitF3VineyardCardigan,
  outfit_f4_apricot_tea:       outfitF4ApricotTea,
  outfit_f5_orange_overalls:   outfitF5OrangeOveralls,
  outfit_m1_leather_vest:      outfitM1LeatherVest,
  outfit_m2_corduroy_jacket:   outfitM2CorduroyJacket,
  outfit_m3_harbor_stripe:     outfitM3HarborStripe,
  outfit_m4_oatmeal_vest:      outfitM4OatmealVest,
  outfit_m5_denim_chore:       outfitM5DenimChore,
}

export function buildManorOwnerOutfit(
  figure: Figure,
  outfitId: string,
  skin: SkinPalette,
  bodyType: ManorOwnerBodyType,
): LegCoverage {
  const build = OUTFIT_BUILDERS[outfitId]
  if (!build) {
    throw new Error(`Unknown manor owner outfit: ${outfitId}`)
  }
  return build(figure, skin, fitFor(bodyType))
}

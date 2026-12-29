import { boot, bootCenter, bootDepth, sides, type Figure } from '../parts'
import type { LegCoverage } from './outfit'
import type { SkinPalette } from './palette'

// Sock sleeve calibrated for manager-standard 0.465 × 0.57 legs.
// Under skirts, rises cleanly to y = 0.48 (0.476 × 0.584, zero Z-fighting against bare skin).
// Under pants, trousers extend cleanly into the boot upper (y = 0.23..0.30).
function sockColumn(
  leg: ReturnType<Figure['leg']>,
  t: number,
  color: number,
  legCoverage: LegCoverage,
  ruffleColor?: number,
  trimColor?: number,
) {
  if (legCoverage !== 'skirt') return
  leg.box(t, 0.23, 0, 0.476, 0.24, 0.584, color)
  if (ruffleColor !== undefined) {
    leg.box(t, 0.435, 0, 0.486, 0.068, 0.598, ruffleColor)
  }
  if (trimColor !== undefined) {
    leg.flat(t, 0.472, 0, 0.496, 0.036, 0.608, trimColor)
  }
}

// 1. Burgundy Mary Janes with sculpted gold buckle & ruffled white socks
function shoesF1MaryJanes(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const burgundy = 0x6f222e
  const sole = 0x331f26
  const sock = 0xfff7ef
  const gold = 0xe8b652

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage, 0xffffff, 0x7b803f)
    l.box(t, 0, bootCenter, 0.482, 0.088, bootDepth, sole)
    l.box(t, 0.077, bootCenter, 0.477, 0.165, bootDepth - 0.016, burgundy)
    // Exposed sock top & cross instep strap + circular gold buckle
    l.box(t, 0.22, 0.11, 0.43, 0.065, 0.30, sock)
    l.flat(t, 0.24, 0.16, 0.488, 0.048, 0.11, burgundy)
    l.flat(t + s * 0.248, 0.238, 0.16, 0.028, 0.054, 0.064, gold)
  }
}

// 2. Tan leather Chelsea ankle boots with dark elastic side gussets
function shoesF2ChelseaBoots(fig: Figure, _skin: SkinPalette, _legCoverage: LegCoverage) {
  const tan = 0xc88e56
  const gusset = 0x453228
  const sole = 0x35251f

  for (const s of sides) {
    const l = fig.leg(s)
    const bx = s * 0.251
    boot(l, s, tan, sole)
    // Ankle shaft (0.484 × 0.596) cleanly clears 0.465 × 0.57 trousers & legs
    l.box(bx, 0.24, 0, 0.484, 0.185, 0.596, tan)
    l.flat(bx + s * 0.246, 0.27, -0.02, 0.028, 0.145, 0.22, gusset)
    l.flat(bx, 0.39, -0.312, 0.075, 0.065, 0.035, gusset)
  }
}

// 3. Ivory ballet flats with criss-cross satin ribbons & cream socks
function shoesF3BalletFlats(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const ivory = 0xf7eee3
  const ribbon = 0xe2cbb4
  const sole = 0x8f6b4e
  const gold = 0xe5b352

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, 0xfff8f0, legCoverage)
    l.box(t, 0, bootCenter, 0.480, 0.068, bootDepth, sole)
    l.box(t, 0.060, bootCenter, 0.476, 0.155, bootDepth - 0.016, ivory)
    l.flat(t, 0.24, 0.298, 0.30, 0.034, 0.028, ribbon, 0.48)
    l.flat(t, 0.24, 0.298, 0.30, 0.034, 0.028, ribbon, -0.48)
    if (legCoverage === 'skirt') {
      l.flat(t, 0.35, 0, 0.484, 0.036, 0.594, ribbon)
      l.flat(t + s * 0.246, 0.345, 0.04, 0.028, 0.048, 0.054, gold)
    }
  }
}

// 4. Caramel suede ankle boots with plush cream shearling cuff & laced front
function shoesF4SuedeAnkle(fig: Figure, _skin: SkinPalette, _legCoverage: LegCoverage) {
  const suede = 0xb57746
  const fleece = 0xf7eee0
  const lace = 0x4b3022
  const sole = 0x493327

  for (const s of sides) {
    const l = fig.leg(s)
    const bx = s * 0.251
    boot(l, s, suede, sole)
    l.box(bx, 0.24, 0, 0.484, 0.145, 0.596, suede)
    l.box(bx, 0.36, 0, 0.492, 0.088, 0.610, fleece)
    l.flat(s * 0.25, 0.22, 0.312, 0.22, 0.03, 0.03, lace, 0.36)
    l.flat(s * 0.25, 0.29, 0.312, 0.22, 0.03, 0.03, lace, -0.36)
  }
}

// 5. Braided jute espadrilles with cream canvas upper & sky-blue ankle wrap
function shoesF5Espadrilles(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const jute = 0xcfa86e
  const juteDark = 0xa8824c
  const canvas = 0xf7eee0
  const sky = 0x6f9cc7

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    l.box(t, 0, bootCenter, 0.482, 0.115, bootDepth, jute)
    l.flat(t, 0.048, bootCenter, 0.492, 0.026, bootDepth + 0.012, juteDark)
    l.box(t, 0.105, bootCenter, 0.477, 0.148, bootDepth - 0.016, canvas)
    l.flat(t, 0.18, 0.22, 0.488, 0.058, 0.13, sky)
    l.flat(t, 0.28, 0.298, 0.30, 0.034, 0.028, sky, 0.46)
    l.flat(t, 0.28, 0.298, 0.30, 0.034, 0.028, sky, -0.46)
    if (legCoverage === 'skirt') {
      l.flat(t, 0.375, 0, 0.482, 0.038, 0.590, sky)
    }
  }
}

// 6. Chestnut brogue Oxfords with dark laces & dress socks
function shoesM1Oxfords(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const chestnut = 0x7e4226
  const chestnutDark = 0x5c2e19
  const sole = 0x321f18
  const sock = 0x54443d

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    // Sock top overlaps the boot collar, slightly wider than the 0.477 upper.
    if (legCoverage === 'skirt') l.box(t, 0.266, 0, 0.488, 0.204, 0.598, sock)
    boot(l, s, chestnut, sole)
    l.flat(t, 0.09, 0.32, 0.482, 0.11, 0.19, chestnutDark)
    l.flat(t, 0.22, 0.312, 0.22, 0.032, 0.03, sole)
    l.flat(t, 0.275, 0.312, 0.20, 0.032, 0.03, sole)
  }
}

// 7. Tall dark-chocolate leather riding boots (overOutfit: true)
// Shaft (0.491 × 0.615 at x = s * 0.252) completely envelops manager 0.465 × 0.57 trousers
// while keeping a clean 0.013 center clearance between left and right shafts, 0.003 between their bands.
// Seated, the shaft stands above the knee's underside in front only, clear of the bent thigh.
function shoesM2RidingBoots(fig: Figure, _skin: SkinPalette, _legCoverage: LegCoverage, seated: boolean) {
  const brown = 0x5f3829
  const brownDark = 0x45261b
  const sole = 0x2d1b15
  const buckle = 0xe5b352

  for (const s of sides) {
    const l = fig.leg(s)
    const bx = s * 0.252
    boot(l, s, brown, sole)
    if (seated) {
      l.box(bx, 0.23, 0, 0.491, 0.11, 0.615, brown)
      l.box(bx, 0.33, 0.1525, 0.491, 0.25, 0.31, brown)
      // Outer side at 0.506, clear of the 0.50 torso it reaches when seated.
      l.box(s * 0.2535, 0.555, 0.1525, 0.505, 0.06, 0.325, brownDark)
    } else {
      l.box(bx, 0.23, 0, 0.491, 0.45, 0.615, brown)
      l.box(bx, 0.635, 0, 0.501, 0.06, 0.626, brownDark)
    }
    l.flat(bx, 0.29, 0, 0.501, 0.056, 0.626, brownDark)
    l.flat(bx + s * 0.254, 0.285, 0.08, 0.03, 0.072, 0.082, buckle)
  }
}

// 8. Sand-wheat rugged work boots with padded collar & criss-cross laces
function shoesM3WorkBoots(fig: Figure, _skin: SkinPalette, _legCoverage: LegCoverage) {
  const wheat = 0xd89f56
  const collar = 0x4c352a
  const sole = 0x523728
  const lace = 0x452d20

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    const bx = s * 0.251
    l.box(t, 0, bootCenter, 0.486, 0.10, bootDepth, sole)
    l.box(t, 0.09, bootCenter, 0.478, 0.21, bootDepth - 0.016, wheat)
    l.box(bx, 0.24, 0, 0.484, 0.14, 0.596, wheat)
    l.box(bx, 0.36, 0, 0.492, 0.082, 0.606, collar)
    l.flat(t, 0.21, 0.312, 0.23, 0.03, 0.032, lace, 0.34)
    l.flat(t, 0.28, 0.312, 0.23, 0.03, 0.032, lace, -0.34)
    l.flat(t, 0.34, 0.312, 0.21, 0.028, 0.032, lace)
  }
}

// 9. Navy canvas low-top sneakers with white rubber toe cap & white socks
function shoesM4CanvasSneakers(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const navy = 0x374c6b
  const white = 0xf8f9fc
  const stripe = 0x2a3b55

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    // Sock top overlaps the sneaker collar, slightly wider than the 0.477 upper.
    if (legCoverage === 'skirt') l.box(t, 0.235, 0, 0.488, 0.235, 0.598, white)
    l.box(t, 0, bootCenter, 0.484, 0.095, bootDepth, white)
    l.flat(t, 0.048, bootCenter, 0.494, 0.022, bootDepth + 0.012, stripe)
    l.box(t, 0.088, bootCenter, 0.477, 0.175, bootDepth - 0.016, navy)
    l.box(t, 0.088, 0.32, 0.488, 0.12, 0.22, white)
    l.flat(t, 0.195, 0.295, 0.24, 0.03, 0.03, white)
    l.flat(t, 0.25, 0.295, 0.22, 0.03, 0.03, white)
  }
}

// 10. Caramel cognac penny loafers with saddle strap & oatmeal socks
function shoesM5Loafers(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const caramel = 0xa65c32
  const saddle = 0x7d4020
  const sole = 0x38231b
  const sock = 0xebe1d0

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    // Sock top overlaps the loafer collar, slightly wider than the 0.477 upper.
    if (legCoverage === 'skirt') l.box(t, 0.266, 0, 0.488, 0.204, 0.598, sock)
    boot(l, s, caramel, sole)
    l.flat(t, 0.21, 0.19, 0.484, 0.055, 0.13, saddle)
    l.flat(t, 0.225, 0.264, 0.16, 0.028, 0.025, caramel)
  }
}

// 11. Rabbit pastel-pink Mary Janes with fluffy cream pom-pom, gold bunny ears & lace ankle socks
function shoesA1RabbitMaryJanes(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const pink = 0xf4a4b3
  const sole = 0x6e4234
  const sock = 0xfff8f0
  const lace = 0xffffff
  const gold = 0xe8b854

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage, lace)
    l.box(t, 0, bootCenter, 0.482, 0.088, bootDepth, sole)
    l.box(t, 0.077, bootCenter, 0.477, 0.165, bootDepth - 0.016, pink)
    l.box(t, 0.22, 0.11, 0.43, 0.065, 0.30, sock)
    l.flat(t, 0.24, 0.16, 0.488, 0.048, 0.11, pink)
    // Cream pom-pom & mini gold bunny-ear buckle on outer strap
    l.box(t + s * 0.248, 0.22, 0.16, 0.065, 0.075, 0.075, lace)
    l.box(t + s * 0.242, 0.285, 0.146, 0.032, 0.075, 0.024, gold, s * 0.16)
    l.box(t + s * 0.242, 0.285, 0.174, 0.032, 0.075, 0.024, gold, -s * 0.14)
  }
}

// 12. Sheep caramel suede plush ankle boots with thick cream lamb-wool cuff & bow
function shoesA2SheepBoots(fig: Figure, _skin: SkinPalette, _legCoverage: LegCoverage) {
  const suede = 0xc2834e
  const wool = 0xfcf4e3
  const ribbon = 0xf3dfbe
  const sole = 0x4c3124

  for (const s of sides) {
    const l = fig.leg(s)
    const bx = s * 0.25
    boot(l, s, suede, sole)
    l.box(bx, 0.24, 0, 0.486, 0.135, 0.598, suede)
    l.box(bx, 0.355, 0, 0.496, 0.105, 0.618, wool)
    l.flat(bx, 0.31, 0.308, 0.18, 0.044, 0.036, ribbon)
    l.flat(bx + s * 0.250, 0.31, 0.08, 0.032, 0.085, 0.12, ribbon)
  }
}

// 13. Cat charcoal-black paw-pad ankle-strap shoes with gold bell & striped cream socks
function shoesA3CatShoes(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const charcoal = 0x383133
  const sole = 0x241e20
  const pawPink = 0xf4a8b6
  const sock = 0xfdf6ec
  const stripe = 0xa89b94
  const gold = 0xf2c249

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage, sock, stripe)
    l.box(t, 0, bootCenter, 0.482, 0.084, bootDepth, sole)
    l.box(t, 0.074, bootCenter, 0.477, 0.165, bootDepth - 0.016, charcoal)
    // Exposed cream sock instep + pink cat paw pad emblem on toe
    l.box(t, 0.215, 0.10, 0.43, 0.062, 0.28, sock)
    l.flat(t, 0.245, 0.265, 0.15, 0.026, 0.13, pawPink)
    // Ankle strap with tiny gold bell
    l.box(t, 0.29, 0, 0.490, 0.055, 0.606, charcoal)
    l.box(t + s * 0.256, 0.285, 0.12, 0.056, 0.062, 0.062, gold)
  }
}

// 14. Dog cream & caramel low-top canvas sneakers with bone patch & trimmed white socks
function shoesA4DogSneakers(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const caramel = 0xb87a46
  const cream = 0xfbf4e8
  const sole = 0xf6eedf
  const stripe = 0x8f5b30
  const bone = 0xfff8eb

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    if (legCoverage === 'skirt') {
      l.box(t, 0.235, 0, 0.488, 0.235, 0.598, cream)
      l.flat(t, 0.43, 0, 0.500, 0.034, 0.610, stripe)
    }
    l.box(t, 0, bootCenter, 0.484, 0.095, bootDepth, sole)
    l.flat(t, 0.048, bootCenter, 0.496, 0.022, bootDepth + 0.012, stripe)
    l.box(t, 0.088, bootCenter, 0.477, 0.175, bootDepth - 0.016, caramel)
    l.box(t, 0.096, 0.32, 0.496, 0.112, 0.22, cream)
    l.flat(t, 0.195, 0.295, 0.24, 0.03, 0.03, cream)
    l.flat(t, 0.25, 0.295, 0.22, 0.03, 0.03, cream)
    // Cute cream bone patch on outer side
    l.flat(t + s * 0.248, 0.16, 0.04, 0.028, 0.068, 0.16, bone)
  }
}

// 15. Hamster rounded honey-brown plush slip-on shoes with cream tummy vamp & yellow socks
function shoesA5HamsterSlippers(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const honey = 0xc88d52
  const cream = 0xfdf2d8
  const sole = 0x6b4528
  const sock = 0xf9e5a8

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage)
    l.box(t, 0, bootCenter, 0.486, 0.092, bootDepth, sole)
    l.box(t, 0.082, bootCenter, 0.490, 0.195, bootDepth + 0.006, honey)
    // Cream plush tummy front patch & tiny rounded hamster ears on shoe vamp
    l.box(t, 0.145, 0.26, 0.36, 0.142, 0.28, cream)
    l.box(t - 0.12, 0.265, 0.18, 0.085, 0.075, 0.068, honey)
    l.box(t + 0.12, 0.265, 0.18, 0.085, 0.075, 0.068, honey)
  }
}

const SHOES_BUILDERS: Record<
  string,
  (fig: Figure, skin: SkinPalette, legCoverage: LegCoverage, seated: boolean) => void
> = {
  shoes_f1_mary_janes:         shoesF1MaryJanes,
  shoes_f2_chelsea_boots:      shoesF2ChelseaBoots,
  shoes_f3_ballet_flats:       shoesF3BalletFlats,
  shoes_f4_suede_ankle:        shoesF4SuedeAnkle,
  shoes_f5_espadrilles:        shoesF5Espadrilles,
  shoes_m1_oxfords:            shoesM1Oxfords,
  shoes_m2_riding_boots:       shoesM2RidingBoots,
  shoes_m3_work_boots:         shoesM3WorkBoots,
  shoes_m4_canvas_sneakers:    shoesM4CanvasSneakers,
  shoes_m5_loafers:            shoesM5Loafers,
  shoes_a1_rabbit_mary_janes:  shoesA1RabbitMaryJanes,
  shoes_a2_sheep_boots:        shoesA2SheepBoots,
  shoes_a3_cat_shoes:          shoesA3CatShoes,
  shoes_a4_dog_sneakers:       shoesA4DogSneakers,
  shoes_a5_hamster_slippers:   shoesA5HamsterSlippers,
}

export function buildManorOwnerShoes(
  figure: Figure,
  shoesId: string,
  skin: SkinPalette,
  legCoverage: LegCoverage,
  seated = false,
) {
  const build = SHOES_BUILDERS[shoesId]
  if (!build) {
    throw new Error(`Unknown manor owner shoes: ${shoesId}`)
  }
  build(figure, skin, legCoverage, seated)
}

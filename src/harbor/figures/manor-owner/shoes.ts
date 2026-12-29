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

// 16. Peach soft honey-peach Mary Janes with peach-leaf buckle & scalloped cream lace socks
function shoesFr1PeachMaryJanes(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const peach = 0xf2998d
  const sole = 0x875642
  const sock = 0xfdf6e8
  const lace = 0xfffdf8
  const leaf = 0x67ae54

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage, lace)
    l.box(t, 0, bootCenter, 0.482, 0.084, bootDepth, sole)
    l.box(t, 0.074, bootCenter, 0.477, 0.165, bootDepth - 0.016, peach)
    l.box(t, 0.215, 0.10, 0.43, 0.062, 0.28, sock)
    l.box(t, 0.236, 0.12, 0.486, 0.048, 0.082, peach)
    l.box(t + s * 0.252, 0.246, 0.12, 0.046, 0.056, 0.068, leaf)
  }
}

// 17. Lemon sunny yellow & cream low-top canvas sneakers with lime foxing stripe & striped socks
function shoesFr2LemonSneakers(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const lemon = 0xf7d547
  const cream = 0xfaf3e0
  const sole = 0xf6eedf
  const lime = 0x6dbe5b

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    if (legCoverage === 'skirt') {
      l.box(t, 0.235, 0, 0.488, 0.235, 0.598, cream)
      l.flat(t, 0.43, 0, 0.498, 0.028, 0.610, lime)
      l.flat(t, 0.375, 0, 0.498, 0.024, 0.610, lime)
    }
    l.box(t, 0, bootCenter, 0.484, 0.095, bootDepth, sole)
    l.flat(t, 0.048, bootCenter, 0.496, 0.022, bootDepth + 0.012, lime)
    l.box(t, 0.088, bootCenter, 0.477, 0.175, bootDepth - 0.016, lemon)
    l.box(t, 0.096, 0.32, 0.496, 0.112, 0.22, cream)
    l.flat(t, 0.195, 0.295, 0.24, 0.03, 0.03, cream)
    l.flat(t, 0.25, 0.295, 0.22, 0.03, 0.03, cream)
    l.flat(t + s * 0.248, 0.16, 0.04, 0.026, 0.088, 0.088, cream)
  }
}

// 18. Watermelon closed-toe red T-strap summer shoes with green sole & green-trimmed cream socks
function shoesFr3WatermelonSandals(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const red = 0xeb5e66
  const green = 0x3f9b5a
  const sock = 0xfdf6e8
  const seed = 0x3a241d

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage, sock, green)
    l.box(t, 0, bootCenter, 0.484, 0.088, bootDepth, green)
    l.box(t, 0.080, bootCenter, 0.477, 0.165, bootDepth - 0.016, red)
    l.box(t, 0.215, 0.10, 0.43, 0.062, 0.28, sock)
    // T-strap across instep + tiny black seed accent on toe
    l.box(t, 0.236, 0.06, 0.486, 0.046, 0.075, red)
    l.box(t, 0.236, 0.205, 0.095, 0.046, 0.21, red)
    l.flat(t, 0.248, 0.30, 0.065, 0.022, 0.055, seed)
  }
}

// 19. Ocean coral-pink T-strap Mary Janes with pearl-shell clasp & seafoam-trimmed cream ruffled socks
function shoesOc1ShellSandals(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const coral = 0xef857d
  const sole = 0xf2e2cc
  const sock = 0xfff8ee
  const seafoam = 0x76c7ba
  const pearl = 0xfffdf8

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage, sock, seafoam)
    l.box(t, 0, bootCenter, 0.484, 0.084, bootDepth, sole)
    l.box(t, 0.076, bootCenter, 0.477, 0.165, bootDepth - 0.016, coral)
    l.box(t, 0.215, 0.10, 0.43, 0.062, 0.28, sock)
    // T-strap across instep + tiny pearl-shell clasp on outer side
    l.box(t, 0.236, 0.06, 0.486, 0.046, 0.075, coral)
    l.box(t, 0.236, 0.205, 0.095, 0.046, 0.21, coral)
    l.box(t + s * 0.252, 0.246, 0.06, 0.046, 0.056, 0.062, pearl)
  }
}

// 20. Ocean navy & cream two-tone nautical deck loafers with gold bar buckle & navy-striped white socks
function shoesOc2CaptainLoafers(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const navy = 0x223859
  const cream = 0xfcf7eb
  const sole = 0x9e6a3d
  const gold = 0xe8b848

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    if (legCoverage === 'skirt') {
      l.box(t, 0.235, 0, 0.488, 0.245, 0.598, cream)
      l.flat(t, 0.43, 0, 0.498, 0.030, 0.610, navy)
    }
    l.box(t, 0, bootCenter, 0.484, 0.092, bootDepth, sole)
    l.box(t, 0.084, bootCenter, 0.477, 0.172, bootDepth - 0.006, navy)
    // Cream-white stitched moc-toe apron + metallic-gold bar buckle across vamp
    l.box(t, 0.18, 0.22, 0.34, 0.084, 0.32, cream)
    l.box(t, 0.248, 0.12, 0.28, 0.036, 0.058, gold)
  }
}

// 21. Ocean pearlescent ice-blue round-toe Mary Janes with lavender ribbon bow & pale blue lace socks
function shoesOc3JellyfishShoes(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const ice = 0xa8ccf5
  const sole = 0xf2f7ff
  const sock = 0xe6f2ff
  const lace = 0xffffff
  const lavender = 0xc3b0f0
  const pearl = 0xfffdf8

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage, lace)
    l.box(t, 0, bootCenter, 0.482, 0.084, bootDepth, sole)
    l.box(t, 0.076, bootCenter, 0.477, 0.165, bootDepth - 0.016, ice)
    l.box(t, 0.215, 0.10, 0.43, 0.062, 0.28, sock)
    l.box(t, 0.236, 0.12, 0.486, 0.046, 0.078, ice)
    // Dainty pastel lavender bow & pearl bead on instep strap
    l.box(t - 0.07, 0.258, 0.15, 0.095, 0.052, 0.056, lavender, 0.22)
    l.box(t + 0.07, 0.258, 0.15, 0.095, 0.052, 0.056, lavender, -0.22)
    l.box(t, 0.264, 0.165, 0.044, 0.044, 0.046, pearl)
  }
}

// 22. Spring fresh sprout-green Mary Jane flats with golden blossom buckle & ruffled white ankle socks
function shoesSn1SpringFlats(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const green = 0x6cb872
  const sole = 0xf2e7d2
  const sock = 0xfffaf2
  const lace = 0xffffff
  const gold = 0xe8b948

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage, lace)
    l.box(t, 0, bootCenter, 0.482, 0.084, bootDepth, sole)
    l.box(t, 0.076, bootCenter, 0.477, 0.165, bootDepth - 0.016, green)
    l.box(t, 0.215, 0.10, 0.43, 0.062, 0.28, sock)
    l.box(t, 0.236, 0.12, 0.486, 0.046, 0.078, green)
    l.box(t + s * 0.252, 0.246, 0.12, 0.044, 0.052, 0.058, gold)
  }
}

// 23. Spring sage-green canvas & tan leather casual deck loafers with cream stitched moc-toes & cream socks
function shoesSn2SpringLoafers(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const sage = 0x7ea07b
  const tan = 0xa6784e
  const sole = 0xd9c7a8
  const cream = 0xf9f2e2

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    if (legCoverage === 'skirt') {
      l.box(t, 0.235, 0, 0.488, 0.240, 0.598, cream)
    }
    l.box(t, 0, bootCenter, 0.484, 0.090, bootDepth, sole)
    l.box(t, 0.082, bootCenter, 0.477, 0.172, bootDepth - 0.006, sage)
    l.box(t, 0.18, 0.22, 0.34, 0.084, 0.32, tan)
    l.box(t, 0.246, 0.12, 0.26, 0.036, 0.056, cream)
  }
}

// 24. Summer golden-yellow closed-toe Mary Jane espadrilles with jute sole, daisy charm & ruffled white socks
function shoesSn3SummerSandals(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const yellow = 0xf4be37
  const jute = 0xc99f62
  const juteDark = 0xa47b42
  const sock = 0xfffaf2
  const lace = 0xffffff

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    sockColumn(l, t, sock, legCoverage, lace)
    l.box(t, 0, bootCenter, 0.500, 0.105, bootDepth + 0.012, jute)
    l.flat(t, 0.046, bootCenter, 0.512, 0.024, bootDepth + 0.024, juteDark)
    l.box(t, 0.096, bootCenter, 0.488, 0.158, bootDepth, yellow)
    l.box(t, 0.224, 0.10, 0.43, 0.060, 0.28, sock)
    l.box(t, 0.244, 0.12, 0.500, 0.046, 0.078, yellow)
    l.box(t + s * 0.258, 0.254, 0.12, 0.046, 0.056, 0.062, lace)
  }
}

// 25. Summer sky-blue closed-toe slip-on canvas espadrilles with tan heel trim, jute soles & crisp white socks
function shoesSn4SummerSandals(fig: Figure, _skin: SkinPalette, legCoverage: LegCoverage) {
  const sky = 0x5ba4d9
  const tan = 0xb07c4e
  const jute = 0xcba56b
  const juteDark = 0xa68049
  const sock = 0xfffdf8

  for (const s of sides) {
    const l = fig.leg(s)
    const t = s * 0.25
    if (legCoverage === 'skirt') {
      l.box(t, 0.235, 0, 0.488, 0.240, 0.584, sock)
    }
    l.box(t, 0, bootCenter, 0.496, 0.102, bootDepth + 0.012, jute)
    l.flat(t, 0.044, bootCenter, 0.508, 0.024, bootDepth + 0.024, juteDark)
    l.box(t, 0.094, bootCenter, 0.477, 0.165, bootDepth, sky)
    l.box(t, 0.105, -0.235, 0.498, 0.125, 0.156, tan)
  }
}

// 26. Autumn warm chestnut-brown lace-up vintage ankle boots with cozy cream knitted sock cuffs
function shoesSn5AutumnBoots(fig: Figure, _skin: SkinPalette, _legCoverage: LegCoverage) {
  const chestnut = 0x8e4c2a
  const sole = 0x3b2216
  const lace = 0x522a16
  const sock = 0xf4e8d2

  for (const s of sides) {
    const l = fig.leg(s)
    const bx = s * 0.251
    boot(l, s, chestnut, sole)
    l.box(bx, 0.24, 0, 0.484, 0.165, 0.596, chestnut)
    l.box(bx, 0.39, 0, 0.494, 0.072, 0.610, sock)
    l.flat(s * 0.25, 0.22, 0.312, 0.22, 0.03, 0.03, lace, 0.34)
    l.flat(s * 0.25, 0.295, 0.312, 0.22, 0.03, 0.03, lace, -0.34)
  }
}

// 27. Autumn rich mahogany-brown brogue wingtip leather ankle boots with dark amber laces
function shoesSn6AutumnBoots(fig: Figure, _skin: SkinPalette, _legCoverage: LegCoverage) {
  const mahogany = 0x73361e
  const toeCap = 0x582714
  const sole = 0x301810
  const lace = 0x9c652e

  for (const s of sides) {
    const l = fig.leg(s)
    const bx = s * 0.251
    boot(l, s, mahogany, sole)
    l.box(bx, 0.24, 0, 0.484, 0.185, 0.596, mahogany)
    l.flat(s * 0.25, 0.09, 0.328, 0.490, 0.11, 0.19, toeCap)
    l.flat(s * 0.25, 0.23, 0.312, 0.22, 0.03, 0.03, lace)
    l.flat(s * 0.25, 0.295, 0.312, 0.20, 0.03, 0.03, lace)
    l.flat(s * 0.25, 0.355, 0.312, 0.20, 0.03, 0.03, lace)
  }
}

// 28. Winter frost ice-blue suede snow ankle boots with fluffy snow-white shearling fur cuffs
function shoesSn7WinterBoots(fig: Figure, _skin: SkinPalette, _legCoverage: LegCoverage) {
  const ice = 0x7eaad8
  const fur = 0xf6f9ff
  const sole = 0xe8eff8
  const silver = 0xd0deef

  for (const s of sides) {
    const l = fig.leg(s)
    const bx = s * 0.251
    boot(l, s, ice, sole)
    l.box(bx, 0.24, 0, 0.484, 0.145, 0.596, ice)
    l.box(bx, 0.365, 0, 0.496, 0.095, 0.614, fur)
    l.box(bx + s * 0.254, 0.30, 0.08, 0.036, 0.056, 0.056, silver)
  }
}

// 29. Winter dark charcoal-navy & deep pine rugged winter snow ankle boots with plush cream fur collars
function shoesSn8WinterBoots(fig: Figure, _skin: SkinPalette, _legCoverage: LegCoverage) {
  const charcoal = 0x28353f
  const pine = 0x294c5c
  const fur = 0xefe5d4
  const sole = 0x1a2128
  const silver = 0xbcc7d4

  for (const s of sides) {
    const l = fig.leg(s)
    const bx = s * 0.25
    boot(l, s, charcoal, sole)
    l.box(bx, 0.24, 0, 0.488, 0.145, 0.596, pine)
    l.box(bx, 0.365, 0, 0.500, 0.088, 0.614, fur)
    l.flat(s * 0.25, 0.23, 0.312, 0.22, 0.03, 0.03, silver, 0.34)
    l.flat(s * 0.25, 0.295, 0.312, 0.22, 0.03, 0.03, silver, -0.34)
  }
}

const SHOES_BUILDERS: Record<
  string,
  (fig: Figure, skin: SkinPalette, legCoverage: LegCoverage, seated: boolean) => void
> = {
  shoes_f1_mary_janes:          shoesF1MaryJanes,
  shoes_f2_chelsea_boots:       shoesF2ChelseaBoots,
  shoes_f3_ballet_flats:        shoesF3BalletFlats,
  shoes_f4_suede_ankle:         shoesF4SuedeAnkle,
  shoes_f5_espadrilles:         shoesF5Espadrilles,
  shoes_m1_oxfords:             shoesM1Oxfords,
  shoes_m2_riding_boots:        shoesM2RidingBoots,
  shoes_m3_work_boots:          shoesM3WorkBoots,
  shoes_m4_canvas_sneakers:     shoesM4CanvasSneakers,
  shoes_m5_loafers:             shoesM5Loafers,
  shoes_a1_rabbit_mary_janes:   shoesA1RabbitMaryJanes,
  shoes_a2_sheep_boots:         shoesA2SheepBoots,
  shoes_a3_cat_shoes:           shoesA3CatShoes,
  shoes_a4_dog_sneakers:        shoesA4DogSneakers,
  shoes_a5_hamster_slippers:    shoesA5HamsterSlippers,
  shoes_fr1_peach_mary_janes:   shoesFr1PeachMaryJanes,
  shoes_fr2_lemon_sneakers:     shoesFr2LemonSneakers,
  shoes_fr3_watermelon_sandals: shoesFr3WatermelonSandals,
  shoes_oc1_shell_sandals:      shoesOc1ShellSandals,
  shoes_oc2_captain_loafers:    shoesOc2CaptainLoafers,
  shoes_oc3_jellyfish_shoes:    shoesOc3JellyfishShoes,
  shoes_sn1_spring_flats:       shoesSn1SpringFlats,
  shoes_sn2_spring_loafers:     shoesSn2SpringLoafers,
  shoes_sn3_summer_sandals:     shoesSn3SummerSandals,
  shoes_sn4_summer_sandals:     shoesSn4SummerSandals,
  shoes_sn5_autumn_boots:       shoesSn5AutumnBoots,
  shoes_sn6_autumn_boots:       shoesSn6AutumnBoots,
  shoes_sn7_winter_boots:       shoesSn7WinterBoots,
  shoes_sn8_winter_boots:       shoesSn8WinterBoots,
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

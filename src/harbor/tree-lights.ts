export type TreeSocket = (x: number, y: number, z: number, radius: number, power: number,
  dx: number, dy: number, dz: number) => void

const { sin, cos, PI } = Math

// Kit coordinates, including the .4 board. Placement rotates both the source
// and its axis. Keep even the low conifers' light volumes above the soil.
export function treeLights(kind: string, light: TreeSocket): void {
  function under(x: number, y: number, z: number, drop = 1.4, trunkX = 0, trunkZ = 0) {
    light(x, y, z, Math.min(2.67, y - .4), .74, trunkX - x, -drop, trunkZ - z)
  }
  // A high, solid crown conceals the forks. Aim down the length of the
  // trunk so light also reaches the visible wood below the lowest plate.
  function broad(x: number, y: number, z: number) {
    light(x, y, z, y - .41, kind === 'oak' ? 1.85 : 1.16, -x, 1.21 - y, -z)
  }

  switch (kind) {
    case 'cherry':
      // Inside the three low blossom plates, clear of the forks.
      broad(-.91, 3.38, .95)
      broad(1.02, 3.88, .98)
      broad(-.27, 4.2, -1.02)
      break
    case 'oak':
      // Three points inside the overlapping rim of the lower oak plates.
      for (const i of [0, 2, 3]) {
        const plate = i * 2 * PI / 5
        const y = 3.24 + .23 * cos(3 * plate + .31)
        const a = i === 0 ? .14 : i === 2 ? 2.23 : 4.12
        broad(1.35 * sin(a), y - .13, 1.35 * cos(a))
      }
      break
    case 'maple':
      for (const i of [0, 2, 3]) {
        const a = i * 2 * PI / 5
        const y = 3.68 + .23 * sin(2 * a) - .48
        under(1.4 * sin(a) + .4 * cos(a), y, 1.4 * cos(a) - .4 * sin(a))
      }
      break
    case 'willow':
      // Tuck under the outer corner of alternate arms, beside the hanging
      // plate (half-width .535) and within reach of the next strand.
      for (const i of [0, 2, 4, 6]) {
        const a = i * PI / 4
        under(2.25 * sin(a) + .59 * cos(a), 4.94, 2.25 * cos(a) - .59 * sin(a), 3.8)
      }
      break
    case 'pine':
      // The middle plates are turned half a step from the lower ones.
      // Their sloping undersides at r=1.44 sit above the lower cone's rim.
      for (const i of [0, 2, 4]) {
        const a = (i + .5) * PI / 3
        under(1.44 * sin(a), 2.66, 1.44 * cos(a), 1.15)
      }
      break
    case 'cypress':
      // Under tier 2 (r=.77), outside the tapered top of tier 1 (r=.46).
      // Follow the grove's staggered side shoots instead of facing one way.
      for (const [x, z, height] of [[-2, 0, 5.9], [0, -1, 7.68], [2, 1, 5.12]]) {
        const a = 2 * 2.4 + x, y = 1.38 + (height - 1.38) / 2
        under(x + .61 * sin(a), y - .08, z + .61 * cos(a), 1, x, z)
      }
      break
    case 'palm': {
      // Seed-zero palm in town-decorations. Follow the bent trunk to the
      // first hinge of three lower fronds, aiming back at the sixth joint.
      let bend = 0, trunk = 0
      for (let i = 0; i < 8; i++) {
        bend += .19 * sin(i * .72 - .67) + .035
        if (i === 5) trunk = bend
      }
      for (const i of [0, 2, 5]) {
        const a = i * 2 * PI / 7, r = .47 * 2.38
        under(bend * sin(1.55) + r * sin(a), .4 + 8 * .744 - .14 - .12,
          bend * cos(1.55) + r * cos(a), 1.23, trunk * sin(1.55), trunk * cos(1.55))
      }
      break
    }
    case 'bonsai':
      // First blade of the lowest two six-finger sprays (Plant.spray).
      // The whole specimen sits on a raised slab and scales about its foot.
      for (const i of [0, 1]) {
        const a = 1.62 + i * PI + .24 * sin(2 * i), u = a - 2.5 * .85
        const r = 1.68 - i * .17, reach = .98 * .84 * .85
        const y = (i ? 3.08 : 2.52) + .51 - .03 * reach - .13 * .98
        under(.92 * (r * sin(a) + reach * sin(u)), 1 + .92 * y,
          .92 * (r * cos(a) + reach * cos(u)), 1.1)
      }
      break
    case 'baobab':
      // Every third low fork, under the first blade of its five-finger fan.
      for (const i of [1, 4, 7]) {
        const a = i * 2 * PI / 9, u = a - 2 * .97, reach = .96 * .84 * .85
        under(1.49 * sin(a) + reach * sin(u), .4 + 4.7 - .045 * reach - .13 * .96,
          1.49 * cos(a) + reach * cos(u))
      }
      break
  }
}

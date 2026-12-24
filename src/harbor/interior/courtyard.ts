import type { HouseLayoutDef } from '../../game/house-catalog.ts'

/** 庭院模型与室外导航共用世界坐标。成对摆件取东侧 X、南侧 Z，对侧取反。 */
export function courtyardLayout({ kind, width: W, depth: D }: HouseLayoutDef) {
  const entry = { gateX: 3.5, entryX: 3.5, entryZ: D + 2.5 }
  switch (kind) {
    case 'studioCabin':
      return {
        kind, ...entry, fx: W + 5.5, fz: D + 5.5,
        frontX: 6.5, frontZ: D + 3, frontBushX: 9.5, frontBushZ: D + 3.5,
        sideX: W + 3, sideZ: 3.5,
        backX: 4.5, backZ: -(D + 3),
      } as const
    case 'villa':
      return {
        kind, ...entry, fx: W + 5.5, fz: D + 6.5,
        frontX: 6.5, frontZ: D + 3, frontBushX: 10.5, frontBushZ: D + 3.5,
        sideX: W + 3, sideZ: 4.5,
        backX: 5.5, backZ: -(D + 3),
      } as const
    case 'villaLuxury':
      return {
        kind, ...entry, fx: W + 6.5, fz: D + 7.5,
        frontX: 10, frontZ: D + 4,
        sideX: W + 3.5, sideZ: 6.5, sideBushX: W + 3,
        backX: 10.5, backZ: -(D + 3.5), backBushX: 5,
      } as const
    case 'villaPalace':
      return {
        kind, ...entry, fx: W + 6.5, fz: D + 7.5,
        frontX: 6.5, frontZ: D + 3.5, outerX: 16, fountainX: 10.5,
        sideX: W + 3.5, sideZ: 9, sideBushX: W + 4, sideBushZ: 4.5,
        backX: 9.5, backOuterX: 17.5, backZ: -(D + 3.5), backBushX: 5, backOuterBushX: 13.5,
      } as const
  }
}

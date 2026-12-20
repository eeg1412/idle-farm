import { boardWidth } from './plot-grid.ts'

// Board space, +Z towards the street. The hinges sit on the outer edge
// of the front wall and the doors swing in over the inn floor.
export const tavernDoorWidth = boardWidth - 4
export const tavernDoorHeight = 3.6
export const tavernDoorZ = boardWidth / 2
// Wait on the verge outside and beyond the inward swing inside.
export const tavernOutsideZ = tavernDoorZ + 1
export const tavernInsideZ = tavernDoorZ - 3

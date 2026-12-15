import type { CropBuilder } from './parts'
import { grain } from './grain'
import { orchard } from './orchard'
import { garden } from './garden'
import { exotic } from './exotic'
import { flowers } from './flowers'
import { herbs } from './herbs'

// Each builder receives the original catalogue number. There is no generic
// fallback: a new crop needs its own morphology and harvest representation.
const models = new Map<number, CropBuilder>()
function register(build: CropBuilder, ...ids: number[]) {
  for (const id of ids) {
    if (models.has(id)) throw new Error('Duplicate crop model C' + id)
    models.set(id,build)
  }
}
register(grain, 1,2,4,13,14,15,16,17,41,66)
register(orchard, 5,8,9,11,12,23,24,25,26,27,28,29,30,31,32,44,46,49,67,68,83,87)
register(garden, 3,6,7,18,19,20,21,22,33,34,35,36,37,38,39,40)
register(exotic, 10,42,43,45,47,48,50,55,56,59,69,70,71,72,73,82)
register(flowers, 51,52,53,54,57,58,60,61,62,63,64,65)
register(herbs, 74,75,76,77,78,79,80,81,84,85,86)

export function cropBuilder(id: number) {
  const build = models.get(id)
  if (!build) throw new Error('Missing crop model C' + id)
  return build
}

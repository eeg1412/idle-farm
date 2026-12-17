import data from '../content/game-data.json' with { type: 'json' }
import { Line } from './line-parts'
import { lineLamp } from './line-light'
import { lineProgress } from './line-progress'
import { field, fieldLayout } from './line-field'
import { ranch } from './line-ranch'
import { pond, seaPond } from './line-water'
import { mine } from './line-mine'
import { machine } from './line-machines'

const items: Record<string, {kind: string, inputs: Record<string, string>}> = data.items

function lineBody(kind: string, id: string | null) {
  const line = new Line(id)
  line.root.name = 'line-' + (id ?? kind)
  const n = id ? Number(id.slice(1)) : 0
  let crop: ReturnType<typeof field>
  switch (kind[0]) {
    case 'C': crop = field(line,n); break
    case 'L': ranch(line,n); break
    case 'F': pond(line,n); break
    case 'M': mine(line,n); break
    case 'I':
    case 'P': machine(line,id ? items[id].kind : kind,id ? Object.keys(items[id].inputs) : []); break
  }
  return { line, crop, n }
}

// Layout memories have no recipe, progress rail or work lamp.
export function idleLineBody(kind: string) {
  return lineBody(kind, null).line.finish()
}

/** One local, ground-centred model. Call dispose when replacing or removing a line. */
export function lineModel(kind: string, recipe: string | null, preview = false) {
  const id = recipe && Object.hasOwn(items,recipe) && items[recipe].kind[0]===kind[0] ? recipe : null
  const { line, crop, n } = lineBody(kind, id)
  const progress = lineProgress(line, kind[0])
  // Products that change only paint share the same solid geometry.
  // Empty beds have exposed studs. The apiary and silkworm tray, and
  // the reeds on freshwater ponds, have distinct silhouettes.
  const layout = kind[0]==='C' ? fieldLayout(id)
    : kind[0]==='L' ? (n===13 ? 3 : n===29 ? 4 : 2)
    : kind[0]==='F' ? (seaPond(id) ? 5 : 6)
    : kind[0]==='M' ? 7 : kind[0]==='I' ? 8 : 9
  lineLamp(line,kind[0],layout,preview)
  const model = line.finish()
  // A recycled model can belong to a different plot with the same recipe.
  function reset(saved?: ReturnType<typeof model.phase>) {
    progress.reset()
    model.reset(saved)
  }
  return { ...model, crop, flash: progress.flash, reset }
}

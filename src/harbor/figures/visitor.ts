import type { ManagerGender } from '../../game/manager-roster.ts'
import type { HouseFigureSource } from '../interior/owner-actor'
import type { VisitRole } from '../interior/visit'
import { figure } from './index'
import { seatFigure } from './seated'

// A manager calling at the house: the figure from the map, with legs that also bend to sit.
export function visitorFigure(role: VisitRole, gender: ManagerGender): HouseFigureSource {
  return {
    key: `${role}-${gender}`,
    build() {
      const { parts } = figure(role, gender === 'female')
      return { standing: parts, seated: seatFigure(parts) }
    },
  }
}

import { boardOffset,boardWidth,plotWidth,vergeWidth } from './plot-grid.ts'
import { curb,curbTop } from './production-roads.ts'

export type ParkingLot={x:number,z:number,turn:number}
// Cars are 2.5 wide. This leaves .25 between them and at least 2.625
// from either car's centreline to the path between boards (walker radius 1.35).
export function bayOffset(bay:0|1):number { return bay ? 1.375 : -1.375 }
export function bayLampOffset(bay:0|1):number { return bay ? 2 : -2 }
// The 4.5-long body spans z=-2.625..1.875, clear of the rear path by 1.375.
export const parkedZ=-.375
// Each outer door opens onto the grass between boards.
export function boardingOffset(bay:0|1):number { return bay ? plotWidth/2 : -plotWidth/2 }
export const boardingZ=parkedZ

export type Apron={x:number,z:number,dx:number,dz:number}
export function apron(lot:ParkingLot):Apron {
  const x=lot.x+boardOffset,z=lot.z+boardOffset
  const dx=[0,1,0,-1][lot.turn],dz=[1,0,-1,0][lot.turn]
  return {x,z,dx,dz}
}

// From the central pin, the full curb sits on the first paved row.
export const curbStart=boardWidth/2+vergeWidth,curbEnd=curbStart+curb
export function parkingHeight(v:number){
  return v<=boardWidth/2 ? .22 : v<curbStart ? 0 : v<curbEnd ? curbTop : .025
}

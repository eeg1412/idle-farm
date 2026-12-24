import { validPlacement } from './production-lines.ts';

export function isRoadside(kind: string): kind is 'parking' | 'tavern' {
  return kind === 'parking' || kind === 'tavern';
}

export function showsTourismRange(kind: string): boolean {
  return isRoadside(kind) || kind === 'tent';
}

export const tourismRadius = 48;
type MapPoint = { x: number, z: number };

export function withinTourismRange(a: MapPoint, b: MapPoint): boolean {
  return (a.x - b.x) ** 2 + (a.z - b.z) ** 2 <= tourismRadius ** 2;
}

// Plot centres within a block are eight units apart. Across a road the gap
// is larger, including on both sides of the single-row waterfront strips.
export function parkingTurns(x: number, z: number): readonly number[] {
  if (!validPlacement(x, z, 0)) return [];
  const turns: number[] = [];
  if (!validPlacement(x, z + 8, 0)) turns.push(0);
  if (!validPlacement(x + 8, z, 0)) turns.push(1);
  if (!validPlacement(x, z - 8, 0)) turns.push(2);
  if (!validPlacement(x - 8, z, 0)) turns.push(3);
  return turns;
}

export function decorationFootprint(_kind: string, x: number, z: number, _turn: number): { x: number, z: number }[] {
  return [{ x, z }];
}

import { validPlacement } from './production-lines.ts';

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

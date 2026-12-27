// Plain data without three.js: the asset manifest build reads it too.
type TvProgram = {
  readonly id: string
  // Main colour of each still, cast on the floor in front of the set.
  readonly glow: readonly [number, number]
}

export const TV_PROGRAMS: readonly TvProgram[] = [
  { id: 'ocean', glow: [0x35bfe0, 0x2f86d8] },
  { id: 'kitchen', glow: [0xff9440, 0xffb454] },
  { id: 'cartoon', glow: [0x8fdc8a, 0xffa868] },
  { id: 'space', glow: [0x7a58e0, 0x3ad8c4] },
  { id: 'football', glow: [0x5fd060, 0x8fcf6a] },
  { id: 'concert', glow: [0xe060d8, 0xffb838] },
]

// Still 0 or 1 of a program, 1024×384.
export function tvStillPath(program: number, still: number): string {
  return `art/tv/${TV_PROGRAMS[program].id}-${still + 1}.webp`
}

export function tvAssetPaths(): string[] {
  return TV_PROGRAMS.flatMap((_, program) => [tvStillPath(program, 0), tvStillPath(program, 1)])
}

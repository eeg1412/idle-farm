export type MahjongMode = '4p' | '3p';
export type MahjongLength = 'east' | 'south';

/**
 * 0..8   = 1m..9m (Manzu)
 * 9..17  = 1p..9p (Pinzu)
 * 18..26 = 1s..9s (Souzu)
 * 27=E, 28=S, 29=W, 30=N, 31=Haku(White), 32=Hatsu(Green), 33=Chun(Red)
 */
export type TileType = number;

export type TileSuit = 'm' | 'p' | 's' | 'z';

export type TileInstance = {
  readonly id: number;
  readonly type: TileType;
  readonly red?: boolean;
};

export const TILE_TYPE_COUNT = 34;

export const TERMINAL_TYPES: readonly TileType[] = Object.freeze([0, 8, 9, 17, 18, 26]);
export const HONOR_TYPES: readonly TileType[] = Object.freeze([27, 28, 29, 30, 31, 32, 33]);
export const TERMINAL_AND_HONOR_TYPES: readonly TileType[] = Object.freeze([
  0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33,
]);
export const WIND_TYPES: readonly TileType[] = Object.freeze([27, 28, 29, 30]);
export const DRAGON_TYPES: readonly TileType[] = Object.freeze([31, 32, 33]);
export const GREEN_TILE_TYPES: readonly TileType[] = Object.freeze([19, 20, 21, 23, 25, 32]);

export function tileSuit(type: TileType): TileSuit {
  if (type < 9) return 'm';
  if (type < 18) return 'p';
  if (type < 27) return 's';
  return 'z';
}

export function tileRank(type: TileType): number {
  if (type < 27) return (type % 9) + 1;
  return (type - 27) + 1;
}

export function isTerminal(type: TileType): boolean {
  return type === 0 || type === 8 || type === 9 || type === 17 || type === 18 || type === 26;
}

export function isHonor(type: TileType): boolean {
  return type >= 27 && type <= 33;
}

export function isWind(type: TileType): boolean {
  return type >= 27 && type <= 30;
}

export function isDragon(type: TileType): boolean {
  return type >= 31 && type <= 33;
}

export function isTerminalOrHonor(type: TileType): boolean {
  return isTerminal(type) || isHonor(type);
}

export function isSimple(type: TileType): boolean {
  return type >= 0 && type < 27 && !isTerminal(type);
}

export function isGreenTile(type: TileType): boolean {
  return type === 19 || type === 20 || type === 21 || type === 23 || type === 25 || type === 32;
}

export function isTileActiveInMode(type: TileType, mode: MahjongMode): boolean {
  if (type < 0 || type >= TILE_TYPE_COUNT) return false;
  if (mode === '3p' && type >= 1 && type <= 7) return false;
  return true;
}

export function doraFromIndicator(indicatorType: TileType, mode: MahjongMode): TileType {
  if (indicatorType < 9) {
    if (mode === '3p') {
      if (indicatorType === 0) return 8;
      if (indicatorType === 8) return 0;
    }
    return indicatorType === 8 ? 0 : indicatorType + 1;
  }
  if (indicatorType < 18) {
    return indicatorType === 17 ? 9 : indicatorType + 1;
  }
  if (indicatorType < 27) {
    return indicatorType === 26 ? 18 : indicatorType + 1;
  }
  if (indicatorType <= 30) {
    return indicatorType === 30 ? 27 : indicatorType + 1;
  }
  return indicatorType === 33 ? 31 : indicatorType + 1;
}

export function tileCode(type: TileType, red?: boolean): string {
  const suit = tileSuit(type);
  const rank = tileRank(type);
  if (red && rank === 5 && suit !== 'z') {
    return `0${suit}`;
  }
  return `${rank}${suit}`;
}

export function compareTiles(a: TileInstance, b: TileInstance): number {
  if (a.type !== b.type) return a.type - b.type;
  const aRed = a.red ? 1 : 0;
  const bRed = b.red ? 1 : 0;
  if (aRed !== bRed) return aRed - bRed;
  return a.id - b.id;
}

export function sortTiles(tiles: readonly TileInstance[]): TileInstance[] {
  return tiles.slice().sort(compareTiles);
}

export type SeededRng = {
  next(): number;
  getState(): number;
  /** An independent generator that continues from the current state. */
  fork(): SeededRng;
};

export function createStatefulRng(seedOrState: number): SeededRng {
  return rngFrom((seedOrState >>> 0) || 1);
}

function rngFrom(state: number): SeededRng {
  let s = state;
  return {
    next(): number {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    getState(): number {
      return s;
    },
    fork(): SeededRng {
      return rngFrom(s);
    },
  };
}

export function createSeededRng(seed: number): () => number {
  const rng = createStatefulRng(seed);
  return () => rng.next();
}

export function buildDeck(mode: MahjongMode, rng: () => number): TileInstance[] {
  const deck: TileInstance[] = [];
  let nextId = 0;
  for (let type = 0; type < TILE_TYPE_COUNT; type++) {
    if (!isTileActiveInMode(type, mode)) continue;
    const hasRedCopy = (mode === '4p' && type === 4) || type === 13 || type === 22;
    for (let copy = 0; copy < 4; copy++) {
      const tile: TileInstance = hasRedCopy && copy === 0
        ? { id: nextId++, type, red: true }
        : { id: nextId++, type };
      deck.push(tile);
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = deck[i];
    deck[i] = deck[j];
    deck[j] = tmp;
  }
  return deck;
}

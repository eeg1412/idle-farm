import type {
  SugorokuCourseLength,
  SugorokuItemId,
  SugorokuSurpriseEventId,
  SugorokuTileKind,
  SugorokuTileSpec,
} from './types.ts';

export const SUGOROKU_MAX_HAND = 2;

export const SUGOROKU_BOARD_HALF_X = 6.8;

export const SUGOROKU_BOARD_HALF_Z = 5.4;

export const SUGOROKU_ALL_ITEMS: readonly SugorokuItemId[] = Object.freeze([
  'doubleDice',
  'remoteDice',
  'swapPlace',
  'bananaTrap',
  'rocketDash',
  'luckyShield',
]);

export const SUGOROKU_ALL_EVENTS: readonly SugorokuSurpriseEventId[] = Object.freeze([
  'tailwindAll',
  'bigWindRotate',
  'randomSwap',
  'catchupDash',
  'luckyDouble',
  'leaderSlip',
  'rainbowBridge',
  'gachaParty',
]);

type TileTemplate = {
  readonly kind: SugorokuTileKind;
  readonly amount?: number;
};

const SHORT_TILE_TEMPLATES: readonly TileTemplate[] = [
  { kind: 'start' },                 // 0
  { kind: 'normal' },                // 1
  { kind: 'boost', amount: 2 },      // 2 -> 4 (item)
  { kind: 'normal' },                // 3
  { kind: 'item' },                  // 4
  { kind: 'event' },                 // 5
  { kind: 'bonus' },                 // 6
  { kind: 'normal' },                // 7
  { kind: 'item' },                  // 8
  { kind: 'slip', amount: -2 },      // 9 -> 7 (normal)
  { kind: 'event' },                 // 10
  { kind: 'rest' },                  // 11
  { kind: 'boost', amount: 3 },      // 12 -> 15 (event)
  { kind: 'normal' },                // 13
  { kind: 'item' },                  // 14
  { kind: 'event' },                 // 15
  { kind: 'slip', amount: -3 },      // 16 -> 13 (normal)
  { kind: 'bonus' },                 // 17
  { kind: 'normal' },                // 18
  { kind: 'event' },                 // 19
  { kind: 'boost', amount: 3 },      // 20 -> 23 (normal)
  { kind: 'rest' },                  // 21
  { kind: 'item' },                  // 22
  { kind: 'normal' },                // 23
  { kind: 'event' },                 // 24
  { kind: 'slip', amount: -2 },      // 25 -> 23 (normal)
  { kind: 'normal' },                // 26
  { kind: 'goal' },                  // 27
];

const STANDARD_TILE_TEMPLATES: readonly TileTemplate[] = [
  { kind: 'start' },                 // 0
  { kind: 'normal' },                // 1
  { kind: 'item' },                  // 2
  { kind: 'boost', amount: 2 },      // 3 -> 5 (event)
  { kind: 'normal' },                // 4
  { kind: 'event' },                 // 5
  { kind: 'bonus' },                 // 6
  { kind: 'normal' },                // 7
  { kind: 'item' },                  // 8
  { kind: 'slip', amount: -2 },      // 9 -> 7 (normal)
  { kind: 'event' },                 // 10
  { kind: 'normal' },                // 11
  { kind: 'boost', amount: 3 },      // 12 -> 15 (item)
  { kind: 'rest' },                  // 13
  { kind: 'normal' },                // 14
  { kind: 'item' },                  // 15
  { kind: 'event' },                 // 16
  { kind: 'slip', amount: -3 },      // 17 -> 14 (normal)
  { kind: 'event' },                 // 18
  { kind: 'bonus' },                 // 19
  { kind: 'boost', amount: 4 },      // 20 -> 24 (event)
  { kind: 'normal' },                // 21
  { kind: 'item' },                  // 22
  { kind: 'rest' },                  // 23
  { kind: 'event' },                 // 24
  { kind: 'normal' },                // 25
  { kind: 'item' },                  // 26
  { kind: 'slip', amount: -2 },      // 27 -> 25 (normal)
  { kind: 'boost', amount: 3 },      // 28 -> 31 (event)
  { kind: 'normal' },                // 29
  { kind: 'bonus' },                 // 30
  { kind: 'event' },                 // 31
  { kind: 'rest' },                  // 32
  { kind: 'item' },                  // 33
  { kind: 'normal' },                // 34
  { kind: 'boost', amount: 2 },      // 35 -> 37 (event)
  { kind: 'normal' },                // 36
  { kind: 'event' },                 // 37
  { kind: 'normal' },                // 38
  { kind: 'slip', amount: -3 },      // 39 -> 36 (normal)
  { kind: 'normal' },                // 40
  { kind: 'goal' },                  // 41
];

const COLS_PER_ROW = 7;
const COL_SPACING = 1.8;
const X_ORIGIN = -5.4;

function roundCoord(value: number): number {
  return Math.round(value * 1000) / 1000;
}

function buildSerpentineBoard(
  templates: readonly TileTemplate[],
  rowZs: readonly number[],
  waveAmplitude: number,
): readonly SugorokuTileSpec[] {
  const tiles: SugorokuTileSpec[] = [];
  for (let index = 0; index < templates.length; index += 1) {
    const row = Math.floor(index / COLS_PER_ROW);
    const colInRow = index % COLS_PER_ROW;
    const col = row % 2 === 0 ? colInRow : COLS_PER_ROW - 1 - colInRow;
    const x = roundCoord(X_ORIGIN + col * COL_SPACING);
    const wave =
      col === 0 || col === COLS_PER_ROW - 1
        ? 0
        : Math.sin((col / 3) * Math.PI) * waveAmplitude;
    const z = roundCoord(rowZs[row] + wave);
    const tpl = templates[index];
    tiles.push(
      Object.freeze({
        index,
        kind: tpl.kind,
        ...(tpl.amount !== undefined ? { amount: tpl.amount } : {}),
        x,
        z,
        colorIndex: index % 6,
      }),
    );
  }
  return Object.freeze(tiles);
}

const SHORT_BOARD: readonly SugorokuTileSpec[] = buildSerpentineBoard(
  SHORT_TILE_TEMPLATES,
  [3.55, 1.18, -1.18, -3.55],
  0.14,
);

const STANDARD_BOARD: readonly SugorokuTileSpec[] = buildSerpentineBoard(
  STANDARD_TILE_TEMPLATES,
  [4.4, 2.64, 0.88, -0.88, -2.64, -4.4],
  0.1,
);

export function getSugorokuBoard(
  courseLength: SugorokuCourseLength,
): readonly SugorokuTileSpec[] {
  return courseLength === 'short' ? SHORT_BOARD : STANDARD_BOARD;
}

export function sugorokuGoalIndex(courseLength: SugorokuCourseLength): number {
  return courseLength === 'short' ? SHORT_BOARD.length - 1 : STANDARD_BOARD.length - 1;
}

import type { BoardGameId } from '../../game/boardgame/index.ts';
import { ludoStats, oldMaidStats, reversiStats, sugorokuStats } from '../../game/entertainment-stats.ts';
import {
  ludoStatsView,
  oldMaidStatsView,
  reversiStatsView,
  sugorokuStatsView,
  type EntertainmentStatsView,
} from '../entertainment-stats.ts';
import { createLudoTable } from './ludo-table.ts';
import { createOldMaidTable } from './old-maid-table.ts';
import type { BoardGamePresentation } from './presentation.ts';
import { createReversiTable } from './reversi-table.ts';
import type { BoardGameClub, BoardGameTable } from './shared.ts';
import { createSugorokuTable } from './sugoroku-table.ts';
import type { BoardGameTableKit } from './table-kit.ts';

export type BoardGameEntry = {
  readonly id: BoardGameId;
  readonly labelKey: string;
  readonly icon: string;
  readonly createTable: (
    club: BoardGameClub,
    kit: BoardGameTableKit,
    stage: BoardGamePresentation,
  ) => BoardGameTable;
  readonly statsView: (world: any) => EntertainmentStatsView;
  /** Images of the 3D board, downloaded on entering the club because the board is built only for a match. */
  readonly preloadArt?: readonly string[];
};

/** The games of the club in the order the lobby and the statistics list them. */
export const BOARD_GAMES: readonly BoardGameEntry[] = [
  {
    id: 'ludo',
    labelKey: 'boardgame.games.ludo',
    icon: 'boardgame-ludo',
    createTable: createLudoTable,
    statsView: (world) => ludoStatsView(ludoStats(world)),
  },
  {
    id: 'sugoroku',
    labelKey: 'boardgame.games.sugoroku',
    icon: 'boardgame-sugoroku',
    createTable: createSugorokuTable,
    statsView: (world) => sugorokuStatsView(sugorokuStats(world)),
  },
  {
    id: 'reversi',
    labelKey: 'boardgame.games.reversi',
    icon: 'boardgame-reversi',
    createTable: createReversiTable,
    statsView: (world) => reversiStatsView(reversiStats(world)),
    preloadArt: [
      'art/boardgame/reversi/table.webp',
      'art/boardgame/reversi/board-felt.webp',
      'art/boardgame/reversi/emblem-sun.webp',
      'art/boardgame/reversi/emblem-moon.webp',
    ],
  },
  {
    id: 'oldMaid',
    labelKey: 'boardgame.games.oldMaid',
    icon: 'boardgame-old-maid',
    createTable: createOldMaidTable,
    statsView: (world) => oldMaidStatsView(oldMaidStats(world)),
  },
];

export function gameEntry(id: BoardGameId): BoardGameEntry {
  return BOARD_GAMES.find((game) => game.id === id)!;
}

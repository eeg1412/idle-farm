import { Container, Graphics, Sprite, type Text, type Texture } from '../gl-ui/index.ts';
import type {
  LudoTakeoffRule,
  ReversiDifficultyVariant,
  ReversiFirstMove,
  SugorokuCourseLength,
  SugorokuFinishRule,
} from '../game/boardgame/types.ts';
import type {
  BoardGameStats,
  LudoStats,
  LudoTally,
  MahjongStats,
  OldMaidStats,
  OpponentRecords,
  RecentMatch,
  ReversiStats,
  SugorokuStats,
  SugorokuTally,
  VariantRecords,
} from '../game/entertainment-stats.ts';
import type { MahjongMode } from '../game/mahjong/tiles.ts';
// Already loaded by the game rules behind the records, so the Board Game Club gains nothing extra.
import { YAKU_CATALOG, type LimitTier, type YakuId } from '../game/mahjong/yaku.ts';
import { t } from '../i18n/index.ts';
import {
  ENTERTAINMENT_PALETTE,
  characterName,
  createEntertainmentModal,
  createPill,
  createPortraitFrame,
  createScrollContainer,
  createSelectBox,
  createTextureButton,
  makeButtonTriplet,
  makeText,
  type EntertainmentViewport,
  type ScrollContainerHandle,
  type SelectBoxHandle,
} from './entertainment-ui.ts';
import { compact } from './numbers.ts';

// The statistics dialog shared by the Mahjong Parlor and the Board Game Club. Each building turns
// its records into a view of several pages; the dialog draws any view the same way.

const NO_VALUE = '—';
const GAIN_COLOR = 0x7fe0a6;
const LOSS_COLOR = 0xff9c8c;
const TAB_INK_ACTIVE = 0x1e1308;
const TAB_INK_IDLE = 0xf7ebd6;
const TOP_YAKU = 5;

export type EntertainmentStatsPage =
  | 'overview'
  | 'hands'
  | 'yaku'
  | 'board'
  | 'items'
  | 'cards'
  | 'opponents';

/** `muted` dims what never happened. */
type LabelledValue = { label: string; value: string; color?: number; muted?: boolean };
/** `share` is a second figure with its own column. */
type BarRow = { label: string; fraction: number; text: string; share?: string };
/** One amount per column of the section. */
type ItemRow = { icon: string; label: string; amounts: number[] };

type StatsSection =
  | { kind: 'bars'; title?: string; rows: BarRow[] }
  | { kind: 'hand'; title: string; points: string; badge: string; yaku: string[] }
  | { kind: 'entries'; title?: string; rows: LabelledValue[] }
  | { kind: 'recent'; title: string; matches: readonly RecentMatch[] }
  | { kind: 'variants'; title: string; rows: { label: string; cells: LabelledValue[] }[] }
  /** `columns` names the amounts; a single column needs no name. */
  | { kind: 'items'; title: string; columns?: string[]; rows: ItemRow[] }
  | {
      kind: 'opponents';
      title: string;
      rows: { role: string; gender: string; record: string; hits: string }[];
    };

type StatsPageView = { key: EntertainmentStatsPage; headline?: LabelledValue[]; sections: StatsSection[] };

export type EntertainmentStatsView = {
  /** Nothing recorded yet: only the empty hint is shown, without the pages. */
  empty: boolean;
  /** The first page is the one shown when the chosen page does not exist. */
  pages: StatsPageView[];
};

// ── Records → view ───────────────────────────────────────────────────────────

function count(value: number): string {
  return compact(value, 2, 1_000_000n);
}

function signed(value: number): string {
  return value > 0 ? `+${count(value)}` : count(value);
}

function percent(part: number, whole: number): string {
  return whole > 0 ? `${((part / whole) * 100).toFixed(1)}%` : NO_VALUE;
}

/** Average rounded to whole points. */
function average(total: number, amount: number): string {
  return amount > 0 ? count(Math.round(total / amount)) : NO_VALUE;
}

function decimalAverage(total: number, amount: number, digits: number): string {
  return amount > 0 ? (total / amount).toFixed(digits) : NO_VALUE;
}

function best(value: number | null): string {
  return value === null ? NO_VALUE : count(value);
}

function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

/** Sum of each amount times its 1-based position: ranks or die faces. */
function weightedSum(amounts: readonly number[]): number {
  return amounts.reduce((total, amount, idx) => total + amount * (idx + 1), 0);
}

function entry(key: string, value: string, extra?: Partial<LabelledValue>): LabelledValue {
  return { label: t(`entertainment.stats.${key}`), value, ...extra };
}

/** One amount per label, dimmed at zero. */
function tallyEntry(label: string, amount: number): LabelledValue {
  return { label, value: count(amount), muted: amount === 0 };
}

function rankSection(title: string, labelKey: string, ranks: readonly number[]): StatsSection[] {
  const total = sum(ranks);
  if (total === 0) return [];
  return [{
    kind: 'bars',
    title,
    rows: ranks.map((amount, idx) => ({
      label: t(labelKey, { n: idx + 1 }),
      fraction: amount / total,
      text: count(amount),
      share: percent(amount, total),
    })),
  }];
}

function recentSection(recent: readonly RecentMatch[]): StatsSection[] {
  return recent.length > 0
    ? [{
        kind: 'recent',
        title: t('entertainment.stats.recentTitle'),
        matches: recent,
      }]
    : [];
}

function variantSection<Key extends string>(
  variants: VariantRecords<Key>,
  labels: readonly (readonly [Key, string])[],
): StatsSection[] {
  const rows: { label: string; cells: LabelledValue[] }[] = [];
  for (const [key, labelKey] of labels) {
    const record = variants[key];
    if (!record || record.matches === 0) continue;
    rows.push({
      label: t(labelKey),
      cells: [
        entry('matches', count(record.matches)),
        entry('firstRate', percent(record.firsts, record.matches)),
        entry('averageRank', decimalAverage(record.rankTotal, record.matches, 2)),
      ],
    });
  }
  return rows.length > 0
    ? [{ kind: 'variants', title: t('entertainment.stats.variantsTitle'), rows }]
    : [];
}

function opponentPage(opponents: OpponentRecords, hitsKey: string): StatsPageView {
  const rows = Object.entries(opponents)
    .filter(([, record]) => record.matches > 0)
    .sort(([, a], [, b]) => b.matches - a.matches || b.ahead - a.ahead)
    .map(([key, record]) => {
      const [role, gender] = key.split(':');
      return {
        role,
        gender,
        record: t('entertainment.stats.opponentRecord', {
          matches: count(record.matches),
          ahead: count(record.ahead),
        }),
        hits: t(hitsKey, { hits: count(record.hits), taken: count(record.hitsTaken) }),
      };
    });
  return {
    key: 'opponents',
    sections: rows.length > 0
      ? [{ kind: 'opponents', title: t('entertainment.stats.opponentsTitle'), rows }]
      : [],
  };
}

const YAKU_GROUPS = ['g1', 'g2', 'g3', 'g6', 'gy', 'g2y'] as const;
const LIMIT_TIERS: readonly LimitTier[] = [
  'none', 'mangan', 'haneman', 'baiman', 'sanbaiman', 'yakuman', 'doubleYakuman', 'tripleYakuman',
];

export function mahjongStatsView(
  stats: MahjongStats,
  mode: MahjongMode,
  limitTierLabel: (tier: string) => string | null,
): EntertainmentStatsView {
  const { tally, netCoins } = stats;
  const threePlayers = mode === '3p';
  const finished = sum(stats.ranks);
  const yakuName = (id: string): string => t(`mahjong.yaku.${id}`);
  const yakuCount = (id: YakuId): number => tally.yaku[id] ?? 0;
  const catalog = YAKU_CATALOG.filter((yaku) => !(threePlayers && yaku.id === 'sanshokuDoujun'));

  // Overview
  const overview: StatsSection[] = [
    {
      kind: 'entries',
      rows: [
        entry('topTwoRate', percent((stats.ranks[0] ?? 0) + (stats.ranks[1] ?? 0), finished)),
        entry('lastRate', percent(stats.ranks[stats.ranks.length - 1] ?? 0, finished)),
        entry('streak', count(stats.streak)),
        entry('bestStreak', count(stats.bestStreak)),
        entry('mahjong.bestScore', best(stats.bestScore)),
        entry('mahjong.worstScore', best(stats.worstScore)),
        entry('mahjong.averageScore', average(stats.scoreTotal, stats.completed)),
        entry('mahjong.busts', count(stats.busts)),
        entry('abandoned', count(stats.abandoned)),
      ],
    },
    ...rankSection(t('entertainment.stats.rankTitle'), 'mahjong.result.rankLabel', stats.ranks),
    ...recentSection(stats.recent),
  ];
  if (tally.best) {
    const hand = tally.best;
    overview.push({
      kind: 'hand',
      title: t('entertainment.stats.mahjong.bestHandTitle'),
      points: t('mahjong.result.pointsUnit', { n: count(hand.points) }),
      badge: limitTierLabel(hand.limitTier) ?? t('mahjong.result.hanFu', { han: hand.han, fu: hand.fu }),
      yaku: hand.yaku.map(yakuName),
    });
  }
  const topYaku = catalog
    .map(({ id }) => ({ id, amount: yakuCount(id) }))
    .filter(({ amount }) => amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, TOP_YAKU);
  if (topYaku.length > 0) {
    overview.push({
      kind: 'bars',
      title: t('entertainment.stats.mahjong.yakuTitle'),
      rows: topYaku.map(({ id, amount }) => ({
        label: yakuName(id),
        fraction: amount / topYaku[0].amount,
        text: count(amount),
        share: percent(amount, tally.wins),
      })),
    });
  }
  overview.push(...variantSection(stats.variants, [
    ['east', 'mahjong.lobby.lengthEast'],
    ['south', 'mahjong.lobby.lengthSouth'],
  ]));

  // Hands
  const damaWins = tally.wins - tally.riichiWins - tally.callWins;
  const damaWinPoints = tally.winPoints - tally.riichiWinPoints - tally.callWinPoints;
  const netPerHand = tally.hands > 0 ? Math.round(tally.netPoints / tally.hands) : null;
  const hands: StatsSection[] = [
    {
      kind: 'entries',
      title: t('entertainment.stats.mahjong.handsTitle'),
      rows: [
        entry('mahjong.hands', count(tally.hands)),
        entry('mahjong.netPerHand', netPerHand === null ? NO_VALUE : signed(netPerHand)),
        entry('mahjong.dealerHands', count(tally.dealerHands)),
        entry('mahjong.dealerWinRate', percent(tally.dealerWins, tally.dealerHands)),
        entry('mahjong.exhaustiveDraws', count(tally.exhaustiveDraws)),
        entry('mahjong.drawTenpaiRate', percent(tally.tenpaiDraws, tally.exhaustiveDraws)),
        entry('mahjong.abortiveDraws', count(tally.abortiveDraws)),
      ],
    },
    {
      kind: 'entries',
      title: t('entertainment.stats.mahjong.winTitle'),
      rows: [
        entry('mahjong.wins', count(tally.wins)),
        entry('mahjong.winRate', percent(tally.wins, tally.hands)),
        entry('mahjong.tsumoRate', percent(tally.tsumoWins, tally.wins)),
        entry('mahjong.damaRate', percent(damaWins, tally.wins)),
        entry('mahjong.averageWin', average(tally.winPoints, tally.wins)),
        entry('mahjong.averageTurn', decimalAverage(tally.winTurns, tally.wins, 1)),
        entry('mahjong.averageDora', decimalAverage(tally.doraHan, tally.wins, 2)),
        entry('mahjong.yakumans', count(tally.yakumans)),
      ],
    },
    {
      kind: 'entries',
      title: t('entertainment.stats.mahjong.defenseTitle'),
      rows: [
        entry('mahjong.dealIns', count(tally.dealIns)),
        entry('mahjong.dealInRate', percent(tally.dealIns, tally.hands)),
        entry('mahjong.averageDealIn', average(tally.dealInPoints, tally.dealIns)),
        entry('mahjong.biggestDealIn', tally.dealIns > 0 ? count(tally.biggestDealIn) : NO_VALUE),
        entry('mahjong.riichiDealInRate', percent(tally.riichiDealIns, tally.riichiHands)),
        entry('mahjong.callDealInRate', percent(tally.callDealIns, tally.callHands)),
        entry('mahjong.tsumoLossRate', percent(tally.tsumoLosses, tally.hands)),
      ],
    },
    {
      kind: 'entries',
      title: t('entertainment.stats.mahjong.riichiTitle'),
      rows: [
        entry('mahjong.riichiRate', percent(tally.riichiHands, tally.hands)),
        entry('mahjong.riichiSuccess', percent(tally.riichiWins, tally.riichiHands)),
        entry('mahjong.averageRiichiTurn', decimalAverage(tally.riichiTurns, tally.riichiHands, 1)),
        entry('mahjong.riichiAverageWin', average(tally.riichiWinPoints, tally.riichiWins)),
        entry('mahjong.ippatsuRate', percent(yakuCount('ippatsu'), tally.riichiWins)),
        entry('mahjong.uraRate', percent(yakuCount('uraDora'), tally.riichiWins)),
        entry('mahjong.callRate', percent(tally.callHands, tally.hands)),
        entry('mahjong.callSuccess', percent(tally.callWins, tally.callHands)),
        entry('mahjong.callAverageWin', average(tally.callWinPoints, tally.callWins)),
        entry('mahjong.damaAverageWin', average(damaWinPoints, damaWins)),
        // Three-player rules have no chi, four-player rules no kita.
        ...(threePlayers ? [] : [entry('mahjong.chis', count(tally.chis))]),
        entry('mahjong.pons', count(tally.pons)),
        entry('mahjong.kans', count(tally.kans)),
        ...(threePlayers ? [entry('mahjong.kitas', count(tally.kitas))] : []),
      ],
    },
  ];
  if (tally.wins > 0) {
    hands.push({
      kind: 'bars',
      title: t('entertainment.stats.mahjong.tierTitle'),
      rows: LIMIT_TIERS.map((tier) => {
        const amount = tally.tiers[tier] ?? 0;
        return {
          label: limitTierLabel(tier) ?? t('entertainment.stats.mahjong.tierNone'),
          fraction: amount / tally.wins,
          text: count(amount),
          share: percent(amount, tally.wins),
        };
      }),
    });
  }

  // Yaku
  const collected = catalog.filter(({ id }) => yakuCount(id) > 0).length;
  const others: YakuId[] = ['dora', 'akaDora', 'uraDora', ...(threePlayers ? ['kitaDora' as const] : []), 'nagashiMangan'];
  const yaku: StatsSection[] = [
    {
      kind: 'bars',
      rows: [{
        label: t('entertainment.stats.mahjong.yakuCollected'),
        fraction: collected / catalog.length,
        text: `${collected}/${catalog.length}`,
      }],
    },
    ...YAKU_GROUPS.map((group): StatsSection => ({
      kind: 'entries',
      title: t(`mahjong.yakuGroups.${group}`),
      rows: catalog
        .filter((item) => item.group === group)
        .map(({ id }) => tallyEntry(yakuName(id), yakuCount(id))),
    })),
    {
      kind: 'entries',
      title: t('entertainment.stats.mahjong.yakuOther'),
      rows: others.map((id) => tallyEntry(yakuName(id), yakuCount(id))),
    },
  ];

  return {
    empty: stats.completed === 0 && stats.abandoned === 0 && tally.hands === 0,
    pages: [
      {
        key: 'overview',
        headline: [
          entry('matches', count(stats.completed)),
          entry('averageRank', decimalAverage(weightedSum(stats.ranks), finished, 2)),
          entry('firstRate', percent(stats.ranks[0] ?? 0, finished)),
          entry('netCoins', `${netCoins > 0n ? '+' : ''}${compact(netCoins, 2, 1_000_000n)}`, {
            color: netCoins > 0n ? GAIN_COLOR : netCoins < 0n ? LOSS_COLOR : undefined,
          }),
        ],
        sections: overview,
      },
      { key: 'hands', sections: hands },
      { key: 'yaku', sections: yaku },
      opponentPage(stats.opponents, 'entertainment.stats.mahjong.opponentHits'),
    ],
  };
}

function boardOverview(
  stats: BoardGameStats<unknown, any>,
  extraRows: LabelledValue[],
  variants: StatsSection[],
): StatsPageView {
  const rankKey = 'boardgame.result.rankLabel';
  const { ranks2, ranks4 } = stats;
  const finished4 = sum(ranks4);
  const finished = finished4 + sum(ranks2);
  return {
    key: 'overview',
    headline: [
      entry('matches', count(stats.completed)),
      entry('averageRank', decimalAverage(weightedSum(ranks4) + weightedSum(ranks2), finished, 2)),
      entry('firstRate', percent((ranks4[0] ?? 0) + (ranks2[0] ?? 0), finished)),
      entry('bestStreak', count(stats.bestStreak)),
    ],
    sections: [
      {
        kind: 'entries',
        rows: [
          entry('topTwoRate', percent((ranks4[0] ?? 0) + (ranks4[1] ?? 0), finished4)),
          entry('lastRate', percent((ranks4[3] ?? 0) + (ranks2[1] ?? 0), finished)),
          entry('streak', count(stats.streak)),
          entry('abandoned', count(stats.abandoned)),
          ...extraRows,
        ],
      },
      ...rankSection(t('entertainment.stats.rankTitle4p'), rankKey, ranks4),
      ...rankSection(t('entertainment.stats.rankTitle2p'), rankKey, ranks2),
      ...recentSection(stats.recent),
      ...variants,
    ],
  };
}

function boardIsEmpty(stats: BoardGameStats<LudoTally | SugorokuTally>): boolean {
  return stats.completed === 0 && stats.abandoned === 0 && stats.tally.rolls === 0;
}

function diceSection(dice: readonly number[]): StatsSection[] {
  const total = sum(dice);
  if (total === 0) return [];
  const most = Math.max(...dice);
  return [{
    kind: 'bars',
    title: t('entertainment.stats.board.diceTitle'),
    rows: dice.map((amount, idx) => ({
      label: t('entertainment.stats.board.dicePoint', { n: idx + 1 }),
      fraction: amount / most,
      text: count(amount),
      share: percent(amount, total),
    })),
  }];
}

function boardPage(tally: LudoTally | SugorokuTally, rows: LabelledValue[]): StatsPageView {
  return {
    key: 'board',
    sections: [
      ...diceSection(tally.dice),
      {
        kind: 'entries',
        title: t('entertainment.stats.board.detailTitle'),
        rows: [
          entry('board.rolls', count(tally.rolls)),
          entry('board.averageDice', decimalAverage(weightedSum(tally.dice), sum(tally.dice), 2)),
          ...rows,
        ],
      },
    ],
  };
}

const LUDO_VARIANTS: readonly (readonly [LudoTakeoffRule, string])[] = [
  ['fiveOrSix', 'boardgame.lobby.takeoff56'],
  ['sixOnly', 'boardgame.lobby.takeoff6'],
];

export function ludoStatsView(stats: LudoStats): EntertainmentStatsView {
  const { tally } = stats;
  return {
    empty: boardIsEmpty(stats),
    pages: [
      boardOverview(
        stats,
        [entry('board.fastestWin', best(stats.fastestWin))],
        variantSection(stats.variants, LUDO_VARIANTS),
      ),
      boardPage(tally, [
        entry('ludo.takeoffs', count(tally.takeoffs)),
        entry('ludo.arrivals', count(tally.arrivals)),
        entry('ludo.jumps', count(tally.jumps)),
        entry('ludo.shortcuts', count(tally.shortcuts)),
        entry('ludo.bumps', count(tally.bumps)),
        entry('ludo.bumped', count(tally.bumped)),
        entry('ludo.shortcutBumps', count(tally.shortcutBumps)),
        entry('ludo.mostBumps', count(stats.mostBumps)),
        entry('ludo.noMoves', count(tally.noMoves)),
        entry('ludo.tripleSixes', count(tally.tripleSixes)),
      ]),
      opponentPage(stats.opponents, 'entertainment.stats.ludo.opponentHits'),
    ],
  };
}

const SUGOROKU_VARIANTS: readonly (readonly [SugorokuCourseLength | SugorokuFinishRule, string])[] = [
  ['short', 'boardgame.sugoroku.lobby.courseShort'],
  ['standard', 'boardgame.sugoroku.lobby.courseStandard'],
  ['overshoot', 'boardgame.sugoroku.lobby.finishOvershoot'],
  ['exact', 'boardgame.sugoroku.lobby.finishExact'],
];

const SUGOROKU_ITEM_ICONS = [
  ['doubleDice', 'boardgame-item-double-dice'],
  ['remoteDice', 'boardgame-item-remote-dice'],
  ['swapPlace', 'boardgame-item-swap-place'],
  ['bananaTrap', 'boardgame-item-banana-trap'],
  ['rocketDash', 'boardgame-item-rocket-dash'],
  ['luckyShield', 'boardgame-item-lucky-shield'],
] as const;

const SUGOROKU_EVENT_ICONS = [
  ['tailwindAll', 'boardgame-event-tailwind-all'],
  ['bigWindRotate', 'boardgame-event-big-wind-rotate'],
  ['randomSwap', 'boardgame-event-random-swap'],
  ['catchupDash', 'boardgame-event-catchup-dash'],
  ['luckyDouble', 'boardgame-event-lucky-double'],
  ['leaderSlip', 'boardgame-event-leader-slip'],
  ['rainbowBridge', 'boardgame-event-rainbow-bridge'],
  ['gachaParty', 'boardgame-event-gacha-party'],
] as const;

export function sugorokuStatsView(stats: SugorokuStats): EntertainmentStatsView {
  const { tally } = stats;
  return {
    empty: boardIsEmpty(stats),
    pages: [
      boardOverview(
        stats,
        [
          entry('board.fastestShort', best(stats.fastestWin.short)),
          entry('board.fastestStandard', best(stats.fastestWin.standard)),
        ],
        variantSection(stats.variants, SUGOROKU_VARIANTS),
      ),
      boardPage(tally, [
        entry('sugoroku.tilesForward', count(tally.tilesForward)),
        entry('sugoroku.tilesBack', count(tally.tilesBack)),
        entry('sugoroku.boosts', count(tally.boosts)),
        entry('sugoroku.slips', count(tally.slips)),
        entry('sugoroku.bumpBoosts', count(tally.bumpBoosts)),
        entry('sugoroku.bonusRolls', count(tally.bonusRolls)),
        entry('sugoroku.rests', count(tally.rests)),
        entry('sugoroku.swaps', count(tally.swaps)),
        entry('sugoroku.bananaHits', count(tally.bananaHits)),
        entry('sugoroku.bananaTaken', count(tally.bananaTaken)),
        entry('sugoroku.shieldBlocks', count(tally.shieldBlocks)),
        entry('sugoroku.events', count(sum(SUGOROKU_EVENT_ICONS.map(([id]) => tally.events[id] ?? 0)))),
      ]),
      {
        key: 'items',
        sections: [
          {
            kind: 'items',
            title: t('entertainment.stats.sugoroku.itemsTitle'),
            columns: [t('entertainment.stats.sugoroku.itemsGained'), t('entertainment.stats.sugoroku.itemsUsed')],
            rows: SUGOROKU_ITEM_ICONS.map(([id, icon]) => ({
              icon,
              label: t(`boardgame.sugoroku.items.${id}`),
              amounts: [tally.itemsGained[id] ?? 0, tally.itemsUsed[id] ?? 0],
            })),
          },
          {
            kind: 'items',
            title: t('entertainment.stats.sugoroku.eventsTitle'),
            rows: SUGOROKU_EVENT_ICONS.map(([id, icon]) => ({
              icon,
              label: t(`entertainment.stats.sugoroku.eventNames.${id}`),
              amounts: [tally.events[id] ?? 0],
            })),
          },
        ],
      },
      opponentPage(stats.opponents, 'entertainment.stats.sugoroku.opponentHits'),
    ],
  };
}

const REVERSI_VARIANTS: readonly (readonly [ReversiFirstMove | ReversiDifficultyVariant, string])[] = [
  ['playerFirst', 'boardgame.reversi.lobby.playerFirst'],
  ['opponentFirst', 'boardgame.reversi.lobby.opponentFirst'],
  ['d1', 'boardgame.reversi.difficulty.d1'],
  ['d2', 'boardgame.reversi.difficulty.d2'],
  ['d3', 'boardgame.reversi.difficulty.d3'],
  ['d4', 'boardgame.reversi.difficulty.d4'],
];

function reversiVariantSection(variants: ReversiStats['variants']): StatsSection[] {
  const rows: { label: string; cells: LabelledValue[] }[] = [];
  for (const [key, labelKey] of REVERSI_VARIANTS) {
    const record = variants[key];
    if (!record || record.matches === 0) continue;
    rows.push({
      label: t(labelKey),
      cells: [
        entry('matches', count(record.matches)),
        entry('reversi.winRate', percent(record.firsts, record.matches)),
        entry('reversi.draws', count(record.draws)),
      ],
    });
  }
  return rows.length > 0
    ? [{ kind: 'variants', title: t('entertainment.stats.variantsTitle'), rows }]
    : [];
}

export function reversiStatsView(stats: ReversiStats): EntertainmentStatsView {
  const { tally, draws } = stats;
  const [wins = 0, losses = 0] = stats.ranks2;
  const finished = wins + losses + draws;
  const results = [['wins', wins], ['losses', losses], ['draws', draws]] as const;
  return {
    empty: stats.completed === 0 && stats.abandoned === 0,
    pages: [
      {
        key: 'overview',
        headline: [
          entry('matches', count(stats.completed)),
          entry('reversi.winRate', percent(wins, finished)),
          entry('bestStreak', count(stats.bestStreak)),
          entry('reversi.bestMargin', best(stats.bestMargin)),
        ],
        sections: [
          ...(finished > 0
            ? [{
                kind: 'bars' as const,
                title: t('entertainment.stats.reversi.resultTitle'),
                rows: results.map(([key, amount]) => ({
                  label: t(`entertainment.stats.reversi.${key}`),
                  fraction: amount / finished,
                  text: count(amount),
                  share: percent(amount, finished),
                })),
              }]
            : []),
          {
            kind: 'entries',
            rows: [
              entry('streak', count(stats.streak)),
              entry('abandoned', count(stats.abandoned)),
            ],
          },
          ...recentSection(stats.recent),
          ...reversiVariantSection(stats.variants),
        ],
      },
      {
        key: 'board',
        sections: [{
          kind: 'entries',
          title: t('entertainment.stats.board.detailTitle'),
          rows: [
            entry('reversi.mostFlips', count(tally.bestFlip)),
            entry('reversi.flips', count(tally.flips)),
            entry('reversi.corners', count(tally.corners)),
            entry('reversi.passes', count(tally.passes)),
          ],
        }],
      },
      opponentPage(stats.opponents, 'entertainment.stats.reversi.opponentHits'),
    ],
  };
}

export function oldMaidStatsView(stats: OldMaidStats): EntertainmentStatsView {
  const { tally } = stats;
  return {
    empty: stats.completed === 0 && stats.abandoned === 0,
    pages: [
      boardOverview(
        stats,
        [entry('oldMaid.lasts', count((stats.ranks2[1] ?? 0) + (stats.ranks4[3] ?? 0)))],
        [],
      ),
      {
        key: 'cards',
        sections: [{
          kind: 'entries',
          title: t('entertainment.stats.oldMaid.detailTitle'),
          rows: [
            entry('oldMaid.ghostDraws', count(tally.ghostsDrawn)),
            entry('oldMaid.ghostGiven', count(tally.ghostsGiven)),
            entry('oldMaid.pairs', count(tally.pairs)),
            entry('oldMaid.raises', count(tally.raises)),
            entry('oldMaid.raisedTaken', count(tally.raisesTaken)),
          ],
        }],
      },
      opponentPage(stats.opponents, 'entertainment.stats.oldMaid.opponentHits'),
    ],
  };
}

// ── View → dialog ────────────────────────────────────────────────────────────

type DrawContext = {
  uiIcon: (id: string) => Texture | undefined;
  portraitTexture: (role: string, gender: string, expression: string) => Texture | undefined;
};

const PANEL_PAD_X = 12;
const PANEL_TITLE_H = 34;
const PANEL_BOTTOM = 10;
const COLUMN_GAP = 16;

function fitWidth(node: Text, maxWidth: number): void {
  const limit = Math.max(8, maxWidth);
  if (node.width > limit) node.scale.set(limit / node.width);
}

/** Clauses of a sentence, each ending with its punctuation; digit separators do not end one. */
function clausesOf(text: string): string[] {
  return text.match(/.+?(?:[，。；、：！？]\s*|[,;:.!?।]\s+|$)/g) ?? [text];
}

/** Words with what follows them up to the next word. A number keeps its Chinese or Japanese counter. */
function wordsOf(text: string): string[] {
  if (!/[\u3040-\u30ff\u4e00-\u9fff]/.test(text) || typeof Intl.Segmenter !== 'function') {
    return text.match(/\S+\s*/g) ?? [text];
  }
  const words: string[] = [];
  for (const { segment, isWordLike } of new Intl.Segmenter(undefined, { granularity: 'word' }).segment(text)) {
    const last = words.length - 1;
    if (last >= 0 && (!isWordLike || /\d\s*$/.test(words[last]))) words[last] += segment;
    else words.push(segment);
  }
  return words;
}

/** Text on as few lines as fit: broken after punctuation first, between words only when a clause is too long. */
function makeWrappedText(
  content: string,
  fontSize: number,
  fill: number,
  maxWidth: number,
  opts?: { align?: 'left' | 'center' },
): Text {
  const node = makeText(content, fontSize, fill, opts);
  if (node.width <= maxWidth) return node;
  const fits = (line: string): boolean => {
    node.text = line.trimEnd();
    return node.width <= maxWidth;
  };
  const pack = (pieces: readonly string[]): string[] => {
    const lines: string[] = [];
    for (const piece of pieces) {
      const last = lines.length - 1;
      if (last >= 0 && fits(lines[last] + piece)) lines[last] += piece;
      else lines.push(piece);
    }
    return lines;
  };
  const lines = pack(clausesOf(content)).flatMap((line) => (fits(line) ? [line] : pack(wordsOf(line))));
  node.text = lines.map((line) => line.trimEnd()).join('\n');
  return node;
}

/** Places a node vertically centered in a row; `x` is its left edge, or its right edge when `right`. */
function placeInRow(node: Text, x: number, y: number, rowH: number, right = false): void {
  node.position.set(
    Math.round(right ? x - node.width : x),
    y + Math.round((rowH - node.height) * 0.5),
  );
}

function drawPanel(gfx: Graphics, w: number, h: number): void {
  gfx.roundRect(0, 2, w, h, 10).fill({ color: 0x050302, alpha: 0.24 });
  gfx.roundRect(0, 0, w, h, 10)
    .fill({ color: 0x2b1e16, alpha: 0.98 })
    .stroke({ color: 0x6e5432, width: 1.1, alpha: 0.9 });
}

function buildHeadlineCard(entry: LabelledValue, w: number, h: number): Container {
  const root = new Container();
  root.eventMode = 'none';
  const bg = new Graphics();
  drawPanel(bg, w, h);
  root.addChild(bg);

  const value = makeText(entry.value, 21, entry.color ?? ENTERTAINMENT_PALETTE.goldBright, { bold: true });
  fitWidth(value, w - 16);
  value.position.set(Math.round((w - value.width) * 0.5), 7 + Math.round((28 - value.height) * 0.5));
  const label = makeText(entry.label, 12, ENTERTAINMENT_PALETTE.ivorySoft);
  fitWidth(label, w - 16);
  label.position.set(Math.round((w - label.width) * 0.5), 36 + Math.round((16 - label.height) * 0.5));
  root.addChild(value, label);
  return root;
}

/** Draws the rows from `y` down and returns where they end. Each figure has its own right-aligned column. */
function drawBarRows(
  root: Container,
  rows: readonly BarRow[],
  y: number,
  innerW: number,
): number {
  const rowH = 25;
  const barH = 9;
  const gap = 10;
  const labels = rows.map((row) =>
    makeText(row.label, 12.5, row.fraction > 0 ? ENTERTAINMENT_PALETTE.ivory : ENTERTAINMENT_PALETTE.muted));
  const figures = (value: (row: BarRow) => string): Text[] => rows.map((row) =>
    makeText(value(row), 12, row.fraction > 0 ? ENTERTAINMENT_PALETTE.ivorySoft : ENTERTAINMENT_PALETTE.muted));
  const texts = figures((row) => row.text);
  const shares = rows.some((row) => row.share) ? figures((row) => row.share ?? '') : [];
  for (const node of labels) fitWidth(node, Math.floor(innerW * 0.38));
  for (const node of texts) fitWidth(node, Math.floor(innerW * 0.22));
  for (const node of shares) fitWidth(node, Math.floor(innerW * 0.2));
  const columnW = (nodes: readonly Text[]): number => Math.ceil(Math.max(...nodes.map((node) => node.width)));
  const labelW = columnW(labels);
  const textW = columnW(texts);
  const shareSpan = shares.length > 0 ? columnW(shares) + gap : 0;
  const barX = PANEL_PAD_X + labelW + gap;
  const barW = innerW - labelW - textW - shareSpan - gap * 2;

  const bars = new Graphics();
  root.addChild(bars);
  rows.forEach((row, idx) => {
    const rowY = y + idx * rowH;
    const barY = rowY + Math.round((rowH - barH) * 0.5);
    bars.roundRect(barX, barY, barW, barH, barH * 0.5).fill({ color: 0x140d08 });
    if (row.fraction > 0) {
      const fillW = Math.max(barH, Math.round(barW * Math.min(1, row.fraction)));
      bars.roundRect(barX, barY, fillW, barH, barH * 0.5).fill({ color: ENTERTAINMENT_PALETTE.gold });
    }
    placeInRow(labels[idx], PANEL_PAD_X, rowY, rowH);
    placeInRow(texts[idx], PANEL_PAD_X + innerW - shareSpan, rowY, rowH, true);
    root.addChild(labels[idx], texts[idx]);
    if (shares.length > 0) {
      placeInRow(shares[idx], PANEL_PAD_X + innerW, rowY, rowH, true);
      root.addChild(shares[idx]);
    }
  });
  return y + rows.length * rowH;
}

function drawHand(
  root: Container,
  section: Extract<StatsSection, { kind: 'hand' }>,
  y: number,
  innerW: number,
): number {
  const rowH = 32;
  const badge = createPill(section.badge, 0x7d1e1b, 0xffe89e, {
    borderColor: 0xc86452,
    fontSize: 12.5,
    height: 24,
    padX: 10,
    maxWidth: Math.floor(innerW * 0.45),
  });
  const points = makeText(section.points, 22, ENTERTAINMENT_PALETTE.goldBright, { bold: true });
  fitWidth(points, innerW - badge.width - 10);
  placeInRow(points, PANEL_PAD_X, y, rowH);
  badge.container.position.set(
    PANEL_PAD_X + innerW - badge.width,
    y + Math.round((rowH - badge.height) * 0.5),
  );
  root.addChild(points, badge.container);

  // Whole names move to the next line; none is broken in the middle.
  const chipGap = 6;
  let chipX = 0;
  let chipY = y + rowH + 6;
  let bottom = y + rowH;
  for (const name of section.yaku) {
    const chip = createPill(name, 0x3a2b1e, 0xf3e4c8, {
      borderColor: 0x6e5432,
      fontSize: 12,
      height: 23,
      bold: false,
      maxWidth: innerW,
    });
    if (chipX > 0 && chipX + chip.width > innerW) {
      chipX = 0;
      chipY += chip.height + chipGap;
    }
    chip.container.position.set(PANEL_PAD_X + chipX, chipY);
    root.addChild(chip.container);
    chipX += chip.width + chipGap;
    bottom = chipY + chip.height;
  }
  return bottom + 2;
}

function drawEntryRows(
  root: Container,
  rows: readonly LabelledValue[],
  y: number,
  innerW: number,
): number {
  const rowH = 26;
  const valueGap = 8;
  const cells = rows.map((row) => ({
    label: makeText(row.label, 12.5, row.muted ? ENTERTAINMENT_PALETTE.muted : ENTERTAINMENT_PALETTE.ivorySoft),
    value: makeText(
      row.value,
      13,
      row.muted ? ENTERTAINMENT_PALETTE.muted : (row.color ?? ENTERTAINMENT_PALETTE.ivory),
      { bold: !row.muted },
    ),
  }));

  // Two columns, or one when a label would have to shrink noticeably to fit.
  const halfW = Math.floor((innerW - COLUMN_GAP) * 0.5);
  const columns = cells.every(({ label, value }) =>
    label.width * 0.85 + valueGap + value.width <= halfW) ? 2 : 1;
  const colW = columns === 2 ? halfW : innerW;
  const lineCount = Math.ceil(rows.length / columns);

  const lines = new Graphics();
  root.addChild(lines);
  cells.forEach(({ label, value }, idx) => {
    const line = Math.floor(idx / columns);
    const x = PANEL_PAD_X + (idx % columns) * (colW + COLUMN_GAP);
    const rowY = y + line * rowH;
    if (line < lineCount - 1) {
      lines.rect(x, rowY + rowH - 1, colW, 1).fill({ color: 0xc4a166, alpha: 0.14 });
    }
    fitWidth(value, colW * 0.6);
    fitWidth(label, colW - valueGap - value.width);
    placeInRow(label, x, rowY, rowH);
    placeInRow(value, x + colW, rowY, rowH, true);
    root.addChild(label, value);
  });
  return y + lineCount * rowH;
}

/** One icon, name and set of amounts per line; the names of the amount columns stand once above them. */
function drawItemRows(
  root: Container,
  section: Extract<StatsSection, { kind: 'items' }>,
  y: number,
  innerW: number,
  ctx: DrawContext,
): number {
  const headerH = section.columns ? 20 : 0;
  const iconSize = 24;
  const figureW = 52;
  const gap = 8;
  const columns = section.rows[0].amounts.length;
  const rightOf = (column: number): number => PANEL_PAD_X + innerW - (columns - 1 - column) * (figureW + gap);
  const labelX = PANEL_PAD_X + iconSize + gap;
  const labelW = rightOf(0) - figureW - gap - labelX;

  const addFigure = (node: Text, column: number, rowY: number, rowH: number): void => {
    fitWidth(node, figureW);
    placeInRow(node, rightOf(column), rowY, rowH, true);
    root.addChild(node);
  };
  section.columns?.forEach((label, column) => {
    addFigure(makeText(label, 11.5, ENTERTAINMENT_PALETTE.ivorySoft), column, y, headerH);
  });

  const figure = (amount: number): Text => makeText(
    count(amount),
    13,
    amount > 0 ? ENTERTAINMENT_PALETTE.ivory : ENTERTAINMENT_PALETTE.muted,
    { bold: amount > 0 },
  );
  const labels = section.rows.map((row) => {
    const seen = row.amounts.some((amount) => amount > 0);
    const label = makeWrappedText(
      row.label, 12.5, seen ? ENTERTAINMENT_PALETTE.ivorySoft : ENTERTAINMENT_PALETTE.muted, labelW,
    );
    fitWidth(label, labelW);
    return label;
  });
  const rowH = Math.max(32, ...labels.map((label) => Math.ceil(label.height) + 8));
  const lines = new Graphics();
  root.addChild(lines);
  section.rows.forEach((row, idx) => {
    const rowY = y + headerH + idx * rowH;
    if (idx < section.rows.length - 1) {
      lines.rect(PANEL_PAD_X, rowY + rowH - 1, innerW, 1).fill({ color: 0xc4a166, alpha: 0.14 });
    }
    const icon = ctx.uiIcon(row.icon);
    if (icon && !icon.destroyed) {
      const iconSpr = new Sprite({ texture: icon, roundPixels: true });
      iconSpr.width = iconSize;
      iconSpr.height = iconSize;
      iconSpr.position.set(PANEL_PAD_X, rowY + Math.round((rowH - iconSize) * 0.5));
      iconSpr.eventMode = 'none';
      root.addChild(iconSpr);
    }
    placeInRow(labels[idx], labelX, rowY, rowH);
    root.addChild(labels[idx]);
    row.amounts.forEach((amount, column) => addFigure(figure(amount), column, rowY, rowH));
  });
  return y + headerH + section.rows.length * rowH;
}

/** The name with two sentences below it; each entry is as tall as its lines need. */
function drawOpponentRows(
  root: Container,
  rows: Extract<StatsSection, { kind: 'opponents' }>['rows'],
  y: number,
  innerW: number,
  ctx: DrawContext,
): number {
  const avatarSize = 42;
  const padY = 8;
  const nameH = 20;
  const sentenceGap = 3;
  const textX = PANEL_PAD_X + avatarSize + 10;
  const textW = innerW - avatarSize - 10;
  const lines = new Graphics();
  root.addChild(lines);
  let rowY = y;
  rows.forEach((row, idx) => {
    const avatar = createPortraitFrame({
      size: avatarSize,
      role: row.role,
      gender: row.gender,
      expression: 'smile',
      portraitTexture: ctx.portraitTexture,
      borderWidth: 1.6,
      borderColor: 0x9a7a48,
    });
    avatar.position.set(PANEL_PAD_X, rowY + padY);
    const name = makeText(characterName(row.role, row.gender), 13.5, ENTERTAINMENT_PALETTE.ivory, { bold: true });
    fitWidth(name, textW);
    placeInRow(name, textX, rowY + padY, nameH);
    root.addChild(avatar, name);

    let textY = rowY + padY + nameH;
    for (const sentence of [row.record, row.hits]) {
      const node = makeWrappedText(sentence, 12, ENTERTAINMENT_PALETTE.ivorySoft, textW);
      node.position.set(textX, textY + sentenceGap);
      root.addChild(node);
      textY += sentenceGap + Math.ceil(node.height);
    }
    rowY = Math.max(textY, rowY + padY + avatarSize) + padY;
    if (idx < rows.length - 1) {
      lines.rect(PANEL_PAD_X, rowY - 1, innerW, 1).fill({ color: 0xc4a166, alpha: 0.14 });
    }
  });
  return rowY;
}

// One gold, dimmer for each lower rank; the digit stays readable on every step.
const RANK_CHIP_FILLS = [0xe8b84f, 0x8f6a30, 0x634a2a, 0x3f2f20];
const DRAW_CHIP_FILL = 0x4f6478;

/** Oldest first, in lines from the left. A draw shows an equals sign on a color of its own. */
function drawRecentRanks(
  root: Container,
  matches: readonly RecentMatch[],
  y: number,
  innerW: number,
): number {
  const size = 24;
  const gap = 5;
  const perLine = Math.max(1, Math.floor((innerW + gap) / (size + gap)));
  const chips = new Graphics();
  root.addChild(chips);
  matches.forEach(({ rank, draw }, idx) => {
    const x = PANEL_PAD_X + (idx % perLine) * (size + gap);
    const chipY = y + 2 + Math.floor(idx / perLine) * (size + gap);
    if (draw) {
      chips.roundRect(x, chipY, size, size, 6).fill({ color: DRAW_CHIP_FILL });
      chips.rect(x + 7, chipY + 8, 10, 2.5).fill({ color: ENTERTAINMENT_PALETTE.ivory });
      chips.rect(x + 7, chipY + 13.5, 10, 2.5).fill({ color: ENTERTAINMENT_PALETTE.ivory });
      return;
    }
    chips.roundRect(x, chipY, size, size, 6)
      .fill({ color: RANK_CHIP_FILLS[Math.min(rank, RANK_CHIP_FILLS.length) - 1] });
    const digit = makeText(String(rank), 13, rank === 1 ? 0x1e1308 : ENTERTAINMENT_PALETTE.ivory, { bold: true });
    digit.position.set(
      Math.round(x + (size - digit.width) * 0.5),
      Math.round(chipY + (size - digit.height) * 0.5),
    );
    root.addChild(digit);
  });
  return y + 2 + Math.ceil(matches.length / perLine) * (size + gap);
}

/** The option name with equally wide cells below it, each a figure above its label. */
function drawVariantRows(
  root: Container,
  rows: Extract<StatsSection, { kind: 'variants' }>['rows'],
  y: number,
  innerW: number,
): number {
  const nameH = 22;
  const valueH = 20;
  const cellGap = 6;
  const cellPad = 4;
  const rowGap = 8;
  const cellFill = new Graphics();
  root.addChild(cellFill);
  let rowY = y;
  rows.forEach((row, idx) => {
    if (idx > 0) rowY += rowGap;
    const name = makeText(row.label, 13, ENTERTAINMENT_PALETTE.ivorySoft, { bold: true });
    fitWidth(name, innerW);
    placeInRow(name, PANEL_PAD_X, rowY, nameH);
    root.addChild(name);

    const cellW = Math.floor((innerW - cellGap * (row.cells.length - 1)) / row.cells.length);
    const textW = cellW - cellPad * 2;
    const labels = row.cells.map((cell) => {
      const label = makeWrappedText(cell.label, 11.5, ENTERTAINMENT_PALETTE.ivorySoft, textW, { align: 'center' });
      fitWidth(label, textW);
      return label;
    });
    const labelH = Math.ceil(Math.max(...labels.map((label) => label.height)));
    const cellH = cellPad * 2 + valueH + labelH;
    const cellY = rowY + nameH + 2;
    row.cells.forEach((cell, cellIdx) => {
      const x = PANEL_PAD_X + cellIdx * (cellW + cellGap);
      cellFill.roundRect(x, cellY, cellW, cellH, 6).fill({ color: 0x140d08, alpha: 0.55 });
      const value = makeText(cell.value, 14, ENTERTAINMENT_PALETTE.ivory, { bold: true });
      fitWidth(value, textW);
      const label = labels[cellIdx];
      placeInRow(value, x + (cellW - value.width) * 0.5, cellY + cellPad, valueH);
      placeInRow(label, x + (cellW - label.width) * 0.5, cellY + cellPad + valueH, labelH);
      root.addChild(value, label);
    });
    rowY = cellY + cellH;
  });
  return rowY;
}

function buildSection(section: StatsSection, w: number, ctx: DrawContext): { node: Container; height: number } {
  const node = new Container();
  node.eventMode = 'none';
  const bg = new Graphics();
  node.addChild(bg);
  const innerW = w - PANEL_PAD_X * 2;

  // A section without a title starts with its rows.
  let top = 8;
  if (section.title) {
    const title = makeText(section.title, 14, ENTERTAINMENT_PALETTE.goldBright, { bold: true });
    fitWidth(title, innerW);
    placeInRow(title, PANEL_PAD_X, 3, PANEL_TITLE_H - 4);
    node.addChild(title);
    top = PANEL_TITLE_H;
  }

  let bottom: number;
  switch (section.kind) {
    case 'bars':
      bottom = drawBarRows(node, section.rows, top, innerW);
      break;
    case 'hand':
      bottom = drawHand(node, section, top, innerW);
      break;
    case 'entries':
      bottom = drawEntryRows(node, section.rows, top, innerW);
      break;
    case 'items':
      bottom = drawItemRows(node, section, top, innerW, ctx);
      break;
    case 'recent':
      bottom = drawRecentRanks(node, section.matches, top, innerW);
      break;
    case 'variants':
      bottom = drawVariantRows(node, section.rows, top, innerW);
      break;
    case 'opponents':
      bottom = drawOpponentRows(node, section.rows, top, innerW, ctx);
      break;
  }
  const height = Math.ceil(bottom + PANEL_BOTTOM);
  drawPanel(bg, w, height);
  return { node, height };
}

/** Fills `content` and returns its height. */
function buildPageContent(
  content: Container,
  page: StatsPageView,
  width: number,
  ctx: DrawContext,
): number {
  const gap = 8;
  const cardH = 58;
  const headline = page.headline ?? [];
  const perRow = width >= 440 ? 4 : 2;
  const cardW = Math.floor((width - gap * (perRow - 1)) / perRow);
  headline.forEach((entry, idx) => {
    const card = buildHeadlineCard(entry, cardW, cardH);
    card.position.set((idx % perRow) * (cardW + gap), 1 + Math.floor(idx / perRow) * (cardH + gap));
    content.addChild(card);
  });
  const sectionsY = 1 + Math.ceil(headline.length / perRow) * (cardH + gap);

  // On wide screens the sections fill two columns, each going below the shorter one.
  const columns = width >= 560 ? 2 : 1;
  const sectionGap = 10;
  const sectionW = Math.floor((width - sectionGap * (columns - 1)) / columns);
  const bottoms = new Array<number>(columns).fill(sectionsY + (headline.length > 0 ? 2 : 0));
  for (const section of page.sections) {
    const column = bottoms.indexOf(Math.min(...bottoms));
    const { node, height } = buildSection(section, sectionW, ctx);
    node.position.set(column * (sectionW + sectionGap), bottoms[column]);
    content.addChild(node);
    bottoms[column] += height + sectionGap;
  }
  return Math.max(...bottoms);
}

function buildEmptyHint(content: Container, width: number, height: number, icon: Texture | undefined): void {
  const iconSize = 64;
  const text = makeText(t('entertainment.stats.empty'), 14, ENTERTAINMENT_PALETTE.ivorySoft, {
    align: 'center',
  });
  fitWidth(text, width - 20);
  const hasIcon = Boolean(icon && !icon.destroyed);
  const blockH = (hasIcon ? iconSize + 12 : 0) + text.height;
  let y = Math.max(8, Math.round((height - blockH) * 0.42));
  if (hasIcon && icon) {
    const iconSpr = new Sprite({ texture: icon, roundPixels: true });
    iconSpr.width = iconSize;
    iconSpr.height = iconSize;
    iconSpr.position.set(Math.round((width - iconSize) * 0.5), y);
    iconSpr.eventMode = 'none';
    content.addChild(iconSpr);
    y += iconSize + 12;
  }
  text.position.set(Math.round((width - text.width) * 0.5), y);
  content.addChild(text);
}

type StatsTab = { label: string; icon?: Texture; active: boolean; onTap: () => void };

type TrayFrame = { x: number; y: number; width: number; height: number };

const TRAY_PAD = 4;

function drawTray(parent: Container, frame: TrayFrame): void {
  const tray = new Graphics();
  tray.roundRect(frame.x, frame.y, frame.width, frame.height, 10)
    .fill({ color: 0x1a130e })
    .stroke({ color: 0x6e5432, width: 1 });
  tray.eventMode = 'none';
  parent.addChild(tray);
}

/** A recessed tray of mutually exclusive buttons, styled as the lobby's option rows. */
function buildTabTray(
  parent: Container,
  opts: TrayFrame & {
    fontSize: number;
    tabs: readonly StatsTab[];
    textures: Texture[];
    markDirty: () => void;
  },
): void {
  const trayPad = TRAY_PAD;
  const tabGap = 4;
  const { tabs } = opts;
  drawTray(parent, opts);

  const tabH = opts.height - trayPad * 2;
  const tabW = Math.floor((opts.width - trayPad * 2 - tabGap * (tabs.length - 1)) / tabs.length);
  const activeTextures = makeButtonTriplet(opts.textures, 'gold', tabW, tabH, 8);
  const idleTextures = makeButtonTriplet(opts.textures, 'walnut', tabW, tabH, 8);
  tabs.forEach((tab, idx) => {
    const btn = createTextureButton({
      width: tabW,
      height: tabH,
      textures: tab.active ? activeTextures : idleTextures,
      label: tab.label,
      labelReserve: 10,
      fontSize: opts.fontSize,
      textColor: tab.active ? TAB_INK_ACTIVE : TAB_INK_IDLE,
      onTap: () => {
        if (!tab.active) tab.onTap();
      },
      markDirty: opts.markDirty,
    });
    btn.position.set(opts.x + trayPad + idx * (tabW + tabGap), opts.y + trayPad);
    parent.addChild(btn);
  });
}

export type EntertainmentStatsHandle = ScrollContainerHandle & {
  /** Present when the modes are a drop-down; disposed and updated with the scroll area. */
  modeSelect?: SelectBoxHandle;
};

/**
 * Opens the dialog in `parent`, which covers the viewport from its origin; the returned scroll area is
 * what the page updates and disposes.
 */
export function buildEntertainmentStatsModal(
  parent: Container,
  opts: DrawContext & {
    viewport: EntertainmentViewport;
    /** Dialog textures; the page releases them once the overlay is cleared. */
    textures: Texture[];
    /** The modes or games; `onSelect` gets the page to keep. */
    tabs: readonly {
      label: string;
      /** Shown when the modes are a drop-down. */
      icon?: Texture;
      active: boolean;
      onSelect: (page: EntertainmentStatsPage) => void;
    }[];
    view: EntertainmentStatsView;
    page: EntertainmentStatsPage;
    onPage: (page: EntertainmentStatsPage) => void;
    initialScroll?: number;
    onScrollChange?: (y: number) => void;
    onModeListOpenChange?: (open: boolean) => void;
    onClose: () => void;
    markDirty: () => void;
  },
): EntertainmentStatsHandle {
  const { width: W, height: H } = opts.viewport;
  const isLandscape = W >= 640 && W > H;
  const statsIcon = opts.uiIcon('statistics');
  const frame = createEntertainmentModal(parent, {
    viewport: opts.viewport,
    textures: opts.textures,
    maxWidth: isLandscape ? 740 : 460,
    maxHeight: isLandscape ? 620 : 700,
    title: t('entertainment.stats.title'),
    titleIcon: statsIcon,
    closeOnScrim: true,
    onClose: opts.onClose,
    markDirty: opts.markDirty,
  });

  const { empty, pages } = opts.view;
  const page = pages.find((item) => item.key === opts.page) ?? pages[0];
  const modeTabs: StatsTab[] = opts.tabs.map((tab) => ({
    label: tab.label,
    icon: tab.icon,
    active: tab.active,
    onTap: () => tab.onSelect(empty ? opts.page : page.key),
  }));
  const pageTabs: StatsTab[] = pages.map((item) => ({
    label: t(`entertainment.stats.pages.${item.key}`),
    active: item === page,
    onTap: () => opts.onPage(item.key),
  }));

  // Modes and pages share one line when the body is wide enough.
  const trayH = 42;
  const pageTrayH = 38;
  const trayGap = 8;
  const { bodyX, bodyY, bodyW } = frame;
  const tray = { textures: opts.textures, markDirty: opts.markDirty };
  let navH = trayH;
  let modeSelect: SelectBoxHandle | undefined;
  if (empty || bodyW < 560) {
    if (modeTabs.length > 2 && bodyW < 560) {
      drawTray(frame.card, { x: bodyX, y: bodyY, width: bodyW, height: trayH });
      const boxW = bodyW - TRAY_PAD * 2;
      const boxH = trayH - TRAY_PAD * 2;
      modeSelect = createSelectBox({
        width: boxW,
        height: boxH,
        textures: makeButtonTriplet(opts.textures, 'walnut', boxW, boxH, 8),
        options: modeTabs.map((tab) => ({
          label: tab.label,
          icon: tab.icon,
          active: tab.active,
          onSelect: tab.onTap,
        })),
        iconSize: 24,
        fontSize: 14.5,
        hitPad: TRAY_PAD + 1,
        listLayer: parent,
        viewport: opts.viewport,
        onOpenChange: opts.onModeListOpenChange,
        markDirty: opts.markDirty,
      });
      modeSelect.root.position.set(bodyX + TRAY_PAD, bodyY + TRAY_PAD);
      frame.card.addChild(modeSelect.root);
    } else {
      buildTabTray(frame.card, { ...tray, x: bodyX, y: bodyY, width: bodyW, height: trayH, fontSize: 14.5, tabs: modeTabs });
    }
    if (!empty) {
      buildTabTray(frame.card, {
        ...tray, x: bodyX, y: bodyY + trayH + 6, width: bodyW, height: pageTrayH, fontSize: 13, tabs: pageTabs,
      });
      navH += 6 + pageTrayH;
    }
  } else {
    const modeW = Math.round((bodyW - trayGap) * 0.4);
    buildTabTray(frame.card, { ...tray, x: bodyX, y: bodyY, width: modeW, height: trayH, fontSize: 14.5, tabs: modeTabs });
    buildTabTray(frame.card, {
      ...tray,
      x: bodyX + modeW + trayGap,
      y: bodyY,
      width: bodyW - modeW - trayGap,
      height: trayH,
      fontSize: 14,
      tabs: pageTabs,
    });
  }

  // The scrollbar runs in the card's side margin, clear of the panels.
  const scrollY = bodyY + navH + 8;
  const scrollH = Math.max(80, frame.bodyH - navH - 8);
  const strokeRoom = 2;
  const scroll = createScrollContainer({
    width: frame.bodyW + strokeRoom + 10,
    height: scrollH,
    initialScroll: opts.initialScroll,
    onScrollChange: opts.onScrollChange,
    markDirty: opts.markDirty,
  });
  scroll.root.position.set(frame.bodyX - strokeRoom, scrollY);
  scroll.content.x = strokeRoom;
  frame.card.addChild(scroll.root);

  if (empty || (!page.headline && page.sections.length === 0)) {
    buildEmptyHint(scroll.content, frame.bodyW, scrollH, statsIcon);
    scroll.setContentHeight(scrollH);
  } else {
    scroll.setContentHeight(buildPageContent(scroll.content, page, frame.bodyW, opts));
  }
  if (!modeSelect) return scroll;
  const select = modeSelect;
  return {
    ...scroll,
    modeSelect: select,
    update: (now) => {
      const listDirty = select.update(now);
      return scroll.update(now) || listDirty;
    },
    dispose: () => {
      select.dispose();
      scroll.dispose();
    },
  };
}

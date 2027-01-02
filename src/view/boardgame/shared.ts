import type {
  BoardGameId,
  BoardGameMatchSnapshot,
  LudoCharacterProfile,
  LudoColor,
  LudoColorIndex,
  LudoExpression,
  LudoPlayerCount,
  boardGameActiveMatch,
} from '../../game/boardgame/index.ts';
import type { SharedThreeHost } from '../../harbor/shared-renderer.ts';
import type { Container, Graphics, Sprite, Texture } from '../../gl-ui/index.ts';
import type { BoardGameSfxKind } from '../../platform/farm-audio.ts';
import type { OccupiedRect } from '../cloud-save-indicator.ts';
import type { LobbyOptionChoice } from '../entertainment-lobby.ts';
import type { EntertainmentResultRankEntry } from '../entertainment-result-stage.ts';
import type { createMatchActionQueue, createPlayerPortraits } from '../entertainment-session.ts';
import type { EntertainmentStatsPage } from '../entertainment-stats.ts';
import type { ButtonTexTriplet, OverlayHandle, TextureButtonKind } from '../entertainment-ui.ts';

// What the board game club shell and the tables of its games share: state, services and look.

export type BoardGameClubViewport = {
  width: number;
  height: number;
  inset: { top: number; bottom: number; left: number; right: number };
};

export type BoardGameClubOptions = {
  host?: SharedThreeHost;
  uiCanvas?: HTMLCanvasElement;
  getWorld: () => any;
  dispatchAction?: (name: string, ...args: any[]) => Promise<any>;
  markDirty: () => void;
  onExit: () => void;
  onOverlayChange?: (open: boolean) => void;
  playSfx?: (kind: BoardGameSfxKind) => void;
  uiIcon: (id: string) => Texture | undefined;
  cachedTexture: (path: string) => Texture | undefined;
  loadTexture: (path: string) => Promise<Texture | undefined>;
  portraitTexture: (role: string, gender: string, expression: string) => Texture | undefined;
  fullPortraitTexture?: (role: string, gender: string) => Texture | undefined;
  fullPortraitFailed?: (role: string, gender: string) => boolean;
  prewarmPortraits?: (opponents: readonly { role: string; gender: string }[]) => void;
  initialViewport: BoardGameClubViewport;
};

export const ART_DICE_PAD = 'art/boardgame/dice-pad.webp';

export type TeamVisualStyle = {
  readonly main: number;
  readonly light: number;
  readonly dark: number;
  readonly labelKey: string;
  /** A light rim outside `main`, for a color that sinks into the table. */
  readonly outline?: number;
};

/** What the shared parts read of a seat or a ranking entry of any game. */
export type BoardGameSeat = {
  readonly seat: number;
  readonly isHuman: boolean;
  readonly profile?: LudoCharacterProfile;
  /** Only the games played in the four team colors have these. */
  readonly color?: LudoColor;
  readonly colorIndex?: LudoColorIndex;
};

/** A short line below the name of a seat; `dot` puts a piece of that color before it. */
export type BoardGameSeatNote = { readonly text: string; readonly dot?: TeamVisualStyle };

export const TEAM_STYLES: readonly TeamVisualStyle[] = [
  { main: 0xd94038, light: 0xff7b73, dark: 0x871d18, labelKey: 'boardgame.lobby.seatRed' },
  { main: 0xd99b18, light: 0xffd764, dark: 0x8a5e08, labelKey: 'boardgame.lobby.seatYellow' },
  { main: 0x2f80d8, light: 0x70b4ff, dark: 0x194b87, labelKey: 'boardgame.lobby.seatBlue' },
  { main: 0x2a944e, light: 0x62d688, dark: 0x16592d, labelKey: 'boardgame.lobby.seatGreen' },
];

export const COLOR_TO_INDEX: Record<LudoColor, LudoColorIndex> = {
  red: 0,
  yellow: 1,
  blue: 2,
  green: 3,
};

export const BG_PALETTE = {
  goldBright: 0xffe48f,
  goldWarm: 0xf2c65a,
  goldMuted: 0x8c6c3c,
  bronzeLine: 0xc4a166,
  inkGoldBtn: 0x1e1308,
  ivory: 0xf7ebd6,
  ivoryBright: 0xfff8ec,
  ivorySoft: 0xdfd0b8,
  mutedText: 0xa6947c,
  plateBg: 0x2b221a,
  nameplateBg: 0x120b06,
  bubbleBg: 0xfff8ea,
  bubbleBorder: 0xb08746,
  bubbleInk: 0x291c0e,
} as const;

// ── Internal state types ─────────────────────────────────────────────────────

export type OverlayState =
  | null
  | { kind: 'opponentPicker'; slotIndex: number }
  | { kind: 'rules' }
  | { kind: 'stats'; tab: BoardGameId; page: EntertainmentStatsPage }
  | { kind: 'quitConfirm' }
  | { kind: 'finalResult' };

export type SpeechBubbleState = {
  seat: number;
  text: string;
  expiresAt: number;
  lastTickAt?: number;
  alpha: number;
};

export type OpeningAnimState = {
  startedAt: number;
  durationMs: number;
  scrim: Graphics;
  bandBg: Graphics;
  topLine: Graphics;
  botLine: Graphics;
  sheenSpr: Sprite | null;
  sheenStartX: number;
  sheenEndX: number;
  titleContainer: Container;
  subContainer: Container;
  subBaseY: number;
};

/** What the banner after the last move shows; `winner` is null in a draw. */
export type VictoryCue = {
  titleKey: string;
  winner: { seat: number; style: TeamVisualStyle; name: string } | null;
};

export type VictoryCueState = VictoryCue & {
  startedAt: number;
  durationMs: number;
  lastTickAt: number;
  bannerRoot: Container;
  bannerBaseY: number;
  sheenSpr: Sprite | null;
  sheenStartX: number;
  sheenEndX: number;
};

export type BoardGameLobbyOption = {
  label: string;
  choices: readonly [LobbyOptionChoice, LobbyOptionChoice];
};

/** Style or skill badge shown under an opponent's name in the lobby and opponent picker. */
export type BoardGameOpponentPill = {
  readonly label: string;
  readonly color: number;
};

export type BoardGameRules = {
  titleKey: string;
  sections: ReadonlyArray<{ num: string; titleKey: string; bodyKey: string; color: number }>;
};

export type BoardGameFinalResult = {
  /** Replaces the usual title of the final result. */
  title?: string;
  /** Backdrop of the game's own; the shared settlement board when left out. */
  backdropPath?: string;
  subtitle: string;
  isTwoPlayer: boolean;
  entries: EntertainmentResultRankEntry[];
  /** Null in a draw. */
  champInfo: {
    name: string;
    isHuman: boolean;
    profile?: LudoCharacterProfile;
    rankLabel: string;
    quote: string | null;
  } | null;
};

/** The part of a 3D board scene the shared table code drives. */
export type BoardGameBoard = {
  resize(viewport: {
    width: number;
    height: number;
    topReserved: number;
    bottomReserved: number;
    leftInset: number;
    rightInset: number;
  }): void;
  /** `idlePaused` freezes only the breathing glows. */
  update(now: number, idlePaused?: boolean): boolean;
  render(): void;
  startOpeningAnimation(speedMultiplier: 1 | 2): void;
  stopOpeningAnimation(): void;
  stopVictoryCelebration(): void;
  releaseBackgroundResources(): void;
};

/** A match created or read back, not yet on the table; the match on show stays until `enter`. */
export type ReadyBoardGameMatch = { enter(isFreshStart: boolean): void };

export type PreparedBoardGameMatch = {
  /** The payload of the `startBoardGameMatch` action. */
  config(): unknown;
  create(): ReadyBoardGameMatch;
};

/**
 * One game of the club. The shell calls the per-match members only on the table holding the match;
 * `clear`, `reset`, `hide` and `dispose` members and the optional controls run on every table.
 */
export type BoardGameTable = {
  readonly gameId: BoardGameId;
  readonly rules: BoardGameRules;
  readonly quitConfirmBodyKey: string;

  // Lobby
  /** Seats of a match started now, the player included. */
  lobbySeats(): LudoPlayerCount;
  lobbyOptions(applySetting: (change: () => void) => void): BoardGameLobbyOption[];
  /** Avatar border of an opponent in the lobby; the team color of the seat when left out. */
  lobbySeatStyle?(seat: number): TeamVisualStyle;
  /** Optional style/skill badges shown on lobby opponent cards and the opponent picker. */
  lobbyOpponentPills?(profile: LudoCharacterProfile): readonly BoardGameOpponentPill[];

  // Match
  prepareMatch(opponents: LudoCharacterProfile[], seed: number): PreparedBoardGameMatch;
  /** Null when the saved match belongs to another game. Throws on an unreadable snapshot. */
  loadMatch(active: ReturnType<typeof boardGameActiveMatch>): ReadyBoardGameMatch | null;
  clearMatch(): void;
  getSnapshot(): BoardGameMatchSnapshot;
  seatName(seat: number): string | null;
  /** Drops the animation, pending events and pickers of the previous match. */
  resetRuntime(): void;
  /** False while a dice or piece animation plays. */
  isIdle(): boolean;
  finalResult(): BoardGameFinalResult;

  // Board
  /** Null until the first match opens. */
  board(): BoardGameBoard | null;
  /** Space the board leaves free at the bottom in landscape, above the safe area. */
  landscapeBottomReserve(shortL: boolean): number;
  /** Custom top/bottom 3D reserves in portrait, when avatars sit inside the board's corners. */
  portraitViewportReserve?(metrics: BoardGameLayoutMetrics): { topReserved: number; bottomReserved: number };
  /** The seat plates carry a note, so the board leaves room for one more line in portrait. */
  readonly hasSeatNotes?: boolean;
  hideBoard(): void;
  disposeBoard(): void;

  // Presentation
  openingTitle(): string;
  openingSubtitle(): string;
  onOpeningFinished(now: number): void;
  clearPresentation(): void;

  // Screen and turn loop
  buildScreen(): void;
  /** Turn loop of one frame; returns whether the UI canvas changed. */
  update(now: number): boolean;
  onSpaceKey(ev: KeyboardEvent, now: number): void;
  /** Runs before the controls sync, with `club.autoPlay` already switched. */
  onAutoPlayChange?(): void;
  /** Resumes the turn after the switch; called only while the table is idle. */
  continueAfterAutoPlay(now: number): void;

  // Extra controls and hooks of a single game
  /** Closes a picker open over the table; returns whether there was one. */
  closePicker?(): boolean;
  ensureControls?(): void;
  /** Also runs while another game holds the table, to hide this game's controls. */
  syncControls?(metrics: BoardGameLayoutMetrics): void;
  hideControls?(): void;
  resetControlsPointerState?(): void;
  disposeControls?(): void;
  onSpeechesExpired?(): void;
  onPlayerAppearanceChange?(world: any): void;
};

export type BoardGameLayoutMetrics = {
  W: number;
  H: number;
  inset: BoardGameClubViewport['inset'];
  usableW: number;
  usableH: number;
  isLandscape: boolean;
  uiScale: number;
  sc: (v: number) => number;
  fs: (v: number) => number;
};

/**
 * State and services shared by the shell and the tables. Members without `readonly` are reassigned
 * while the page runs: read them through `club` every time, never destructure them.
 */
export type BoardGameClub = {
  readonly opts: BoardGameClubOptions;
  readonly tables: BoardGameTable[];
  /** The table holding the match on show; null in the lobby. */
  activeTable: BoardGameTable | null;
  disposed: boolean;
  viewport: BoardGameClubViewport;

  selectedGame: BoardGameId;
  playerCount: LudoPlayerCount;
  screen: 'lobby' | 'table';
  overlay: OverlayState;
  pendingMatchAction: boolean;

  // Table runtime
  speedMultiplier: 1 | 2;
  autoPlay: boolean;
  nextStepAt: number;
  /** Speech bubbles as last laid out, which the head callout keeps clear of. */
  tableBubbleRects: Array<{ seat: number; x: number; y: number; w: number; h: number }>;
  lastTableSeat0Bounds: { x: number; y: number; w: number; h: number } | null;
  lastTableSeat3Bounds: { x: number; y: number; w: number; h: number } | null;
  /** The seat plates, the dice pad and the item cards of the table, whether or not they take taps now. */
  readonly tableRects: OccupiedRect[];
  readonly seatExpressions: Map<number, LudoExpression>;
  readonly activeSpeeches: Map<number, SpeechBubbleState>;
  readonly activeSpeechNodes: Map<number, Container>;

  // Presentation
  openingAnim: OpeningAnimState | null;
  victoryCue: VictoryCueState | null;
  finalResultHandle: OverlayHandle | null;
  finalResultAnimStartAt: number;
  finalResultAnimSkipped: boolean;
  readonly finalResultRevealedRanks: Set<number>;
  /** Active seat golden breathing ring + clickable dice pad aura. */
  pulseNodes: Graphics[];
  pulseFps: number;

  // Layers and texture buckets
  readonly screenLayer: Container;
  readonly presentationLayer: Container;
  readonly tableControlsLayer: Container;
  readonly lobbyDynamicTextures: Texture[];
  readonly presentationDynamicTextures: Texture[];

  // Services
  readonly playerPortraits: ReturnType<typeof createPlayerPortraits>;
  readonly matchQueue: ReturnType<typeof createMatchActionQueue<BoardGameMatchSnapshot>>;
  readonly getArtTexture: (path: string) => Texture | undefined;
  /** Downloads artwork for `getArtTexture`; the page rebuilds as each image arrives. */
  readonly ensureArtTextures: (paths: readonly string[]) => void;
  readonly makeBtnTriplet: (
    bucket: Texture[],
    kind: TextureButtonKind,
    w: number,
    h: number,
    r: number,
    withDisabled?: boolean,
  ) => ButtonTexTriplet;
  readonly newPulseAlpha: () => number;
  readonly hasActiveMatch: () => boolean;
  readonly isMatchEnded: () => boolean;
  readonly queueSave: (snapshot: BoardGameMatchSnapshot, allowAfterDispose?: boolean) => void;
  readonly flushBeforeExit: () => void;
  readonly openOverlay: (next: Exclude<OverlayState, null>) => void;
  readonly syncTableControls: () => void;
  readonly rebuildScreen: () => void;
  readonly rebuildOverlay: () => void;
  /** Makes `table` the one holding the match and clears the match of every other table. */
  readonly activateTable: (table: BoardGameTable) => void;
  readonly hideOtherBoards: (table: BoardGameTable) => void;
  readonly resetTableRuntimeState: () => void;
  readonly prewarmMatchPortraits: (
    seats: readonly { isHuman: boolean; profile?: LudoCharacterProfile }[] | null,
  ) => void;
  /**
   * Puts the opponents of the match first in the lobby. `keepRest` keeps the other ones chosen there,
   * for a game with fewer seats than the club offers.
   */
  readonly syncSelectedOpponentsFromSeats: (
    seats: readonly { profile?: LudoCharacterProfile }[],
    keepRest?: boolean,
  ) => void;
};

// ── Small pure helpers ───────────────────────────────────────────────────────

export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function teamStyleOf(colorIndex: LudoColorIndex): TeamVisualStyle {
  return TEAM_STYLES[colorIndex] ?? TEAM_STYLES[0];
}

export function teamStyleByColor(color: LudoColor): TeamVisualStyle {
  return TEAM_STYLES[COLOR_TO_INDEX[color]] ?? TEAM_STYLES[0];
}

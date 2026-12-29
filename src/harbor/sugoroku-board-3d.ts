import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { persistentContext2D } from '../gl-ui/index.ts';
import type { SharedThreeHost } from './shared-renderer.ts';
import {
  graphicsProfile,
  onGraphicsChange,
  type GraphicsProfile,
} from '../platform/graphics.ts';
import { canvasPresented } from '../platform/canvas-cover.ts';
import { loadTexture } from './asset-texture.ts';
import { IdlePulse } from './idle-pulse.ts';
import { brickPlastic } from './bricks.ts';
import { createSkinnedFigure, type SkinnedFigure } from './citizens.ts';
import { figure } from './figures/index.ts';
import {
  buildManorOwnerParts,
  type ManorOwner3DAppearance,
} from './figures/manor-owner/index.ts';
import { defaultManorAppearance } from '../game/manor-profile.ts';
import type {
  LudoBoard3DAnchor,
  LudoBoard3DAnchors,
  LudoBoard3DViewport,
} from './ludo-board-3d.ts';
import {
  SUGOROKU_BOARD_HALF_X,
  SUGOROKU_BOARD_HALF_Z,
  getSugorokuBoard,
} from '../game/boardgame/sugoroku-board.ts';
import type {
  LudoColorIndex,
  LudoPlayerCount,
  SugorokuCourseLength,
  SugorokuItemId,
  SugorokuMatchSnapshot,
  SugorokuSeatState,
  SugorokuStepAnimation,
  SugorokuSurpriseEventId,
  SugorokuTileKind,
  SugorokuTileSpec,
} from '../game/boardgame/types.ts';

export type SugorokuBoard3DSfxCallback = (
  kind:
    | 'step'
    | 'sugorokuBoost'
    | 'sugorokuSlip'
    | 'sugorokuSwap'
    | 'sugorokuShield'
    | 'sugorokuItem'
    | 'sugorokuRest'
    | 'sugorokuEvent',
) => void;

export type SugorokuStepSequenceContext = {
  readonly surpriseEvent?: SugorokuSurpriseEventId;
  readonly usedItem?: SugorokuItemId;
};

export type SugorokuActiveCalloutAnchor = {
  /** -1 表示 startItemShowcase；>= 0 表示 startStepSequence 传入的原始 steps 数组下标 */
  readonly stepIndex: number;
  /** 由当前实时特写 camera 投影到屏幕的 CSS 像素坐标（位于焦点 3D 小人头顶正上方） */
  readonly x: number;
  readonly y: number;
  /** 标牌淡入/停顿/淡出不透明度 [0..1] */
  readonly alpha: number;
  /** 标牌弹性弹出缩放（easeOutBack 0.72 -> 1.05 -> 1.0） */
  readonly scale: number;
  /** 与当前道具/效果匹配的主强调色（供 UI 描边与光点着色） */
  readonly accentColor: number;
};

// ── Board & Tray Architectural Constants (world units, deck at y = 0) ────────

const DECK_HALF_X = SUGOROKU_BOARD_HALF_X; // 6.8
const DECK_HALF_Z = SUGOROKU_BOARD_HALF_Z; // 5.4
const DECK_W = DECK_HALF_X * 2; // 13.6
const DECK_D = DECK_HALF_Z * 2; // 10.8

const FRAME_WIDTH = 0.72;
const FRAME_OUTER_HALF_X = DECK_HALF_X + FRAME_WIDTH; // 7.52
const FRAME_OUTER_HALF_Z = DECK_HALF_Z + FRAME_WIDTH; // 6.12
const FRAME_TOP_Y = 0.24;
const TABLE_Y = -0.34;
const SURROUND_SIZE = 96.0;

// Front-integrated green-baize brass-trimmed dice tray (strictly outside board tiles)
const TRAY_OUTER_HALF_X = 1.82;
const TRAY_BACK_Z = DECK_HALF_Z; // 5.40
const TRAY_FRONT_Z = 7.06;
const TRAY_CENTER_Z = (TRAY_BACK_Z + TRAY_FRONT_Z) * 0.5; // 6.23
const TRAY_FELT_HALF_X = 1.54;
const TRAY_FELT_HALF_Z = 0.62;
const TRAY_FELT_Y = 0.15;
const TRAY_RIM_TOP_Y = 0.30;

// 3D Dice dimensions (dual dice sit side-by-side at x = ±0.62; single die at x = 0)
const DIE_SIZE = 0.72;
const DIE_HALF = DIE_SIZE * 0.5; // 0.36
const DIE_REST_Y = TRAY_FELT_Y + DIE_HALF + 0.008; // 0.518
const DUAL_DIE_OFFSET_X = 0.62;

// Tile heights (all layered surfaces strictly separated by >= 0.02, zero Z-fighting)
const BOARD_TEX_SIZE = 2048;
const NORMAL_TILE_H = 0.105;
const SPECIAL_TILE_H = 0.132;
const START_TILE_H = 0.140;
const GOAL_TILE_H = 0.175;

// Pawn pedestal dimensions (outer gold rim h=0.07 + raised team disc h=0.022 => top at 0.092)
const PEDESTAL_OUTER_R = 0.36;
const PEDESTAL_OUTER_H = 0.070;
const PEDESTAL_INNER_R = 0.305;
const PEDESTAL_INNER_H = 0.022;
const PEDESTAL_TOP_Y = PEDESTAL_OUTER_H + PEDESTAL_INNER_H; // 0.092
// Invisible pick volume around a pawn: pedestal plus minifigure, with a touch margin
const PAWN_HIT_R = 0.44;
const PAWN_HIT_H = 1.4;

// Effect pools
const MAX_SEATS = 4;
const TRAIL_ORB_COUNT = 12;
const EFFECT_RING_POOL_SIZE = 8;
const CONFETTI_COUNT = 10;
const TAU = Math.PI * 2;

const INDICATOR_OUTLINE_COLOR = 0x111111;
const ACTIVE_GOLD_COLOR = 0xffd54a;
const DICE_HALO_GOLD_COLOR = 0xffcf40;
const DICE_PULSE_COLOR = 0xf59e0b;
const BOOST_TRAIL_COLOR = 0xffd54a;
const ROCKET_FLAME_COLOR = 0xff8c1a;
const SLIP_RING_COLOR = 0xf97316;
const SWAP_RING_COLOR = 0xc084fc;
const SWAP_CORAL_COLOR = 0xff8a5b;
const SHIELD_RING_COLOR = 0x38e8ff;
const ITEM_RING_COLOR = 0xffd54a;
const REST_RING_COLOR = 0xc4b5fd;
const BONUS_RING_COLOR = 0x38bdf8;
const EVENT_PARTY_RING_COLOR = 0xec4899;
const VICTORY_GOLD_COLOR = 0xffd54a;

const CONFETTI_COLORS: readonly number[] = [
  0xff4d6d,
  0xffd166,
  0x38bdf8,
  0x34d399,
  0xc084fc,
  0xfb923c,
];
const RAINBOW_COLORS: readonly number[] = [
  0xef4444,
  0xf97316,
  0xfacc15,
  0x22c55e,
  0x3b82f6,
];
const BALLOON_COLORS: readonly number[] = [
  0xff5252,
  0xffca28,
  0x38bdf8,
  0x4ade80,
];
const SLEEP_Z_COLORS: readonly number[] = [0xd8f1ff, 0xedf8ff, 0xfff5db];
const SLEEP_Z_OUTLINE_COLOR = 0x1b263b;
const SLEEP_Z_STATIC_CYCLES: readonly number[] = [0.22, 0.50, 0.78];

// ── Palettes ─────────────────────────────────────────────────────────────────

type TeamPalette = {
  readonly primary: number;
  readonly light: number;
  readonly dark: number;
  readonly glow: number;
};

const TEAM_PALETTES: readonly TeamPalette[] = [
  // 0: Red (bottom-left / human)
  { primary: 0xe23d35, light: 0xf6726a, dark: 0xa22019, glow: 0xff6258 },
  // 1: Yellow (top-left)
  { primary: 0xf4bc1e, light: 0xffdc64, dark: 0xb68008, glow: 0xffc820 },
  // 2: Blue (top-right)
  { primary: 0x2b82de, light: 0x66b2ff, dark: 0x19539a, glow: 0x54a8ff },
  // 3: Green (bottom-right)
  { primary: 0x2aa855, light: 0x60dc88, dark: 0x197038, glow: 0x4be07d },
];

type NormalMacaronStyle = {
  readonly topLight: string;
  readonly topDark: string;
  readonly rim: string;
  readonly sideHex: number;
  readonly badgeBg: string;
  readonly badgeText: string;
};

const NORMAL_MACARON_PALETTE: readonly NormalMacaronStyle[] = [
  { topLight: '#fffdf4', topDark: '#fbecc8', rim: '#e0be74', sideHex: 0xc8a45c, badgeBg: '#f4dfae', badgeText: '#7c5818' },
  { topLight: '#f3fdf7', topDark: '#d6f5e3', rim: '#78cc99', sideHex: 0x56a876, badgeBg: '#bdecd0', badgeText: '#1e693c' },
  { topLight: '#fff8f1', topDark: '#fde2c9', rim: '#e7a46e', sideHex: 0xc98450, badgeBg: '#fbd0a9', badgeText: '#874516' },
  { topLight: '#fefdf0', topDark: '#faf1bd', rim: '#dec65b', sideHex: 0xbfa53e, badgeBg: '#f5e48d', badgeText: '#755e0d' },
  { topLight: '#f2f9ff', topDark: '#d6ecff', rim: '#7ab7eb', sideHex: 0x5792c7, badgeBg: '#bddfff', badgeText: '#1a568a' },
  { topLight: '#fff5f9', topDark: '#fcdce8', rim: '#e493b3', sideHex: 0xc27191, badgeBg: '#f7c1d6', badgeText: '#842b52' },
];

const SPECIAL_SIDE_COLORS: Record<Exclude<SugorokuTileKind, 'normal'>, number> = {
  start: 0xc8352e,
  goal: 0xc78912,
  boost: 0x16803d,
  slip: 0xc2410c,
  bonus: 0x0369a1,
  rest: 0x7e22ce,
  event: 0xbe185d,
  item: 0x0284c7,
};

// Same-tile anti-clipping offsets (1 / 2 / 3-4 pawns)
const CROWD_OFFSETS_2: readonly (readonly [number, number])[] = [
  [-0.32, -0.16],
  [0.32, 0.16],
];
const CROWD_OFFSETS_4: readonly (readonly [number, number])[] = [
  [-0.32, -0.28],
  [0.32, -0.28],
  [-0.32, 0.28],
  [0.32, 0.28],
];

// Camera center & anchors
const CAMERA_LOOK_Z = 0.42;

const LANDSCAPE_COLOR_ANCHORS: readonly T.Vector3[] = [
  new T.Vector3(-8.30, 0.40, 4.60),  // 0: Red (BL)
  new T.Vector3(-8.30, 0.40, -4.60), // 1: Yellow (TL)
  new T.Vector3(8.30, 0.40, -4.60),  // 2: Blue (TR)
  new T.Vector3(8.30, 0.40, 4.60),   // 3: Green (BR)
];

const PORTRAIT_COLOR_ANCHORS: readonly T.Vector3[] = [
  new T.Vector3(-4.90, 0.40, 7.65),  // 0: Red (BL)
  new T.Vector3(-4.90, 0.40, -6.95), // 1: Yellow (TL)
  new T.Vector3(4.90, 0.40, -6.95),  // 2: Blue (TR)
  new T.Vector3(4.90, 0.40, 7.65),   // 3: Green (BR)
];

const ANCHOR_CENTER = new T.Vector3(0, 0.35, 0.0);

const LANDSCAPE_FIT_POINTS: readonly T.Vector3[] = [
  new T.Vector3(-FRAME_OUTER_HALF_X, FRAME_TOP_Y, -FRAME_OUTER_HALF_Z),
  new T.Vector3(FRAME_OUTER_HALF_X, FRAME_TOP_Y, -FRAME_OUTER_HALF_Z),
  new T.Vector3(-FRAME_OUTER_HALF_X, FRAME_TOP_Y, FRAME_OUTER_HALF_Z),
  new T.Vector3(FRAME_OUTER_HALF_X, FRAME_TOP_Y, FRAME_OUTER_HALF_Z),
  new T.Vector3(-TRAY_OUTER_HALF_X, TRAY_RIM_TOP_Y + 0.15, TRAY_FRONT_Z + 0.1),
  new T.Vector3(TRAY_OUTER_HALF_X, TRAY_RIM_TOP_Y + 0.15, TRAY_FRONT_Z + 0.1),
  new T.Vector3(-5.8, 1.65, -4.5),
  new T.Vector3(5.8, 1.65, -4.5),
  new T.Vector3(-5.8, 1.45, 4.5),
  new T.Vector3(5.8, 1.45, 4.5),
  new T.Vector3(0, 2.0, CAMERA_LOOK_Z),
];

const PORTRAIT_FIT_POINTS: readonly T.Vector3[] = [
  new T.Vector3(-FRAME_OUTER_HALF_X, FRAME_TOP_Y, -FRAME_OUTER_HALF_Z),
  new T.Vector3(FRAME_OUTER_HALF_X, FRAME_TOP_Y, -FRAME_OUTER_HALF_Z),
  new T.Vector3(-FRAME_OUTER_HALF_X, FRAME_TOP_Y, FRAME_OUTER_HALF_Z),
  new T.Vector3(FRAME_OUTER_HALF_X, FRAME_TOP_Y, FRAME_OUTER_HALF_Z),
  new T.Vector3(-TRAY_OUTER_HALF_X, TRAY_RIM_TOP_Y + 0.15, TRAY_FRONT_Z + 0.1),
  new T.Vector3(TRAY_OUTER_HALF_X, TRAY_RIM_TOP_Y + 0.15, TRAY_FRONT_Z + 0.1),
  new T.Vector3(-5.6, 1.55, -4.5),
  new T.Vector3(5.6, 1.55, -4.5),
  new T.Vector3(0, 1.85, CAMERA_LOOK_Z),
];

const AXIS_X = new T.Vector3(1, 0, 0);
const AXIS_Y = new T.Vector3(0, 1, 0);
const AXIS_Z = new T.Vector3(0, 0, 1);

// ── Internal Types ───────────────────────────────────────────────────────────

type SeatPawnSlot = {
  readonly seatIndex: number;
  readonly root: T.Group;
  readonly shadow: T.Mesh;
  readonly activeOutlineRing: T.Mesh;
  readonly activeOutlineMat: T.MeshBasicMaterial;
  readonly activeRing: T.Mesh;
  readonly activeRingMat: T.MeshBasicMaterial;
  readonly pedestalGroup: T.Group;
  readonly pedestalTeamMesh: T.Mesh;
  readonly hitMesh: T.Mesh;
  readonly figureHolder: T.Group;
  readonly shieldGroup: T.Group;
  readonly shieldRingA: T.Mesh;
  readonly shieldRingB: T.Mesh;
  readonly shieldMatA: T.MeshBasicMaterial;
  readonly shieldMatB: T.MeshBasicMaterial;
  readonly restGroup: T.Group;
  readonly restGlyphs: T.Group[];
  readonly restMats: T.MeshBasicMaterial[];
  readonly restOutlineMats: T.MeshBasicMaterial[];
  rigged: SkinnedFigure | null;
  rigKey: string;
  colorIndex: LudoColorIndex;
  visible: boolean;
  shielded: boolean;
  skipTurns: number;
  isActiveTurn: boolean;
  restX: number;
  restY: number;
  restZ: number;
  restYaw: number;
  figureScale: number;
  pedestalScale: number;
  walkStride: number;
};

type SingleDieUnit = {
  readonly group: T.Group;
  readonly body: T.Group;
  readonly shadow: T.Mesh;
  restX: number;
  restYaw: number;
  face: number;
  startX: number;
  startZ: number;
  startQuat: T.Quaternion;
  endQuat: T.Quaternion;
  spinAxis: T.Vector3;
  spinRadians: number;
};

type DiceRollAnim = {
  active: boolean;
  startTime: number;
  durationMs: number;
  diceCount: 1 | 2;
  colorIndex: LudoColorIndex;
  impactFired: boolean;
};

type EffectRing = {
  readonly mesh: T.Mesh;
  readonly mat: T.MeshBasicMaterial;
  readonly outlineMat: T.MeshBasicMaterial;
  active: boolean;
  startMs: number;
  durationMs: number;
  baseScale: number;
  expandScale: number;
};

type VictoryRing = {
  readonly mesh: T.Mesh;
  readonly mat: T.MeshBasicMaterial;
  readonly outlineMat: T.MeshBasicMaterial;
};

type CompiledStep =
  | {
      readonly kind: 'walk';
      readonly origStepIndex: number;
      readonly seat: number;
      readonly fromTiles: readonly number[];
      readonly toTiles: readonly number[];
      readonly bounced: boolean;
      readonly hopMs: number;
      readonly startMs: number;
      readonly endMs: number;
      lastHopFired: number;
      startCaptured: boolean;
      startX: number;
      startZ: number;
      startPedestalScale: number;
      startFigureScale: number;
      finished: boolean;
    }
  | {
      readonly kind: 'boost';
      readonly origStepIndex: number;
      readonly seat: number;
      readonly fromTile: number;
      readonly toTile: number;
      readonly reason: 'tile' | 'rocket' | 'bumpBoost' | 'event' | 'fullHandBonus';
      readonly startMs: number;
      readonly cueMs: number;
      readonly calloutAppearMs: number;
      readonly actionDurMs: number;
      readonly endMs: number;
      started: boolean;
      finished: boolean;
      sonicFired: number;
    }
  | {
      readonly kind: 'balloonGroup';
      readonly origStepIndex: number;
      readonly moves: readonly { seat: number; fromTile: number; toTile: number }[];
      readonly startMs: number;
      readonly cueMs: number;
      readonly calloutAppearMs: number;
      readonly actionDurMs: number;
      readonly endMs: number;
      started: boolean;
      finished: boolean;
    }
  | {
      readonly kind: 'slip';
      readonly origStepIndex: number;
      readonly seat: number;
      readonly fromTile: number;
      readonly toTile: number;
      readonly reason: 'tile' | 'banana' | 'event';
      readonly startMs: number;
      readonly cueMs: number;
      readonly calloutAppearMs: number;
      readonly actionDurMs: number;
      readonly endMs: number;
      started: boolean;
      finished: boolean;
      shakeFired: boolean;
    }
  | {
      readonly kind: 'swap';
      readonly origStepIndex: number;
      readonly moves: readonly { seat: number; fromTile: number; toTile: number }[];
      readonly reason: 'item' | 'randomSwap' | 'bigWindRotate';
      readonly startMs: number;
      readonly cueMs: number;
      readonly calloutAppearMs: number;
      readonly actionDurMs: number;
      readonly endMs: number;
      started: boolean;
      finished: boolean;
    }
  | {
      readonly kind: 'shieldBlock' | 'gainItem' | 'restSet' | 'bonusRoll';
      readonly origStepIndex: number;
      readonly seat: number;
      readonly startMs: number;
      readonly cueMs: number;
      readonly calloutAppearMs: number;
      readonly actionDurMs: number;
      readonly endMs: number;
      started: boolean;
      popBurstFired: boolean;
    };

type StepSequenceAnim = {
  active: boolean;
  startTime: number;
  totalMs: number;
  speedMultiplier: number;
  steps: CompiledStep[];
  onStepSfx: SugorokuBoard3DSfxCallback | null;
  context: SugorokuStepSequenceContext | null;
  eventBurstFired: boolean;
  lastFrameNow: number;
};

type ItemShowcaseAnim = {
  active: boolean;
  startTime: number;
  cueMs: number;
  calloutAppearMs: number;
  actionDurMs: number;
  durationMs: number;
  speedMultiplier: number;
  seat: number;
  item: SugorokuItemId;
  onStepSfx: SugorokuBoard3DSfxCallback | null;
  started: boolean;
  trayPulseFired: boolean;
  signalFired: number;
};

type FocusCameraState = {
  active: boolean;
  rawBlend: number;
  holdUntilMs: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  smoothX: number;
  smoothY: number;
  smoothZ: number;
  distance: number;
  smoothDist: number;
  pitchDeg: number;
  orbitAmpRad: number;
  orbitPhase: number;
  shakeStartMs: number;
  shakeDurMs: number;
  lastNow: number;
  speedMultiplier: number;
};

type ConfettiParticle = {
  readonly mesh: T.Mesh;
  active: boolean;
  startMs: number;
  durationMs: number;
  originX: number;
  originY: number;
  originZ: number;
  vx: number;
  vy: number;
  vz: number;
  spinX: number;
  spinY: number;
  spinZ: number;
};

type SwapMagicRing = {
  readonly group: T.Group;
  readonly outer: T.Mesh;
  readonly inner: T.Mesh;
  readonly outerMat: T.MeshBasicMaterial;
  readonly innerMat: T.MeshBasicMaterial;
};

type OpeningAnimState = {
  active: boolean;
  startTime: number;
  totalMs: number;
  speedMultiplier: number;
  pawnIntervalMs: number;
  pawnDropMs: number;
  diceDelayMs: number;
  diceDropMs: number;
  dicePulseFired: boolean;
};

type VictoryAnimState = {
  active: boolean;
  startTime: number;
  winnerSeat: number;
  winnerColorIndex: LudoColorIndex;
  speedMultiplier: number;
  cycleMs: number;
  /** Pulse rate 0 only: the static final frame is applied, so nothing moves until a redraw is forced. */
  settled: boolean;
};

// ── Math & Geometry Helpers ──────────────────────────────────────────────────

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function easeOutBack(t: number, overshoot = 1.9): number {
  const k = clamp(t, 0, 1);
  const c3 = overshoot + 1;
  const x = k - 1;
  return 1 + c3 * x * x * x + overshoot * x * x;
}

function computeCalloutEnvelope(
  localElapsed: number,
  cueMs: number,
  actionDurMs: number,
  calloutAppearMs: number,
  speedMultiplier: number,
): { alpha: number; scale: number } {
  if (localElapsed < calloutAppearMs) {
    return { alpha: 0, scale: 0.72 };
  }
  const popInMs = Math.max(60, Math.round(150 / speedMultiplier));
  const popElapsed = localElapsed - calloutAppearMs;
  if (popElapsed < popInMs) {
    const p = popElapsed / popInMs;
    return {
      alpha: clamp(p / 0.65, 0, 1),
      scale: 0.72 + 0.28 * easeOutBack(p, 1.9),
    };
  }
  const fadeStartMs = cueMs + actionDurMs * 0.55;
  const fadeEndMs = cueMs + actionDurMs * 0.85;
  if (localElapsed <= fadeStartMs) {
    return { alpha: 1, scale: 1 };
  }
  if (localElapsed >= fadeEndMs) {
    return { alpha: 0, scale: 1.04 };
  }
  const f = (localElapsed - fadeStartMs) / Math.max(1, fadeEndMs - fadeStartMs);
  return {
    alpha: 1 - f * f,
    scale: 1 + 0.04 * f,
  };
}

function appearanceKeyOf(a: ManorOwner3DAppearance): string {
  return `${a.bodyType}|${a.skin}|${a.eyes}|${a.hair}|${a.outfit}|${a.shoes}|${a.headwear ?? ''}`;
}

function tileHeightFor(kind: SugorokuTileKind): number {
  if (kind === 'goal') return GOAL_TILE_H;
  if (kind === 'start') return START_TILE_H;
  if (kind === 'normal') return NORMAL_TILE_H;
  return SPECIAL_TILE_H;
}

function tileFootprintFor(courseLength: SugorokuCourseLength): { w: number; d: number; r: number } {
  return courseLength === 'short'
    ? { w: 1.32, d: 1.32, r: 0.20 }
    : { w: 1.22, d: 1.18, r: 0.18 };
}

function baseFigureScaleFor(courseLength: SugorokuCourseLength): number {
  return courseLength === 'short' ? 0.44 : 0.40;
}

function worldToTexX(wx: number): number {
  return (0.5 + wx / DECK_W) * BOARD_TEX_SIZE;
}

function worldToTexY(wz: number): number {
  return (0.5 + wz / DECK_D) * BOARD_TEX_SIZE;
}

function createRoundedTileExtrudeGeo(
  cx: number,
  cz: number,
  w: number,
  d: number,
  radius: number,
  height: number,
): T.BufferGeometry {
  const hw = w * 0.5;
  const hd = d * 0.5;
  const r = Math.min(radius, hw * 0.45, hd * 0.45);
  const shape = new T.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  shape.closePath();

  const geo = new T.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
    curveSegments: 4,
  });
  geo.rotateX(-Math.PI * 0.5);

  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) {
    const vx = cx + pos.getX(i);
    const vz = cz + pos.getZ(i);
    uv.setXY(i, 0.5 + vx / DECK_W, 0.5 - vz / DECK_D);
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

function bakeGeometryPart(
  geo: T.BufferGeometry,
  x: number,
  y: number,
  z: number,
  start = 0,
  count = Infinity,
): T.BufferGeometry {
  const flat = geo.index ? geo.toNonIndexed() : geo;
  const part = new T.BufferGeometry();
  for (const name of ['position', 'normal', 'uv']) {
    const src = flat.getAttribute(name);
    if (!src) continue;
    const size = src.itemSize;
    const data = (src.array as Float32Array).slice(start * size, (start + count) * size);
    if (name === 'position') {
      for (let i = 0; i < data.length; i += 3) {
        data[i] += x;
        data[i + 1] += y;
        data[i + 2] += z;
      }
    }
    part.setAttribute(name, new T.BufferAttribute(data, size));
  }
  return part;
}

class StaticMergeBatch {
  private readonly parts = new Map<T.Material, T.BufferGeometry[]>();

  add(
    geo: T.BufferGeometry,
    material: T.Material | readonly (T.Material | null)[],
    x = 0,
    y = 0,
    z = 0,
  ): void {
    if (material instanceof T.Material) {
      this.push(material, bakeGeometryPart(geo, x, y, z));
      return;
    }
    const flat = geo.index ? geo.toNonIndexed() : geo;
    for (const group of geo.groups) {
      const mat = material[group.materialIndex ?? 0];
      if (mat) this.push(mat, bakeGeometryPart(flat, x, y, z, group.start, group.count));
    }
  }

  buildMeshes(): T.Mesh[] {
    const meshes: T.Mesh[] = [];
    for (const [material, parts] of this.parts) {
      const merged = mergeGeometries(parts);
      if (merged) meshes.push(new T.Mesh(merged, material));
      for (const p of parts) p.dispose();
    }
    return meshes;
  }

  private push(material: T.Material, part: T.BufferGeometry): void {
    const list = this.parts.get(material);
    if (list) list.push(part);
    else this.parts.set(material, [part]);
  }
}

function setFaceUpQuaternion(
  face: number,
  yawRad: number,
  out: T.Quaternion,
  tmpYaw: T.Quaternion,
): void {
  const f = clamp(Math.round(face), 1, 6);
  out.identity();
  if (f === 6) {
    out.setFromAxisAngle(AXIS_X, Math.PI);
  } else if (f === 2) {
    out.setFromAxisAngle(AXIS_X, -Math.PI * 0.5);
  } else if (f === 5) {
    out.setFromAxisAngle(AXIS_X, Math.PI * 0.5);
  } else if (f === 3) {
    out.setFromAxisAngle(AXIS_Z, Math.PI * 0.5);
  } else if (f === 4) {
    out.setFromAxisAngle(AXIS_Z, -Math.PI * 0.5);
  }
  tmpYaw.setFromAxisAngle(AXIS_Y, yawRad);
  out.premultiply(tmpYaw);
}

function createRoundedDiceGeometry(size: number, radius: number, segments: number): T.BufferGeometry {
  const geo = new T.BoxGeometry(size, size, size, segments, segments, segments);
  const pos = geo.getAttribute('position');
  const norm = geo.getAttribute('normal');
  const half = size * 0.5;
  const inner = Math.max(0.01, half - radius);
  const v = new T.Vector3();
  const c = new T.Vector3();
  const d = new T.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    c.set(
      clamp(v.x, -inner, inner),
      clamp(v.y, -inner, inner),
      clamp(v.z, -inner, inner),
    );
    d.subVectors(v, c);
    const len = d.length();
    if (len > 1e-6) {
      d.divideScalar(len);
      pos.setXYZ(i, c.x + d.x * radius, c.y + d.y * radius, c.z + d.z * radius);
      norm.setXYZ(i, d.x, d.y, d.z);
    }
  }
  pos.needsUpdate = true;
  norm.needsUpdate = true;
  geo.computeBoundingSphere();
  return geo;
}

// ── Procedural Canvas2D Textures ─────────────────────────────────────────────

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.arcTo(x + w, y, x + w, y + rad, rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.arcTo(x + w, y + h, x + w - rad, y + h, rad);
  ctx.lineTo(x + rad, y + h);
  ctx.arcTo(x, y + h, x, y + h - rad, rad);
  ctx.lineTo(x, y + rad);
  ctx.arcTo(x, y, x + rad, y, rad);
  ctx.closePath();
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points = 5,
): void {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? outerR : innerR;
    const ang = -Math.PI * 0.5 + (i * Math.PI) / points;
    const px = cx + Math.cos(ang) * rad;
    const py = cy + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawSparkle4(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
): void {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx + r * 0.16, cy - r * 0.16, cx + r, cy);
  ctx.quadraticCurveTo(cx + r * 0.16, cy + r * 0.16, cx, cy + r);
  ctx.quadraticCurveTo(cx - r * 0.16, cy + r * 0.16, cx - r, cy);
  ctx.quadraticCurveTo(cx - r * 0.16, cy - r * 0.16, cx, cy - r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawDiceFaceTexture(pips: number): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const S = 256;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = persistentContext2D(canvas);
  if (ctx) {
    const bg = ctx.createRadialGradient(S * 0.42, S * 0.38, 12, S * 0.5, S * 0.5, S * 0.75);
    bg.addColorStop(0, '#fffdf6');
    bg.addColorStop(0.68, '#f7efde');
    bg.addColorStop(1, '#e6d8be');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, S, S);

    ctx.strokeStyle = 'rgba(176, 152, 118, 0.42)';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 18, 18, S - 36, S - 36, 30);
    ctx.stroke();

    const isRed = pips === 1 || pips === 4;
    const pipMain = isRed ? '#cc222c' : '#182b4d';
    const pipDeep = isRed ? '#7f0e16' : '#0b162b';
    const pipSpec = isRed ? '#ff9198' : '#7ea2d8';

    const lo = 68;
    const mid = 128;
    const hi = 188;
    let coords: readonly (readonly [number, number])[];
    let rad = 22;
    if (pips === 1) {
      coords = [[mid, mid]];
      rad = 36;
    } else if (pips === 2) {
      coords = [[lo, lo], [hi, hi]];
    } else if (pips === 3) {
      coords = [[lo, lo], [mid, mid], [hi, hi]];
    } else if (pips === 4) {
      coords = [[lo, lo], [hi, lo], [lo, hi], [hi, hi]];
    } else if (pips === 5) {
      coords = [[lo, lo], [hi, lo], [mid, mid], [lo, hi], [hi, hi]];
    } else {
      coords = [[lo, lo], [hi, lo], [lo, mid], [hi, mid], [lo, hi], [hi, hi]];
      rad = 20;
    }

    for (const [px, py] of coords) {
      ctx.beginPath();
      ctx.arc(px + 2, py + 2.5, rad + 2.5, 0, TAU);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.fill();

      const pg = ctx.createRadialGradient(px - rad * 0.28, py - rad * 0.28, rad * 0.1, px, py, rad);
      pg.addColorStop(0, pipDeep);
      pg.addColorStop(0.65, pipMain);
      pg.addColorStop(1, pipMain);
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, TAU);
      ctx.fillStyle = pg;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px + rad * 0.28, py + rad * 0.28, rad * 0.24, 0, TAU);
      ctx.fillStyle = pipSpec;
      ctx.globalAlpha = 0.26;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return { canvas, texture };
}

function createFallbackWoodTexture(): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = persistentContext2D(canvas);
  if (ctx) {
    ctx.fillStyle = '#3b2416';
    ctx.fillRect(0, 0, 256, 256);
    const plankH = 64;
    const tones = ['#402819', '#382214', '#442b1b', '#362013'];
    for (let row = 0; row < 4; row++) {
      const y = row * plankH;
      ctx.fillStyle = tones[row % tones.length];
      ctx.fillRect(0, y, 256, plankH);
      for (let g = 0; g < 20; g++) {
        const gy = y + ((g * 7 + row * 13) % plankH);
        ctx.fillStyle = g % 2 === 0 ? 'rgba(255, 220, 175, 0.035)' : 'rgba(15, 7, 3, 0.10)';
        ctx.fillRect(0, gy, 256, 1.5);
      }
      ctx.fillStyle = 'rgba(12, 5, 2, 0.45)';
      ctx.fillRect(0, y, 256, 2);
    }
  }
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = T.RepeatWrapping;
  texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(8, 8);
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return { canvas, texture };
}

function createSoftShadowTexture(): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const S = 64;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = persistentContext2D(canvas);
  if (ctx) {
    const g = ctx.createRadialGradient(S * 0.5, S * 0.5, 4, S * 0.5, S * 0.5, S * 0.5);
    g.addColorStop(0, 'rgba(12, 9, 6, 0.54)');
    g.addColorStop(0.55, 'rgba(12, 9, 6, 0.24)');
    g.addColorStop(1, 'rgba(12, 9, 6, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.needsUpdate = true;
  return { canvas, texture };
}

/**
 * Generates the vibrant, joyful 2048×2048 manor-festival Sugoroku board deck + tile face artwork.
 * Uses isotropic world-metric scaling (100 units = 1.0 world unit) so every icon, circle, and
 * badge renders with zero aspect distortion across the 13.6 × 10.8 board rectangle.
 */
function createSugorokuBoardTexture(
  courseLength: SugorokuCourseLength,
  tiles: readonly SugorokuTileSpec[],
): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const S = BOARD_TEX_SIZE;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = persistentContext2D(canvas);

  if (ctx) {
    // 1. Bright sunny festival meadow & warm cream parchment backdrop
    const bg = ctx.createRadialGradient(S * 0.5, S * 0.45, S * 0.08, S * 0.5, S * 0.5, S * 0.72);
    bg.addColorStop(0, '#eef7d5');
    bg.addColorStop(0.52, '#d8eead');
    bg.addColorStop(1, '#b7dc89');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, S, S);

    // Subtle sunlit gingham / lawn stripes for cheerful festival warmth
    ctx.save();
    ctx.fillStyle = 'rgba(255, 253, 235, 0.18)';
    const stripeCount = 12;
    const stripeW = S / stripeCount;
    for (let i = 0; i < stripeCount; i += 2) {
      ctx.fillRect(i * stripeW, 0, stripeW, S);
    }
    ctx.fillStyle = 'rgba(120, 170, 62, 0.07)';
    for (let i = 0; i < stripeCount; i += 2) {
      ctx.fillRect(0, i * stripeW, S, stripeW);
    }
    ctx.restore();

    // Soft decorative parchment border inset inside wooden frame
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 250, 224, 0.72)';
    ctx.lineWidth = 14;
    drawRoundedRect(ctx, 26, 26, S - 52, S - 52, 46);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(130, 165, 72, 0.36)';
    ctx.lineWidth = 4;
    ctx.setLineDash([18, 12]);
    drawRoundedRect(ctx, 44, 44, S - 88, S - 88, 36);
    ctx.stroke();
    ctx.restore();

    // Helper for 1:1 isotropic world-unit drawing (100 canvas units = 1.0 world unit)
    const U = 100;
    const sx = S / DECK_W / U;
    const sy = S / DECK_D / U;
    const withWorldCenter = (wx: number, wz: number, fn: () => void): void => {
      ctx.save();
      ctx.translate(worldToTexX(wx), worldToTexY(wz));
      ctx.scale(sx, sy);
      fn();
      ctx.restore();
    };

    // 2. Soft scattered meadow blossoms & grass tufts (purely decorative on meadow background)
    const decoSpots: readonly (readonly [number, number, string])[] = [
      [-6.32, -2.5, '#ff8fab'],
      [-6.26, 2.3, '#ffd166'],
      [6.30, -3.2, '#ffd166'],
      [6.28, 2.8, '#ff8fab'],
      [6.22, 4.7, '#7bdff2'],
      [-2.7, -4.85, '#ff8fab'],
      [0.9, -4.92, '#ffd166'],
      [3.6, -4.88, '#ffffff'],
      [-3.5, 4.95, '#ffffff'],
      [2.8, 4.92, '#ffd166'],
      [4.5, 0.0, '#ffffff'],
      [-4.5, 0.0, '#ff8fab'],
    ];
    for (let i = 0; i < decoSpots.length; i++) {
      const [dx, dz, flowerCol] = decoSpots[i];
      withWorldCenter(dx, dz, () => {
        // Soft grass shadow tuft
        ctx.fillStyle = 'rgba(92, 148, 52, 0.25)';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, TAU);
        ctx.fill();
        // 5-petal tiny blossom
        ctx.fillStyle = flowerCol;
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * TAU;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * 8, Math.sin(a) * 8, 5.5, 0, TAU);
          ctx.fill();
        }
        ctx.fillStyle = '#ffca28';
        ctx.beginPath();
        ctx.arc(0, 0, 4.5, 0, TAU);
        ctx.fill();
      });
    }

    // 3. Winding cobblestone path linking tiles 0 -> N-1
    if (tiles.length >= 2) {
      const traceRoad = (): void => {
        ctx.beginPath();
        ctx.moveTo(worldToTexX(tiles[0].x), worldToTexY(tiles[0].z));
        for (let i = 1; i < tiles.length; i++) {
          const prev = tiles[i - 1];
          const cur = tiles[i];
          const px = worldToTexX(prev.x);
          const py = worldToTexY(prev.z);
          const cx = worldToTexX(cur.x);
          const cy = worldToTexY(cur.z);
          if (Math.abs(cur.x - prev.x) < 0.05) {
            // Vertical row U-turn: bend gracefully outward toward board edge
            const bulgeSign = cur.x >= 0 ? 1 : -1;
            const ctrlX = px + bulgeSign * (0.45 * (S / DECK_W));
            const ctrlY = (py + cy) * 0.5;
            ctx.quadraticCurveTo(ctrlX, ctrlY, cx, cy);
          } else {
            ctx.lineTo(cx, cy);
          }
        }
      };

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Soft road grass shadow
      traceRoad();
      ctx.strokeStyle = 'rgba(72, 114, 38, 0.30)';
      ctx.lineWidth = 104;
      ctx.stroke();

      // Warm sandstone curb border
      traceRoad();
      ctx.strokeStyle = '#d4b47c';
      ctx.lineWidth = 86;
      ctx.stroke();

      // Bright sunlit cobblestone walkway fill
      traceRoad();
      ctx.strokeStyle = '#f8ecd0';
      ctx.lineWidth = 68;
      ctx.stroke();

      // Dashed inner pebble centerline
      traceRoad();
      ctx.strokeStyle = 'rgba(218, 178, 112, 0.58)';
      ctx.lineWidth = 10;
      ctx.setLineDash([16, 18]);
      ctx.stroke();
      ctx.restore();

      // 4. Crisp directional arrows between consecutive tiles
      for (let i = 0; i < tiles.length - 1; i++) {
        const a = tiles[i];
        const b = tiles[i + 1];
        const isTurn = Math.abs(b.x - a.x) < 0.05;
        const midX = isTurn ? a.x + (a.x >= 0 ? 0.22 : -0.22) : (a.x + b.x) * 0.5;
        const midZ = (a.z + b.z) * 0.5;
        const ang = Math.atan2(b.z - a.z, b.x - a.x);

        withWorldCenter(midX, midZ, () => {
          ctx.rotate(ang);
          ctx.fillStyle = '#e09826';
          ctx.strokeStyle = '#fff9e6';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(15, 0);
          ctx.lineTo(-9, -12);
          ctx.lineTo(-4, 0);
          ctx.lineTo(-9, 12);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });
      }
    }

    // 5. Tile shadows & detailed per-tile top face artwork (planar UV-aligned with 3D extruded blocks)
    const fp = tileFootprintFor(courseLength);
    const tileW = fp.w * U;
    const tileD = fp.d * U;
    const tileR = fp.r * U;

    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      withWorldCenter(tile.x, tile.z, () => {
        const hw = tileW * 0.5;
        const hd = tileD * 0.5;

        // Soft drop shadow on meadow right beneath the 3D block
        ctx.fillStyle = 'rgba(42, 68, 22, 0.26)';
        drawRoundedRect(ctx, -hw + 5, -hd + 8, tileW + 2, tileD + 2, tileR);
        ctx.fill();

        // Draw crisp tile surface slightly oversized (+4u bleed) so 3D extrusion cap edges never show green seam
        const bleed = 4;
        const bx = -hw - bleed;
        const by = -hd - bleed;
        const bw = tileW + bleed * 2;
        const bh = tileD + bleed * 2;

        drawTileTopFace(ctx, tile, bx, by, bw, bh, hw, hd, tileR);
      });
    }
  }

  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return { canvas, texture };
}

function drawTileTopFace(
  ctx: CanvasRenderingContext2D,
  tile: SugorokuTileSpec,
  bx: number,
  by: number,
  bw: number,
  bh: number,
  hw: number,
  hd: number,
  tileR: number,
): void {
  const kind = tile.kind;
  const inset = 7;

  if (kind === 'normal') {
    const pal = NORMAL_MACARON_PALETTE[tile.colorIndex % NORMAL_MACARON_PALETTE.length];
    const g = ctx.createLinearGradient(0, -hd, 0, hd);
    g.addColorStop(0, pal.topLight);
    g.addColorStop(1, pal.topDark);
    ctx.fillStyle = g;
    drawRoundedRect(ctx, bx, by, bw, bh, tileR);
    ctx.fill();

    // Inner crisp rounded frame
    ctx.strokeStyle = pal.rim;
    ctx.lineWidth = 4.5;
    drawRoundedRect(ctx, -hw + inset, -hd + inset, hw * 2 - inset * 2, hd * 2 - inset * 2, tileR * 0.72);
    ctx.stroke();

    // Subtle soft center clover medallion
    ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
    ctx.beginPath();
    ctx.arc(0, 2, 24, 0, TAU);
    ctx.fill();

    // Crisp tile index numeral in center-bottom
    ctx.fillStyle = pal.badgeText;
    ctx.font = '800 34px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(tile.index), 0, 3);
    return;
  }

  if (kind === 'start') {
    const g = ctx.createRadialGradient(0, -10, 8, 0, 0, hw * 1.15);
    g.addColorStop(0, '#ff8577');
    g.addColorStop(0.65, '#eb4c42');
    g.addColorStop(1, '#cf322b');
    ctx.fillStyle = g;
    drawRoundedRect(ctx, bx, by, bw, bh, tileR);
    ctx.fill();

    ctx.strokeStyle = '#ffe066';
    ctx.lineWidth = 6.5;
    drawRoundedRect(ctx, -hw + inset, -hd + inset, hw * 2 - inset * 2, hd * 2 - inset * 2, tileR * 0.72);
    ctx.stroke();

    // Golden sunburst star + crisp departure chevron emblem (pure icon, locale-agnostic)
    ctx.fillStyle = '#ffe26a';
    drawStar(ctx, 0, -14, 26, 12, 5);
    ctx.fill();
    ctx.strokeStyle = '#9c4a08';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Departure forward double-arrow pill
    ctx.fillStyle = '#fff9e6';
    drawRoundedRect(ctx, -30, 14, 60, 26, 12);
    ctx.fill();
    ctx.fillStyle = '#d93829';
    for (const ox of [-11, 7]) {
      ctx.beginPath();
      ctx.moveTo(ox - 5, 19);
      ctx.lineTo(ox + 9, 27);
      ctx.lineTo(ox - 5, 35);
      ctx.lineTo(ox - 1, 27);
      ctx.closePath();
      ctx.fill();
    }
    return;
  }

  if (kind === 'goal') {
    const g = ctx.createRadialGradient(0, -6, 6, 0, 0, hw * 1.15);
    g.addColorStop(0, '#fffce0');
    g.addColorStop(0.55, '#ffe066');
    g.addColorStop(1, '#f5a623');
    ctx.fillStyle = g;
    drawRoundedRect(ctx, bx, by, bw, bh, tileR);
    ctx.fill();

    // Festive crimson & white inner double ring
    ctx.strokeStyle = '#d93829';
    ctx.lineWidth = 6.5;
    drawRoundedRect(ctx, -hw + inset, -hd + inset, hw * 2 - inset * 2, hd * 2 - inset * 2, tileR * 0.72);
    ctx.stroke();

    // Radiant golden crown emblem
    ctx.save();
    ctx.translate(0, 4);
    ctx.fillStyle = '#ffca28';
    ctx.strokeStyle = '#8f4704';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, 18);
    ctx.lineTo(-38, -16);
    ctx.lineTo(-16, -2);
    ctx.lineTo(0, -28);
    ctx.lineTo(16, -2);
    ctx.lineTo(38, -16);
    ctx.lineTo(34, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crown band & jewels
    ctx.fillStyle = '#e23d35';
    ctx.fillRect(-31, 9, 62, 8);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(0, 13, 4.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(-18, 13, 3.5, 0, TAU);
    ctx.arc(18, 13, 3.5, 0, TAU);
    ctx.fill();

    // Crown tip pearls
    ctx.fillStyle = '#fffef0';
    for (const [px, py] of [[-38, -18], [0, -30], [38, -18]]) {
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    drawSparkle4(ctx, -38, -34, 11, '#ffffff');
    drawSparkle4(ctx, 38, -32, 9, '#ffffff');
    return;
  }

  if (kind === 'boost') {
    const g = ctx.createLinearGradient(0, -hd, 0, hd);
    g.addColorStop(0, '#dcfce7');
    g.addColorStop(1, '#5eead4');
    ctx.fillStyle = g;
    drawRoundedRect(ctx, bx, by, bw, bh, tileR);
    ctx.fill();

    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 5.5;
    drawRoundedRect(ctx, -hw + inset, -hd + inset, hw * 2 - inset * 2, hd * 2 - inset * 2, tileR * 0.72);
    ctx.stroke();

    // Double forward green chevrons >>
    ctx.save();
    ctx.translate(0, -14);
    ctx.fillStyle = '#16a34a';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    for (const ox of [-18, 10]) {
      ctx.beginPath();
      ctx.moveTo(ox - 10, -18);
      ctx.lineTo(ox + 12, 0);
      ctx.lineTo(ox - 10, 18);
      ctx.lineTo(ox - 2, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // Crisp +N badge
    const amt = Math.max(1, Math.round(tile.amount ?? 2));
    ctx.fillStyle = '#15803d';
    drawRoundedRect(ctx, -28, 12, 56, 28, 13);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 23px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`+${amt}`, 0, 27);
  } else if (kind === 'slip') {
    const g = ctx.createLinearGradient(0, -hd, 0, hd);
    g.addColorStop(0, '#fef9c3');
    g.addColorStop(1, '#fdba74');
    ctx.fillStyle = g;
    drawRoundedRect(ctx, bx, by, bw, bh, tileR);
    ctx.fill();

    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 5.5;
    drawRoundedRect(ctx, -hw + inset, -hd + inset, hw * 2 - inset * 2, hd * 2 - inset * 2, tileR * 0.72);
    ctx.stroke();

    // Playful banana peel + backward double chevrons <<
    ctx.save();
    ctx.translate(0, -14);
    ctx.fillStyle = '#ea580c';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    for (const ox of [-10, 18]) {
      ctx.beginPath();
      ctx.moveTo(ox + 10, -18);
      ctx.lineTo(ox - 12, 0);
      ctx.lineTo(ox + 10, 18);
      ctx.lineTo(ox + 2, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    const amt = Math.max(1, Math.abs(Math.round(tile.amount ?? -2)));
    ctx.fillStyle = '#c2410c';
    drawRoundedRect(ctx, -28, 12, 56, 28, 13);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 23px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`-${amt}`, 0, 27);
  } else if (kind === 'bonus') {
    const g = ctx.createRadialGradient(0, -6, 6, 0, 0, hw * 1.15);
    g.addColorStop(0, '#fffde7');
    g.addColorStop(0.58, '#bae6fd');
    g.addColorStop(1, '#38bdf8');
    ctx.fillStyle = g;
    drawRoundedRect(ctx, bx, by, bw, bh, tileR);
    ctx.fill();

    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 5.5;
    drawRoundedRect(ctx, -hw + inset, -hd + inset, hw * 2 - inset * 2, hd * 2 - inset * 2, tileR * 0.72);
    ctx.stroke();

    // Starburst halo behind mini die
    ctx.fillStyle = '#fde047';
    drawStar(ctx, 0, 0, 44, 24, 8);
    ctx.fill();

    // Mini tilted ivory die showing 5 pips
    ctx.save();
    ctx.rotate(-0.14);
    ctx.fillStyle = '#fffdf5';
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 3.5;
    drawRoundedRect(ctx, -22, -22, 44, 44, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    for (const [px, py] of [[-10, -10], [10, -10], [0, 0], [-10, 10], [10, 10]]) {
      ctx.beginPath();
      ctx.arc(px, py, 3.8, 0, TAU);
      ctx.fill();
    }
    ctx.restore();

    drawSparkle4(ctx, 32, -28, 10, '#ffffff');
  } else if (kind === 'rest') {
    const g = ctx.createLinearGradient(0, -hd, 0, hd);
    g.addColorStop(0, '#faf5ff');
    g.addColorStop(1, '#ddd6fe');
    ctx.fillStyle = g;
    drawRoundedRect(ctx, bx, by, bw, bh, tileR);
    ctx.fill();

    ctx.strokeStyle = '#9333ea';
    ctx.lineWidth = 5.5;
    drawRoundedRect(ctx, -hw + inset, -hd + inset, hw * 2 - inset * 2, hd * 2 - inset * 2, tileR * 0.72);
    ctx.stroke();

    // Cozy steaming teacup & saucer
    ctx.save();
    ctx.translate(0, 8);
    // Saucer
    ctx.fillStyle = '#c4b5fd';
    ctx.strokeStyle = '#6b21a8';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(0, 22, 32, 8, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();

    // Handle
    ctx.beginPath();
    ctx.arc(22, 4, 10, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();

    // Cup body
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-22, -10);
    ctx.lineTo(22, -10);
    ctx.quadraticCurveTo(22, 20, 0, 20);
    ctx.quadraticCurveTo(-22, 20, -22, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Warm tea surface
    ctx.fillStyle = '#a16207';
    ctx.beginPath();
    ctx.ellipse(0, -10, 19, 4.5, 0, 0, TAU);
    ctx.fill();

    // Steam wisps
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    for (const sx of [-9, 7]) {
      ctx.beginPath();
      ctx.moveTo(sx, -18);
      ctx.quadraticCurveTo(sx - 5, -26, sx, -34);
      ctx.stroke();
    }
    ctx.restore();
  } else if (kind === 'event') {
    const g = ctx.createRadialGradient(0, -4, 6, 0, 0, hw * 1.15);
    g.addColorStop(0, '#fff0f7');
    g.addColorStop(0.6, '#f9a8d4');
    g.addColorStop(1, '#ec4899');
    ctx.fillStyle = g;
    drawRoundedRect(ctx, bx, by, bw, bh, tileR);
    ctx.fill();

    ctx.strokeStyle = '#9d174d';
    ctx.lineWidth = 5.5;
    drawRoundedRect(ctx, -hw + inset, -hd + inset, hw * 2 - inset * 2, hd * 2 - inset * 2, tileR * 0.72);
    ctx.stroke();

    // Golden sparkle ring
    ctx.fillStyle = 'rgba(255, 252, 240, 0.88)';
    ctx.beginPath();
    ctx.arc(0, 2, 33, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Bold vibrant "?"
    ctx.fillStyle = '#9d174d';
    ctx.font = '900 54px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, 5);

    drawSparkle4(ctx, -34, -30, 10, '#fef08a');
    drawSparkle4(ctx, 34, 28, 9, '#fef08a');
  } else if (kind === 'item') {
    const g = ctx.createLinearGradient(0, -hd, 0, hd);
    g.addColorStop(0, '#e0f2fe');
    g.addColorStop(1, '#7dd3fc');
    ctx.fillStyle = g;
    drawRoundedRect(ctx, bx, by, bw, bh, tileR);
    ctx.fill();

    ctx.strokeStyle = '#0369a1';
    ctx.lineWidth = 5.5;
    drawRoundedRect(ctx, -hw + inset, -hd + inset, hw * 2 - inset * 2, hd * 2 - inset * 2, tileR * 0.72);
    ctx.stroke();

    // Festive gift box with golden ribbon & bow
    ctx.save();
    ctx.translate(0, 6);
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3.5;
    drawRoundedRect(ctx, -26, -16, 52, 42, 7);
    ctx.fill();
    ctx.stroke();

    // Lid
    ctx.fillStyle = '#f87171';
    drawRoundedRect(ctx, -30, -24, 60, 14, 5);
    ctx.fill();
    ctx.stroke();

    // Golden ribbon cross
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-6, -24, 12, 50);
    ctx.fillRect(-26, -2, 52, 10);

    // Ribbon bow loops
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-11, -29, 10, 6, -0.35, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(11, -29, 10, 6, 0.35, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawSparkle4(ctx, 32, -30, 9, '#ffffff');
  }

  // Subtle corner tile index badge on special tiles (1..goal-1) for effortless counting
  ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
  drawRoundedRect(ctx, -hw + 11, -hd + 11, 26, 19, 7);
  ctx.fill();
  ctx.fillStyle = '#332211';
  ctx.font = '800 13px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(tile.index), -hw + 24, -hd + 21);
}

// ── Main 3D Scene Class ──────────────────────────────────────────────────────

export class SugorokuBoard3DScene {
  private readonly host: SharedThreeHost;
  private readonly uiCanvas: HTMLCanvasElement;
  private renderer: T.WebGLRenderer;
  private contextLost: boolean;
  private unsubscribeHost: (() => void) | null = null;
  private graphics: GraphicsProfile = graphicsProfile();
  private unsubscribeGraphics: (() => void) | null = null;

  private readonly scene = new T.Scene();
  private readonly camera = new T.PerspectiveCamera(35, 16 / 9, 0.5, 220);
  // Cached baseline overview camera exclusively powering getSeatAnchors() & pickDice() (zero HUD jitter!)
  private readonly baseCamera = new T.PerspectiveCamera(35, 16 / 9, 0.5, 220);
  private readonly baseCamPos = new T.Vector3(0, 20, 16);
  private readonly baseLookAt = new T.Vector3(0, 0, CAMERA_LOOK_Z);
  private baseFov = 35;
  private baseViewOffsetX = 0;
  private baseViewOffsetY = 0;
  private readonly clearColor = new T.Color(0x22150d);

  // Permanent owned GPU resources (disposed in dispose())
  private readonly ownedGeometries: T.BufferGeometry[] = [];
  private readonly ownedMaterials: T.Material[] = [];
  private readonly ownedTextures: T.Texture[] = [];
  private readonly ownedCanvases: HTMLCanvasElement[] = [];

  // Dynamic course-specific resources (disposed on short<->standard switch & dispose())
  private readonly courseGroup = new T.Group();
  private readonly courseGeometries: T.BufferGeometry[] = [];
  private readonly courseMaterials: T.Material[] = [];
  private readonly courseTextures: T.Texture[] = [];
  private readonly courseCanvases: HTMLCanvasElement[] = [];
  private windmillBlades: T.Group | null = null;

  // Isolated ABS plastic material exclusively for Sugoroku 3D minifigures
  private readonly figurePlastic: T.MeshStandardMaterial;

  // Tabletop & shared materials
  private tableWoodTexture: T.Texture | null = null;
  private readonly surroundMaterial: T.MeshStandardMaterial;
  private readonly softShadowTexture: T.CanvasTexture;
  private readonly teamPrimaryMats: T.MeshStandardMaterial[] = [];
  private readonly teamLightMats: T.MeshStandardMaterial[] = [];
  private readonly teamDarkMats: T.MeshStandardMaterial[] = [];

  // 4 pre-allocated character pawn slots (seats 0..3)
  private readonly pawnSlots: SeatPawnSlot[] = [];

  // Dual 3D Dice + Front Dice Tray
  private readonly diceUnits: SingleDieUnit[] = [];
  private readonly diceHitMesh: T.Mesh;
  private readonly trayHaloOutline: T.Mesh;
  private readonly trayHaloOutlineMat: T.MeshBasicMaterial;
  private readonly trayHalo: T.Mesh;
  private readonly trayHaloMat: T.MeshBasicMaterial;
  private readonly trayPulseOutline: T.Mesh;
  private readonly trayPulseOutlineMat: T.MeshBasicMaterial;
  private readonly trayPulse: T.Mesh;
  private readonly trayPulseMat: T.MeshBasicMaterial;
  private trayPulseStartMs = -1;
  private allowHumanRollGlow = false;
  private diceIdleActive = false;
  private visibleDiceCount: 1 | 2 = 1;
  private lastDiceValues: [number, number] = [6, 6];
  private diceGeoRef!: T.BufferGeometry;
  private diceFaceMaterialsRef: T.MeshStandardMaterial[] = [];

  // Shared pre-allocated sparkle trail orbs, tile effect rings & victory rings
  private readonly trailOrbs: T.Mesh[] = [];
  private readonly trailOrbMats: T.MeshBasicMaterial[] = [];
  private readonly trailOrbOutlineMats: T.MeshBasicMaterial[] = [];
  private readonly effectRings: EffectRing[] = [];
  private readonly victoryRings: VictoryRing[] = [];

  // Pre-built bespoke brick-style 3D item & tile effect props (zero runtime allocations!)
  private rocketGroup!: T.Group;
  private readonly sonicRings: EffectRing[] = [];
  private bananaGroup!: T.Group;
  private dizzyStarsGroup!: T.Group;
  private parasolGroup!: T.Group;
  private shieldDomeGroup!: T.Group;
  private shieldDomeMat!: T.MeshBasicMaterial;
  private shieldDomeRimMat!: T.MeshBasicMaterial;
  private miniDiceGroup!: T.Group;
  private miniDieA!: T.Mesh;
  private miniDieB!: T.Mesh;
  private antennaGroup!: T.Group;
  private readonly signalRings: EffectRing[] = [];
  private readonly swapRings: SwapMagicRing[] = [];
  private rainbowBridgeGroup!: T.Group;
  private readonly balloonGroups: T.Group[] = [];
  private gachaGroup!: T.Group;
  private gachaTop!: T.Group;
  private gachaBottom!: T.Group;
  private gachaCore!: T.Mesh;
  private crownGroup!: T.Group;
  private readonly confettiPool: ConfettiParticle[] = [];

  // Viewport & lifecycle state
  private viewport: LudoBoard3DViewport = {
    width: 1280,
    height: 720,
    topReserved: 56,
    bottomReserved: 112,
    leftInset: 0,
    rightInset: 0,
  };
  private visible = false;
  private disposed = false;
  private needsRender = true;
  private effectShadersCompiled = false;
  private readonly idlePulse = new IdlePulse();
  private idlePauseStartMs = -1;
  private idlePausedTotalMs = 0;

  // Logical state mirror
  private courseLength: SugorokuCourseLength = 'short';
  private tiles: readonly SugorokuTileSpec[] = getSugorokuBoard('short');
  private snapshot: SugorokuMatchSnapshot | null = null;
  private playerCount: LudoPlayerCount = 4;
  private activeSeat = 0;
  /** Seats the player may tap as an item target; empty unless a target is being chosen. */
  private targetSeats: readonly number[] = [];
  private targetRingColor = ACTIVE_GOLD_COLOR;
  private playerAppearance: ManorOwner3DAppearance = defaultManorAppearance();
  private displayTiles: number[] = [0, 0, 0, 0];

  // Animation states
  private readonly diceAnim: DiceRollAnim = {
    active: false,
    startTime: -1,
    durationMs: 740,
    diceCount: 1,
    colorIndex: 0,
    impactFired: false,
  };

  private readonly stepAnim: StepSequenceAnim = {
    active: false,
    startTime: -1,
    totalMs: 0,
    speedMultiplier: 1,
    steps: [],
    onStepSfx: null,
    context: null,
    eventBurstFired: false,
    lastFrameNow: -1,
  };

  private readonly showcaseAnim: ItemShowcaseAnim = {
    active: false,
    startTime: -1,
    cueMs: 700,
    calloutAppearMs: 160,
    actionDurMs: 720,
    durationMs: 1420,
    speedMultiplier: 1,
    seat: 0,
    item: 'doubleDice',
    onStepSfx: null,
    started: false,
    trayPulseFired: false,
    signalFired: 0,
  };

  // Live world-space overhead callout state (projected through live close-up camera in getActiveCalloutAnchor())
  private readonly liveCallout = {
    active: false,
    stepIndex: -1,
    worldX: 0,
    worldY: 0,
    worldZ: 0,
    alpha: 0,
    scale: 1,
    accentColor: ACTIVE_GOLD_COLOR,
  };

  private readonly focusCam: FocusCameraState = {
    active: false,
    rawBlend: 0,
    holdUntilMs: 0,
    targetX: 0,
    targetY: 0.9,
    targetZ: 0,
    smoothX: 0,
    smoothY: 0.9,
    smoothZ: 0,
    distance: 5.2,
    smoothDist: 5.2,
    pitchDeg: 26,
    orbitAmpRad: 0,
    orbitPhase: 0,
    shakeStartMs: -1,
    shakeDurMs: 300,
    lastNow: -1,
    speedMultiplier: 1,
  };

  private readonly openingAnim: OpeningAnimState = {
    active: false,
    startTime: -1,
    totalMs: 780,
    speedMultiplier: 1,
    pawnIntervalMs: 90,
    pawnDropMs: 360,
    diceDelayMs: 260,
    diceDropMs: 380,
    dicePulseFired: false,
  };

  private readonly victoryAnim: VictoryAnimState = {
    active: false,
    startTime: -1,
    winnerSeat: 0,
    winnerColorIndex: 0,
    speedMultiplier: 1,
    cycleMs: 1200,
    settled: false,
  };

  // Scratch math objects (zero per-frame allocations)
  private readonly raycaster = new T.Raycaster();
  private readonly tmpNdc = new T.Vector2();
  private readonly tmpProj = new T.Vector3();
  private readonly tmpCamPos = new T.Vector3();
  private readonly tmpLookAt = new T.Vector3();
  private readonly tmpQuatA = new T.Quaternion();
  private readonly tmpQuatB = new T.Quaternion();
  private readonly tmpSeatSet = new Set<number>();

  constructor(
    host: SharedThreeHost,
    uiCanvas: HTMLCanvasElement,
    courseLength: SugorokuCourseLength,
  ) {
    this.host = host;
    this.uiCanvas = uiCanvas;
    this.renderer = host.renderer;
    this.contextLost = host.contextLost;

    this.host.mountCanvas(uiCanvas);
    this.scene.background = this.clearColor;

    // 1. Bright cheerful festival tabletop lighting
    const hemiLight = new T.HemisphereLight(0xfffdf5, 0x452d1c, 1.24);
    const keyLight = new T.DirectionalLight(0xfff6e5, 1.02);
    keyLight.position.set(6, 22, 12);
    const fillLight = new T.DirectionalLight(0xdbeafe, 0.38);
    fillLight.position.set(-10, 14, -8);
    const rimLight = new T.DirectionalLight(0xffe9c7, 0.24);
    rimLight.position.set(0, 11, -14);
    this.scene.add(hemiLight, keyLight, fillLight, rimLight);

    // 2. Isolated brickPlastic(true) exclusively for Sugoroku 3D minifigures
    this.figurePlastic = this.trackMat(brickPlastic(true));

    // 3. Shared team materials
    for (let c = 0; c < 4; c++) {
      const pal = TEAM_PALETTES[c];
      this.teamPrimaryMats.push(
        this.trackMat(new T.MeshStandardMaterial({ color: pal.primary, roughness: 0.34, metalness: 0.04 })),
      );
      this.teamLightMats.push(
        this.trackMat(new T.MeshStandardMaterial({ color: pal.light, roughness: 0.30, metalness: 0.04 })),
      );
      this.teamDarkMats.push(
        this.trackMat(new T.MeshStandardMaterial({ color: pal.dark, roughness: 0.42, metalness: 0.06 })),
      );
    }

    // 4. Shared textures (fallback wood + soft radial contact shadow)
    const fallbackWood = createFallbackWoodTexture();
    this.ownedCanvases.push(fallbackWood.canvas);
    this.ownedTextures.push(fallbackWood.texture);
    fallbackWood.texture.anisotropy = this.maxAnisotropy();

    this.surroundMaterial = this.trackMat(
      new T.MeshStandardMaterial({
        map: fallbackWood.texture,
        color: 0xffffff,
        roughness: 0.80,
        metalness: 0.05,
      }),
    );

    const shadowTex = createSoftShadowTexture();
    this.ownedCanvases.push(shadowTex.canvas);
    this.ownedTextures.push(shadowTex.texture);
    this.softShadowTexture = shadowTex.texture;

    // 5. Build tabletop, walnut frame & front green-baize dice tray
    const staticBatch = new StaticMergeBatch();
    this.buildTableFrameAndDiceTray(staticBatch);
    for (const mesh of staticBatch.buildMeshes()) {
      this.trackGeo(mesh.geometry);
      this.scene.add(mesh);
    }

    // 6. Build this match's Sugoroku course (rebuilds dynamically on length change)
    this.scene.add(this.courseGroup);
    this.rebuildCourseBoard(courseLength);

    // 7. Build 4 pre-allocated character pawn holders (pedestal + shield + rest + active halo)
    this.buildPawnSlots();

    // 8. Build dual 3D dice + front dice tray halos & hit target
    const trayRig = this.buildDiceAndTrayVisuals();
    this.diceHitMesh = trayRig.hitMesh;
    this.trayHaloOutline = trayRig.haloOutline;
    this.trayHaloOutlineMat = trayRig.haloOutlineMat;
    this.trayHalo = trayRig.halo;
    this.trayHaloMat = trayRig.haloMat;
    this.trayPulseOutline = trayRig.pulseOutline;
    this.trayPulseOutlineMat = trayRig.pulseOutlineMat;
    this.trayPulse = trayRig.pulse;
    this.trayPulseMat = trayRig.pulseMat;

    // 9. Build sparkle trail orbs, tile effect rings, victory rings & bespoke brick-style 3D item/tile effect props
    this.buildEffectPools();
    this.buildSpecialEffects();

    // 10. Async load walnut wood table texture
    this.loadTableWoodTexture();

    // 11. Subscribe to SharedThreeHost & graphics tier changes
    this.unsubscribeHost = this.host.subscribe({
      onBeforeRendererReplace: () => {
        if (this.disposed) return;
        this.needsRender = true;
      },
      onRendererReplaced: (newRenderer) => {
        if (this.disposed) return;
        this.renderer = newRenderer;
        this.contextLost = false;
        this.effectShadersCompiled = false;
        this.refreshTexturesForRenderer();
        if (this.visible) this.fitBuffer();
        this.needsRender = true;
      },
      onContextLost: () => {
        if (this.disposed) return;
        this.contextLost = true;
      },
      onContextRestored: (restoredRenderer) => {
        if (this.disposed) return;
        this.renderer = restoredRenderer;
        this.contextLost = false;
        this.effectShadersCompiled = false;
        this.refreshTexturesForRenderer();
        if (this.visible) this.fitBuffer();
        this.needsRender = true;
      },
    });

    this.unsubscribeGraphics = onGraphicsChange(() => {
      const prevAniso = this.maxAnisotropy();
      this.graphics = graphicsProfile();
      if (this.maxAnisotropy() !== prevAniso) {
        this.refreshTexturesForRenderer();
      }
      this.needsRender = true;
    });

    this.applyDiceRestTransform();
    this.updateCamera();
  }

  // ── Frozen Public API ──────────────────────────────────────────────────────

  setVisible(visible: boolean): void {
    if (this.disposed) return;
    const next = Boolean(visible);
    if (next) {
      this.visible = true;
      this.host.mountCanvas(this.uiCanvas);
      this.host.placeCanvas({
        x: 0,
        y: 0,
        width: this.viewport.width,
        height: this.viewport.height,
      });
      this.fitBuffer();
      this.needsRender = true;
    } else {
      if (this.openingAnim.active) this.stopOpeningAnimation();
      if (this.victoryAnim.active) this.stopVictoryCelebration();
      this.liveCallout.active = false;
      this.resetFocusCamera();
      if (this.visible) {
        this.visible = false;
        this.host.hideCanvas();
      }
    }
  }

  resize(viewport: LudoBoard3DViewport): void {
    if (this.disposed) return;
    const width = Math.max(1, Math.round(viewport.width));
    const height = Math.max(1, Math.round(viewport.height));
    const topReserved = Math.max(0, viewport.topReserved);
    const bottomReserved = Math.max(0, viewport.bottomReserved);
    const leftInset = Math.max(0, viewport.leftInset);
    const rightInset = Math.max(0, viewport.rightInset);

    this.viewport = {
      width,
      height,
      topReserved,
      bottomReserved,
      leftInset,
      rightInset,
    };

    if (this.visible) {
      this.host.placeCanvas({ x: 0, y: 0, width, height });
      this.fitBuffer();
    }
    this.updateCamera();
    this.needsRender = true;
  }

  setState(
    snapshot: SugorokuMatchSnapshot | null,
    playerAppearance: ManorOwner3DAppearance,
    activeSeat: number,
    canHumanRoll?: boolean,
  ): void {
    if (this.disposed) return;

    this.playerAppearance = { ...playerAppearance };
    this.snapshot = snapshot;
    this.activeSeat = activeSeat;

    if (!snapshot) {
      this.targetSeats = [];
      this.diceAnim.active = false;
      this.stepAnim.active = false;
      this.stepAnim.steps = [];
      this.stepAnim.onStepSfx = null;
      this.stepAnim.context = null;
      this.showcaseAnim.active = false;
      this.showcaseAnim.onStepSfx = null;
      this.openingAnim.active = false;
      this.openingAnim.startTime = -1;
      this.openingAnim.dicePulseFired = false;
      this.victoryAnim.active = false;
      this.victoryAnim.startTime = -1;
      this.hideVictoryRings();
      this.hideTrailOrbs();
      this.hideEffectRings();
      this.hideAllSpecialProps();
      this.liveCallout.active = false;
      this.resetFocusCamera();
      for (const slot of this.pawnSlots) {
        slot.visible = false;
        slot.root.visible = false;
        slot.shieldGroup.visible = false;
        slot.restGroup.visible = false;
        this.setActiveRingVisible(slot, false);
      }
      this.allowHumanRollGlow = false;
      this.diceIdleActive = false;
      this.setTrayHaloVisible(false);
      this.visibleDiceCount = 1;
      this.applyDiceRestTransform();
      this.needsRender = true;
      return;
    }

    this.playerCount = snapshot.playerCount;

    // Rebuild 3D course dynamically if length changed ('short' <-> 'standard')
    if (snapshot.courseLength !== this.courseLength) {
      this.rebuildCourseBoard(snapshot.courseLength);
    }

    // Ensure every active seat has its up-to-date 3D SkinnedFigure & status badges
    const activeSeatIds = new Set<number>();
    for (let i = 0; i < snapshot.seats.length; i++) {
      const seat = snapshot.seats[i];
      const slot = this.pawnSlots[seat.seat];
      if (!slot) continue;
      activeSeatIds.add(seat.seat);
      slot.visible = true;
      slot.colorIndex = seat.colorIndex;
      slot.pedestalTeamMesh.material = this.teamPrimaryMats[seat.colorIndex];
      slot.shielded = seat.shielded;
      slot.skipTurns = seat.skipTurns;
      slot.isActiveTurn = seat.seat === activeSeat && snapshot.phase === 'awaiting_roll';
      slot.shieldGroup.visible = this.showsShield(slot);
      slot.restGroup.visible = this.showsRest(slot);
      this.ensureSeatFigure(slot, seat);
    }

    for (let i = 0; i < this.pawnSlots.length; i++) {
      if (!activeSeatIds.has(i)) {
        const slot = this.pawnSlots[i];
        slot.visible = false;
        slot.root.visible = false;
        slot.shieldGroup.visible = false;
        slot.restGroup.visible = false;
        this.setActiveRingVisible(slot, false);
      }
    }

    // Sync dice resting display & strictly gate tray glow to interactive human rolls
    const currentTurnSeat = snapshot.seats[activeSeat];
    const humanReady =
      canHumanRoll ??
      Boolean(
        snapshot.phase === 'awaiting_roll' &&
          currentTurnSeat?.isHuman &&
          currentTurnSeat.skipTurns === 0,
      );
    this.allowHumanRollGlow = humanReady;
    this.diceIdleActive =
      humanReady &&
      !this.diceAnim.active &&
      !this.stepAnim.active &&
      !this.showcaseAnim.active;

    if (!this.diceAnim.active) {
      if (!this.stepAnim.active && !this.showcaseAnim.active) {
        if (currentTurnSeat?.doubleDiceReady) {
          this.visibleDiceCount = 2;
        } else if (
          snapshot.phase === 'awaiting_roll' &&
          !currentTurnSeat?.doubleDiceReady
        ) {
          this.visibleDiceCount = 1;
        }
        if (currentTurnSeat?.fixedDiceValue !== null && currentTurnSeat?.fixedDiceValue !== undefined) {
          this.lastDiceValues[0] = clamp(Math.round(currentTurnSeat.fixedDiceValue), 1, 6);
        }
      }
      if (!this.openingAnim.active) {
        this.applyDiceRestTransform();
        this.setTrayHaloVisible(this.diceIdleActive);
      }
    }

    // Only overwrite display tiles when neither dice nor step/showcase animations are in progress
    if (!this.diceAnim.active && !this.stepAnim.active && !this.showcaseAnim.active) {
      for (let i = 0; i < snapshot.seats.length; i++) {
        const seat = snapshot.seats[i];
        this.displayTiles[seat.seat] = clamp(seat.tileIndex, 0, this.tiles.length - 1);
      }
      if (!this.openingAnim.active) {
        this.syncPawnsFromDisplayTiles();
      }
    }

    this.needsRender = true;
  }

  setPlayerAppearance(appearance: ManorOwner3DAppearance): void {
    if (this.disposed) return;
    this.playerAppearance = { ...appearance };
    const slot0 = this.pawnSlots[0];
    if (!slot0) return;
    const seat0 = this.snapshot?.seats[0];
    if (seat0 || slot0.rigged) {
      this.rebuildPlayerFigure(slot0);
      this.needsRender = true;
    }
  }

  startOpeningAnimation(speedMultiplier: 1 | 2 = 1): void {
    if (this.disposed) return;
    if (this.victoryAnim.active) this.stopVictoryCelebration();
    if (this.openingAnim.active) this.stopOpeningAnimation();

    const speed = speedMultiplier === 2 ? 2 : 1;
    if (this.snapshot) {
      for (let i = 0; i < this.snapshot.seats.length; i++) {
        const s = this.snapshot.seats[i];
        this.displayTiles[s.seat] = clamp(s.tileIndex, 0, this.tiles.length - 1);
      }
      this.syncPawnsFromDisplayTiles();
    }

    this.openingAnim.active = true;
    this.openingAnim.startTime = -1;
    this.openingAnim.speedMultiplier = speed;
    this.openingAnim.pawnIntervalMs = 95 / speed;
    this.openingAnim.pawnDropMs = 360 / speed;
    this.openingAnim.diceDelayMs = 240 / speed;
    this.openingAnim.diceDropMs = 380 / speed;
    this.openingAnim.totalMs = Math.round(780 / speed);
    this.openingAnim.dicePulseFired = false;

    this.applyOpeningFrame(0, -1);
    this.needsRender = true;
  }

  stopOpeningAnimation(): void {
    if (this.disposed) return;
    this.openingAnim.active = false;
    this.openingAnim.startTime = -1;
    this.openingAnim.dicePulseFired = false;
    this.resetFocusCamera();

    if (!this.diceAnim.active) {
      this.diceIdleActive =
        this.computeCanShowDiceIdleGlow() && !this.stepAnim.active && !this.showcaseAnim.active;
      this.applyDiceRestTransform();
      this.setTrayHaloVisible(this.diceIdleActive);
    }
    if (!this.stepAnim.active && !this.showcaseAnim.active) {
      this.syncPawnsFromDisplayTiles();
    }
    this.needsRender = true;
  }

  startDiceRoll(
    diceValues: readonly number[],
    colorIndex: LudoColorIndex,
    speedMultiplier: 1 | 2 = 1,
  ): void {
    if (this.disposed) return;

    const speed = speedMultiplier === 2 ? 2 : 1;
    const count: 1 | 2 = diceValues.length >= 2 ? 2 : 1;
    const v0 = clamp(Math.round(diceValues[0] ?? 1), 1, 6);
    const v1 = clamp(Math.round(diceValues[1] ?? v0), 1, 6);

    this.visibleDiceCount = count;
    this.lastDiceValues = [v0, v1];

    this.diceAnim.active = true;
    this.diceAnim.startTime = -1;
    this.diceAnim.durationMs = Math.round(740 / speed);
    this.diceAnim.diceCount = count;
    this.diceAnim.colorIndex = colorIndex;
    this.diceAnim.impactFired = false;

    const launchSide = colorIndex === 0 || colorIndex === 1 ? -1 : 1;

    for (let i = 0; i < 2; i++) {
      const unit = this.diceUnits[i];
      const show = i < count;
      unit.group.visible = show;
      unit.shadow.visible = show;
      if (!show) continue;

      const face = i === 0 ? v0 : v1;
      unit.face = face;
      unit.restX = count === 1 ? 0 : i === 0 ? -DUAL_DIE_OFFSET_X : DUAL_DIE_OFFSET_X;
      unit.restYaw =
        ((face * 1.13 + colorIndex * 0.67 + i * 0.85) % (Math.PI * 0.45)) - Math.PI * 0.225;
      unit.startX = unit.restX + launchSide * 1.15 + (i === 0 ? -0.18 : 0.18);
      unit.startZ = TRAY_CENTER_Z + 0.35 + (i === 0 ? -0.1 : 0.12);
      unit.startQuat.copy(unit.body.quaternion);
      setFaceUpQuaternion(face, unit.restYaw, unit.endQuat, this.tmpQuatA);
      unit.spinAxis
        .set(i === 0 ? 0.85 : -0.75, 0.45, i === 0 ? 0.62 : 0.78)
        .normalize();
      unit.spinRadians = Math.PI * (5.2 + ((face + i) % 3) * 0.68);

      unit.group.position.set(unit.startX, DIE_REST_Y + 0.55, unit.startZ);
      unit.shadow.position.set(unit.startX, TRAY_FELT_Y + 0.008, unit.startZ);
      unit.shadow.scale.setScalar(0.8);
    }

    this.diceIdleActive = false;
    this.setTrayHaloVisible(false);
    this.trayPulseOutline.visible = false;
    this.trayPulse.visible = false;
    this.trayPulseStartMs = -1;
    // Smoothly pull back to overview if lingering from a previous close-up
    if (this.focusCam.active || this.focusCam.rawBlend > 0) {
      this.focusCam.active = false;
      this.focusCam.holdUntilMs = 0;
      this.focusCam.speedMultiplier = speed;
    }
    this.needsRender = true;
  }

  startItemShowcase(
    seat: number,
    item: SugorokuItemId,
    speedMultiplier: 1 | 2 = 1,
    onStepSfx?: SugorokuBoard3DSfxCallback,
  ): void {
    if (this.disposed) return;
    if (this.openingAnim.active) this.stopOpeningAnimation();
    if (this.stepAnim.active) {
      this.stepAnim.active = false;
      this.stepAnim.steps = [];
      this.stepAnim.onStepSfx = null;
      this.stepAnim.context = null;
    }

    const speed = speedMultiplier === 2 ? 2 : 1;
    const baseActionMs = item === 'remoteDice' ? 680 : item === 'doubleDice' || item === 'luckyShield' ? 720 : 540;
    const lockMs = Math.round(220 / speed);
    const announceMs = Math.round(480 / speed);
    const cueMs = lockMs + announceMs;
    const calloutAppearMs = Math.round(160 / speed);
    const actionDurMs = Math.max(260, Math.round(baseActionMs / speed));

    this.showcaseAnim.active = true;
    this.showcaseAnim.startTime = -1;
    this.showcaseAnim.cueMs = cueMs;
    this.showcaseAnim.calloutAppearMs = calloutAppearMs;
    this.showcaseAnim.actionDurMs = actionDurMs;
    this.showcaseAnim.durationMs = cueMs + actionDurMs;
    this.showcaseAnim.speedMultiplier = speed;
    this.showcaseAnim.seat = clamp(seat, 0, MAX_SEATS - 1);
    this.showcaseAnim.item = item;
    this.showcaseAnim.onStepSfx = onStepSfx ?? null;
    this.showcaseAnim.started = false;
    this.showcaseAnim.trayPulseFired = false;
    this.showcaseAnim.signalFired = 0;

    this.liveCallout.active = false;
    this.diceIdleActive = false;
    this.setTrayHaloVisible(false);
    this.hideAllSpecialProps();
    this.syncPawnsFromDisplayTiles();

    const slot = this.pawnSlots[this.showcaseAnim.seat];
    if (slot && slot.visible) {
      this.requestFocusCamera(
        slot.restX,
        slot.restY + 0.85,
        slot.restZ,
        5.05,
        25.5,
        0.175,
        speed,
      );
    }
    this.needsRender = true;
  }

  startStepSequence(
    steps: readonly SugorokuStepAnimation[],
    speedMultiplier: 1 | 2 = 1,
    onStepSfx?: SugorokuBoard3DSfxCallback,
    context?: SugorokuStepSequenceContext,
  ): void {
    if (this.disposed) return;
    if (this.openingAnim.active) this.stopOpeningAnimation();
    if (this.showcaseAnim.active) {
      this.showcaseAnim.active = false;
      this.showcaseAnim.onStepSfx = null;
    }

    const speed = speedMultiplier === 2 ? 2 : 1;

    if (!steps || steps.length === 0) {
      this.stepAnim.active = false;
      this.stepAnim.steps = [];
      this.stepAnim.onStepSfx = null;
      this.stepAnim.context = null;
      this.hideAllSpecialProps();
      if (this.snapshot) {
        for (let i = 0; i < this.snapshot.seats.length; i++) {
          const s = this.snapshot.seats[i];
          this.displayTiles[s.seat] = clamp(s.tileIndex, 0, this.tiles.length - 1);
        }
        this.syncPawnsFromDisplayTiles();
      }
      this.needsRender = true;
      return;
    }

    // 1. Derive exact locked starting display tile for every seat before step 0 runs
    const maxTile = this.tiles.length - 1;
    const lockedStart = this.displayTiles.slice();
    if (this.snapshot) {
      for (let i = 0; i < this.snapshot.seats.length; i++) {
        const seat = this.snapshot.seats[i];
        if (lockedStart[seat.seat] === undefined) {
          lockedStart[seat.seat] = clamp(seat.tileIndex, 0, maxTile);
        }
      }
    }

    const firstTouchHandled = new Set<number>();
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      if (st.kind === 'walk') {
        if (!firstTouchHandled.has(st.seat) && st.path.length > 0) {
          firstTouchHandled.add(st.seat);
          const cur = lockedStart[st.seat] ?? 0;
          if (Math.abs(cur - st.path[0]) !== 1) {
            lockedStart[st.seat] = clamp(st.path[0] - 1, 0, maxTile);
          }
        }
      } else if (st.kind === 'boost' || st.kind === 'slip') {
        if (!firstTouchHandled.has(st.seat)) {
          firstTouchHandled.add(st.seat);
          lockedStart[st.seat] = clamp(st.fromTile, 0, maxTile);
        }
      } else if (st.kind === 'swap') {
        for (let m = 0; m < st.moves.length; m++) {
          const mv = st.moves[m];
          if (!firstTouchHandled.has(mv.seat)) {
            firstTouchHandled.add(mv.seat);
            lockedStart[mv.seat] = clamp(mv.fromTile, 0, maxTile);
          }
        }
      }
    }

    for (let s = 0; s < MAX_SEATS; s++) {
      this.displayTiles[s] = clamp(lockedStart[s] ?? 0, 0, maxTile);
    }

    // 2. Compile sequential timeline with three-beat choreography (Beat 1 lock -> Beat 2 callout -> Beat 3 effect)
    const simTiles = this.displayTiles.slice();
    const compiled: CompiledStep[] = [];
    let cursorMs = 0;
    let prevFocusKey = '';

    const computeCueTiming = (focusKey: string): { cueMs: number; calloutAppearMs: number } => {
      const chained = focusKey !== '' && focusKey === prevFocusKey;
      const lockMs = Math.round((chained ? 120 : 220) / speed);
      const announceMs = Math.round(480 / speed);
      const calloutAppearMs = Math.round((chained ? 80 : 160) / speed);
      prevFocusKey = focusKey;
      return { cueMs: lockMs + announceMs, calloutAppearMs };
    };

    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      if (st.kind === 'walk') {
        if (st.path.length === 0) continue;
        prevFocusKey = '';
        const fromTiles: number[] = [];
        const toTiles: number[] = [];
        let cur = simTiles[st.seat] ?? 0;
        for (let k = 0; k < st.path.length; k++) {
          const nxt = clamp(st.path[k], 0, maxTile);
          fromTiles.push(cur);
          toTiles.push(nxt);
          cur = nxt;
        }
        simTiles[st.seat] = cur;
        const hopMs = Math.max(95, Math.round(215 / speed));
        const dur = hopMs * toTiles.length;
        compiled.push({
          kind: 'walk',
          origStepIndex: i,
          seat: st.seat,
          fromTiles,
          toTiles,
          bounced: Boolean(st.bounced),
          hopMs,
          startMs: cursorMs,
          endMs: cursorMs + dur,
          lastHopFired: -1,
          startCaptured: false,
          startX: 0,
          startZ: 0,
          startPedestalScale: 1,
          startFigureScale: baseFigureScaleFor(this.courseLength),
          finished: false,
        });
        cursorMs += dur;
      } else if (
        st.kind === 'boost' &&
        st.reason === 'event' &&
        context?.surpriseEvent === 'tailwindAll'
      ) {
        // Group consecutive tailwindAll event boosts into a joyous simultaneous balloon parade!
        const origIdx = i;
        const moves: { seat: number; fromTile: number; toTile: number }[] = [];
        let j = i;
        while (j < steps.length) {
          const cand = steps[j];
          if (cand.kind === 'boost' && cand.reason === 'event') {
            const fromT = clamp(cand.fromTile, 0, maxTile);
            const toT = clamp(cand.toTile, 0, maxTile);
            simTiles[cand.seat] = toT;
            moves.push({ seat: cand.seat, fromTile: fromT, toTile: toT });
            j += 1;
          } else {
            break;
          }
        }
        i = j - 1;
        const { cueMs, calloutAppearMs } = computeCueTiming('multi');
        const actionDurMs = Math.max(320, Math.round(780 / speed));
        const dur = cueMs + actionDurMs;
        compiled.push({
          kind: 'balloonGroup',
          origStepIndex: origIdx,
          moves,
          startMs: cursorMs,
          cueMs,
          calloutAppearMs,
          actionDurMs,
          endMs: cursorMs + dur,
          started: false,
          finished: false,
        });
        cursorMs += dur;
      } else if (st.kind === 'boost') {
        const fromT = clamp(st.fromTile, 0, maxTile);
        const toT = clamp(st.toTile, 0, maxTile);
        simTiles[st.seat] = toT;
        const isRocket = st.reason === 'rocket' || context?.usedItem === 'rocketDash';
        const isRainbow = st.reason === 'event' && context?.surpriseEvent === 'rainbowBridge';
        const { cueMs, calloutAppearMs } = computeCueTiming(`seat:${st.seat}`);
        const baseDur = isRocket ? 760 : isRainbow ? 820 : 620;
        const actionDurMs = Math.max(260, Math.round(baseDur / speed));
        const dur = cueMs + actionDurMs;
        compiled.push({
          kind: 'boost',
          origStepIndex: i,
          seat: st.seat,
          fromTile: fromT,
          toTile: toT,
          reason: st.reason,
          startMs: cursorMs,
          cueMs,
          calloutAppearMs,
          actionDurMs,
          endMs: cursorMs + dur,
          started: false,
          finished: false,
          sonicFired: 0,
        });
        cursorMs += dur;
      } else if (st.kind === 'slip') {
        const fromT = clamp(st.fromTile, 0, maxTile);
        const toT = clamp(st.toTile, 0, maxTile);
        simTiles[st.seat] = toT;
        const { cueMs, calloutAppearMs } = computeCueTiming(`seat:${st.seat}`);
        const actionDurMs = Math.max(280, Math.round(680 / speed));
        const dur = cueMs + actionDurMs;
        compiled.push({
          kind: 'slip',
          origStepIndex: i,
          seat: st.seat,
          fromTile: fromT,
          toTile: toT,
          reason: st.reason,
          startMs: cursorMs,
          cueMs,
          calloutAppearMs,
          actionDurMs,
          endMs: cursorMs + dur,
          started: false,
          finished: false,
          shakeFired: false,
        });
        cursorMs += dur;
      } else if (st.kind === 'swap') {
        if (st.moves.length === 0) continue;
        const moves = st.moves.map((m) => ({
          seat: m.seat,
          fromTile: clamp(m.fromTile, 0, maxTile),
          toTile: clamp(m.toTile, 0, maxTile),
        }));
        for (let m = 0; m < moves.length; m++) {
          simTiles[moves[m].seat] = moves[m].toTile;
        }
        const { cueMs, calloutAppearMs } = computeCueTiming('multi');
        const actionDurMs = Math.max(340, Math.round(800 / speed));
        const dur = cueMs + actionDurMs;
        compiled.push({
          kind: 'swap',
          origStepIndex: i,
          moves,
          reason: st.reason,
          startMs: cursorMs,
          cueMs,
          calloutAppearMs,
          actionDurMs,
          endMs: cursorMs + dur,
          started: false,
          finished: false,
        });
        cursorMs += dur;
      } else if (
        st.kind === 'shieldBlock' ||
        st.kind === 'gainItem' ||
        st.kind === 'restSet' ||
        st.kind === 'bonusRoll'
      ) {
        const { cueMs, calloutAppearMs } = computeCueTiming(`seat:${st.seat}`);
        const baseDur = st.kind === 'gainItem' ? 680 : st.kind === 'bonusRoll' ? 620 : st.kind === 'restSet' ? 640 : 600;
        const actionDurMs = Math.max(240, Math.round(baseDur / speed));
        const dur = cueMs + actionDurMs;
        compiled.push({
          kind: st.kind,
          origStepIndex: i,
          seat: st.seat,
          startMs: cursorMs,
          cueMs,
          calloutAppearMs,
          actionDurMs,
          endMs: cursorMs + dur,
          started: false,
          popBurstFired: false,
        });
        cursorMs += dur;
      }
    }

    if (compiled.length === 0) {
      this.stepAnim.active = false;
      this.stepAnim.context = null;
      this.liveCallout.active = false;
      this.syncPawnsFromDisplayTiles();
      this.needsRender = true;
      return;
    }

    this.stepAnim.active = true;
    this.stepAnim.startTime = -1;
    this.stepAnim.lastFrameNow = -1;
    this.stepAnim.totalMs = cursorMs;
    this.stepAnim.speedMultiplier = speed;
    this.stepAnim.steps = compiled;
    this.stepAnim.onStepSfx = onStepSfx ?? null;
    this.stepAnim.context = context ? { ...context } : null;
    this.stepAnim.eventBurstFired = false;

    this.liveCallout.active = false;
    this.diceIdleActive = false;
    this.setTrayHaloVisible(false);
    this.hideTrailOrbs();
    this.hideAllSpecialProps();
    this.syncPawnsFromDisplayTiles();
    this.needsRender = true;
  }

  startVictoryCelebration(
    winnerSeat: number,
    winnerColorIndex: LudoColorIndex,
    speedMultiplier: 1 | 2 = 1,
  ): void {
    if (this.disposed) return;
    if (this.openingAnim.active) this.stopOpeningAnimation();
    if (this.victoryAnim.active) this.stopVictoryCelebration();

    const speed = speedMultiplier === 2 ? 2 : 1;
    if (this.snapshot) {
      for (let i = 0; i < this.snapshot.seats.length; i++) {
        const s = this.snapshot.seats[i];
        this.displayTiles[s.seat] = clamp(s.tileIndex, 0, this.tiles.length - 1);
      }
      this.syncPawnsFromDisplayTiles();
    }

    this.victoryAnim.active = true;
    this.victoryAnim.startTime = -1;
    this.victoryAnim.winnerSeat = winnerSeat;
    this.victoryAnim.winnerColorIndex = winnerColorIndex;
    this.victoryAnim.speedMultiplier = speed;
    this.victoryAnim.cycleMs = Math.round(1250 / speed);
    this.victoryAnim.settled = false;

    if (this.victoryRings[0]) {
      this.victoryRings[0].mat.color.setHex(TEAM_PALETTES[winnerColorIndex].glow);
    }
    if (this.victoryRings[1]) {
      this.victoryRings[1].mat.color.setHex(VICTORY_GOLD_COLOR);
    }

    this.applyVictoryFrame(0, this.graphics.mahjongPulseFps > 0);
    this.needsRender = true;
  }

  stopVictoryCelebration(): void {
    if (this.disposed) return;
    this.victoryAnim.active = false;
    this.victoryAnim.startTime = -1;
    this.hideVictoryRings();
    this.syncPawnsFromDisplayTiles();
    this.needsRender = true;
  }

  isAnimating(): boolean {
    return this.diceAnim.active || this.stepAnim.active || this.showcaseAnim.active;
  }

  pickDice(clientX: number, clientY: number): boolean {
    if (this.disposed || !this.visible) return false;
    if (this.viewport.width <= 0 || this.viewport.height <= 0) return false;

    this.setRayFromCssPixel(clientX, clientY);
    const hits = this.raycaster.intersectObject(this.diceHitMesh, false);
    return hits.length > 0;
  }

  /** Seats that can be tapped as an item target, ringed in `ringColor`. Pass an empty list to end picking. */
  setTargetSeats(seats: readonly number[], ringColor: number): void {
    if (this.disposed) return;
    const prev = this.targetSeats;
    if (
      prev.length === seats.length &&
      seats.every((seat, i) => seat === prev[i]) &&
      (seats.length === 0 || ringColor === this.targetRingColor)
    ) {
      return;
    }
    this.targetSeats = seats.slice();
    this.targetRingColor = ringColor;
    this.needsRender = true;
  }

  pickTargetSeat(clientX: number, clientY: number): number | null {
    if (this.disposed || !this.visible || this.targetSeats.length === 0) return null;
    if (this.viewport.width <= 0 || this.viewport.height <= 0) return null;

    this.setRayFromCssPixel(clientX, clientY);
    let nearestSeat: number | null = null;
    let nearestDistance = Infinity;
    for (const seat of this.targetSeats) {
      const slot = this.pawnSlots[seat];
      if (!slot || !slot.visible) continue;
      slot.hitMesh.updateWorldMatrix(true, false);
      const hit = this.raycaster.intersectObject(slot.hitMesh, false)[0];
      if (hit && hit.distance < nearestDistance) {
        nearestDistance = hit.distance;
        nearestSeat = seat;
      }
    }
    return nearestSeat;
  }

  getSeatAnchors(): LudoBoard3DAnchors {
    this.baseCamera.updateMatrixWorld();
    const pts = this.isPortraitViewport() ? PORTRAIT_COLOR_ANCHORS : LANDSCAPE_COLOR_ANCHORS;
    if (this.playerCount === 2) {
      return {
        seat0: this.projectWorldPoint(pts[0]),
        seat1: this.projectWorldPoint(pts[2]),
        seat2: null,
        seat3: null,
        center: this.projectWorldPoint(ANCHOR_CENTER),
      };
    }
    return {
      seat0: this.projectWorldPoint(pts[0]),
      seat1: this.projectWorldPoint(pts[1]),
      seat2: this.projectWorldPoint(pts[2]),
      seat3: this.projectWorldPoint(pts[3]),
      center: this.projectWorldPoint(ANCHOR_CENTER),
    };
  }

  getActiveCalloutAnchor(): SugorokuActiveCalloutAnchor | null {
    if (this.disposed || !this.visible) return null;
    if (!this.showcaseAnim.active && !this.stepAnim.active) return null;
    const lc = this.liveCallout;
    if (!lc.active || lc.alpha <= 0.01) return null;
    if (this.viewport.width <= 0 || this.viewport.height <= 0) return null;

    // Project overhead point using LIVE close-up camera (this.camera)
    this.camera.updateMatrixWorld();
    this.tmpProj.set(lc.worldX, lc.worldY, lc.worldZ).project(this.camera);
    const x = (this.tmpProj.x * 0.5 + 0.5) * this.viewport.width;
    const y = (-this.tmpProj.y * 0.5 + 0.5) * this.viewport.height;
    if (
      !Number.isFinite(x) ||
      !Number.isFinite(y) ||
      this.tmpProj.z < -1 ||
      this.tmpProj.z > 1
    ) {
      return null;
    }

    return {
      stepIndex: lc.stepIndex,
      x,
      y,
      alpha: lc.alpha,
      scale: lc.scale,
      accentColor: lc.accentColor,
    };
  }

  update(now: number, paused = false): boolean {
    if (this.disposed) return false;

    if (paused) {
      if (this.idlePauseStartMs < 0) this.idlePauseStartMs = now;
    } else if (this.idlePauseStartMs >= 0) {
      this.idlePausedTotalMs += now - this.idlePauseStartMs;
      this.idlePauseStartMs = -1;
    }
    const idleNow = (paused ? this.idlePauseStartMs : now) - this.idlePausedTotalMs;

    const pulseFps = this.graphics.mahjongPulseFps;
    const animated = pulseFps > 0;
    let changed = false;

    // 1. Advance dual 3D dice roll physics
    if (this.diceAnim.active) {
      this.stepDiceRollAnim(now);
      changed = true;
    }

    // 2. Advance front dice tray touchdown pulse ring
    if (this.trayPulseStartMs >= 0) {
      const elapsed = Math.max(0, now - this.trayPulseStartMs);
      const dur = 480;
      if (elapsed >= dur) {
        this.trayPulseOutline.visible = false;
        this.trayPulse.visible = false;
        this.trayPulseStartMs = -1;
      } else {
        const t = elapsed / dur;
        const eased = 1 - (1 - t) * (1 - t);
        const s = 0.85 + eased * 0.95;
        this.trayPulseOutline.visible = true;
        this.trayPulseOutline.scale.setScalar(s);
        this.trayPulseOutlineMat.opacity = 0.88 * (1 - t);
        this.trayPulse.visible = true;
        this.trayPulse.scale.setScalar(s);
        this.trayPulseMat.opacity = 0.94 * (1 - t);
      }
      changed = true;
    }

    // 3. Advance non-displacement item showcase & Sugoroku multi-step character animations
    if (this.showcaseAnim.active) {
      this.stepShowcaseAnim(now);
      changed = true;
    }
    if (this.stepAnim.active) {
      this.stepSequenceAnim(now);
      changed = true;
    }

    // 4. Advance expanding tile effect rings, sonic boom rings, holographic signal rings & confetti
    let hasRunningEffect = false;
    if (this.stepRingPool(this.effectRings, now)) {
      hasRunningEffect = true;
      changed = true;
    }
    if (this.stepRingPool(this.sonicRings, now)) {
      hasRunningEffect = true;
      changed = true;
    }
    if (this.stepRingPool(this.signalRings, now)) {
      hasRunningEffect = true;
      changed = true;
    }
    if (this.stepConfetti(now)) {
      hasRunningEffect = true;
      changed = true;
    }

    // 5. Advance opening drop-in & victory celebration choreography
    if (this.openingAnim.active) {
      this.stepOpeningAnim(now);
      changed = true;
    }
    if (this.victoryAnim.active) {
      const moving = animated || !this.victoryAnim.settled;
      // A settled pose is only re-applied when the frame is redrawn anyway
      if (moving || changed || this.needsRender) this.stepVictoryAnim(now, animated);
      if (moving) changed = true;
    }

    // 6. Advance miniature toy close-up camera rig (continues smoothly pulling back after step ends!)
    const focusMoving = this.focusCam.active || this.focusCam.rawBlend > 0.0001;
    if (focusMoving) {
      this.stepFocusCamera(now);
      changed = true;
    }

    if (!this.visible) {
      return false;
    }

    // 7. Idle breathing, active-turn halo, shield orbit & tea-break motion
    //    Skip idle pulse updates when paused, at pulseFps === 0, or when no idle dynamic element exists.
    let hasIdleDynamic = this.diceIdleActive;
    if (!hasIdleDynamic) {
      for (let i = 0; i < this.pawnSlots.length; i++) {
        const slot = this.pawnSlots[i];
        if (slot.visible && (slot.isActiveTurn || slot.shielded || slot.skipTurns > 0)) {
          hasIdleDynamic = true;
          break;
        }
      }
    }

    const allowIdlePulse = !paused && animated && hasIdleDynamic;
    const pulseDue = allowIdlePulse && this.idlePulse.due(idleNow, pulseFps);

    if (pulseDue || changed || this.needsRender) {
      if (allowIdlePulse) this.idlePulse.commit(idleNow, pulseFps);
      this.stepIdleVisuals(idleNow, now, animated);
      if (pulseDue) changed = true;
    }

    if (changed) {
      this.needsRender = true;
    }

    return (
      this.needsRender ||
      this.isAnimating() ||
      this.openingAnim.active ||
      (this.victoryAnim.active && !this.victoryAnim.settled) ||
      this.trayPulseStartMs >= 0 ||
      hasRunningEffect ||
      this.focusCam.active ||
      this.focusCam.rawBlend > 0.0001 ||
      !this.bufferFits()
    );
  }

  render(): void {
    if (this.disposed || !this.visible) return;
    this.host.syncGraphicsIfNeeded();
    if (this.contextLost || this.host.contextLost || this.renderer.getContext().isContextLost()) {
      return;
    }
    if (this.viewport.width <= 0 || this.viewport.height <= 0) return;

    this.fitBuffer();
    const r = this.renderer;
    const prevToneMapping = r.toneMapping;
    const prevExposure = r.toneMappingExposure;
    const prevShadowEnabled = r.shadowMap.enabled;
    const prevAutoClear = r.autoClear;
    const prevColorSpace = r.outputColorSpace;

    r.setRenderTarget(null);
    r.setScissorTest(false);
    r.setPixelRatio(1);
    r.setViewport(0, 0, r.domElement.width, r.domElement.height);
    r.autoClear = true;
    r.outputColorSpace = T.SRGBColorSpace;
    r.toneMapping = T.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.04;
    r.shadowMap.enabled = false;
    r.setClearColor(this.clearColor, 1);

    r.render(this.scene, this.camera);
    if (!this.effectShadersCompiled) {
      // Hidden effect materials would otherwise compile mid-animation. Runs after the first draw
      // (it never waits on programs it does not use) and before the state below is restored: tone
      // mapping and output color space are part of the program key.
      r.compile(this.scene, this.camera);
      this.effectShadersCompiled = true;
    }

    r.toneMapping = prevToneMapping;
    r.toneMappingExposure = prevExposure;
    r.shadowMap.enabled = prevShadowEnabled;
    r.autoClear = prevAutoClear;
    r.outputColorSpace = prevColorSpace;

    this.needsRender = false;
    canvasPresented('scene', r.getContext());
  }

  releaseBackgroundResources(): void {
    if (this.disposed) return;
    this.needsRender = true;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.diceAnim.active = false;
    this.stepAnim.active = false;
    this.stepAnim.steps = [];
    this.stepAnim.onStepSfx = null;
    this.stepAnim.context = null;
    this.showcaseAnim.active = false;
    this.showcaseAnim.onStepSfx = null;
    this.liveCallout.active = false;
    this.openingAnim.active = false;
    this.victoryAnim.active = false;
    this.focusCam.active = false;
    this.focusCam.rawBlend = 0;

    if (this.visible) {
      this.visible = false;
      this.host.hideCanvas();
    }

    this.unsubscribeHost?.();
    this.unsubscribeHost = null;
    this.unsubscribeGraphics?.();
    this.unsubscribeGraphics = null;

    // Dispose all dynamic SkinnedFigure rigs
    for (let i = 0; i < this.pawnSlots.length; i++) {
      const slot = this.pawnSlots[i];
      if (slot.rigged) {
        slot.rigged.dispose();
        slot.rigged = null;
      }
      slot.rigKey = '';
    }
    this.pawnSlots.length = 0;

    // Dispose dynamic course resources
    this.disposeCourseResources();

    // Dispose permanent GPU resources
    for (const geo of this.ownedGeometries) geo.dispose();
    this.ownedGeometries.length = 0;

    for (const mat of this.ownedMaterials) mat.dispose();
    this.ownedMaterials.length = 0;

    for (const tex of this.ownedTextures) tex.dispose();
    this.ownedTextures.length = 0;

    if (this.tableWoodTexture) {
      this.tableWoodTexture.dispose();
      this.tableWoodTexture = null;
    }

    for (const canvas of this.ownedCanvases) {
      canvas.width = 0;
      canvas.height = 0;
    }
    this.ownedCanvases.length = 0;

    this.diceUnits.length = 0;
    this.diceFaceMaterialsRef.length = 0;
    this.trailOrbs.length = 0;
    this.trailOrbMats.length = 0;
    this.trailOrbOutlineMats.length = 0;
    this.effectRings.length = 0;
    this.sonicRings.length = 0;
    this.signalRings.length = 0;
    this.swapRings.length = 0;
    this.balloonGroups.length = 0;
    this.confettiPool.length = 0;
    this.victoryRings.length = 0;
    this.scene.clear();
  }

  // ── Resource Tracking Helpers ──────────────────────────────────────────────

  private trackGeo<G extends T.BufferGeometry>(geo: G): G {
    this.ownedGeometries.push(geo);
    return geo;
  }

  private trackMat<M extends T.Material>(mat: M): M {
    this.ownedMaterials.push(mat);
    return mat;
  }

  private trackCourseGeo<G extends T.BufferGeometry>(geo: G): G {
    this.courseGeometries.push(geo);
    return geo;
  }

  private trackCourseMat<M extends T.Material>(mat: M): M {
    this.courseMaterials.push(mat);
    return mat;
  }

  private disposeCourseResources(): void {
    this.windmillBlades = null;
    this.courseGroup.clear();

    for (const geo of this.courseGeometries) geo.dispose();
    this.courseGeometries.length = 0;

    for (const mat of this.courseMaterials) mat.dispose();
    this.courseMaterials.length = 0;

    for (const tex of this.courseTextures) tex.dispose();
    this.courseTextures.length = 0;

    for (const canvas of this.courseCanvases) {
      canvas.width = 0;
      canvas.height = 0;
    }
    this.courseCanvases.length = 0;
  }

  private isPortraitViewport(): boolean {
    return this.viewport.height > this.viewport.width || this.viewport.width < 680;
  }

  private maxAnisotropy(): number {
    return Math.max(
      1,
      Math.min(this.graphics.mahjongAnisotropy, this.renderer.capabilities.getMaxAnisotropy()),
    );
  }

  private refreshTexturesForRenderer(): void {
    const aniso = this.maxAnisotropy();
    for (const tex of this.ownedTextures) {
      tex.anisotropy = aniso;
      tex.needsUpdate = true;
    }
    for (const tex of this.courseTextures) {
      tex.anisotropy = aniso;
      tex.needsUpdate = true;
    }
    if (this.tableWoodTexture) {
      this.tableWoodTexture.anisotropy = aniso;
      this.tableWoodTexture.needsUpdate = true;
    }
  }

  private bufferSize(): { width: number; height: number } {
    const { width, height } = this.viewport;
    const dpr = Math.min(
      globalThis.devicePixelRatio || 1,
      2,
      Math.sqrt(this.graphics.mahjongPixels / (width * height)),
    );
    return {
      width: Math.max(1, Math.round(width * dpr)),
      height: Math.max(1, Math.round(height * dpr)),
    };
  }

  private bufferFits(): boolean {
    const { width, height } = this.bufferSize();
    return this.renderer.domElement.width === width && this.renderer.domElement.height === height;
  }

  private fitBuffer(): void {
    if (this.bufferFits()) return;
    const { width, height } = this.bufferSize();
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(width, height, false);
  }

  private loadTableWoodTexture(): void {
    const tex = loadTexture('art/boardgame/table-wood.webp', () => {
      if (this.disposed) return;
      this.surroundMaterial.map = tex;
      this.surroundMaterial.color.setHex(0xffffff);
      this.surroundMaterial.needsUpdate = true;
      this.needsRender = true;
    });
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = T.ClampToEdgeWrapping;
    tex.wrapT = T.ClampToEdgeWrapping;
    tex.repeat.set(0.84, 0.78);
    tex.offset.set(0.08, 0.11);
    tex.anisotropy = this.maxAnisotropy();
    this.tableWoodTexture = tex;
  }

  // ── Scene Construction ─────────────────────────────────────────────────────

  private buildTableFrameAndDiceTray(batch: StaticMergeBatch): void {
    // 1a. Warm walnut far floor
    const farFloorGeo = this.trackGeo(new T.PlaneGeometry(SURROUND_SIZE * 1.4, SURROUND_SIZE * 1.4));
    farFloorGeo.rotateX(-Math.PI * 0.5);
    const farFloorMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0x4b2a16, roughness: 0.72, metalness: 0.04 }),
    );
    const farFloorMesh = new T.Mesh(farFloorGeo, farFloorMat);
    farFloorMesh.position.y = TABLE_Y - 0.03;
    this.scene.add(farFloorMesh);

    // 1b. Primary honey-walnut tabletop
    const surroundGeo = this.trackGeo(new T.PlaneGeometry(58, 74));
    surroundGeo.rotateX(-Math.PI * 0.5);
    const surroundMesh = new T.Mesh(surroundGeo, this.surroundMaterial);
    surroundMesh.position.y = TABLE_Y;
    this.scene.add(surroundMesh);

    // 2. Soft drop shadow beneath board & front dice tray
    const shadowMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0x0b0502,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      }),
    );
    const boardShadowGeo = this.trackGeo(
      new T.PlaneGeometry(FRAME_OUTER_HALF_X * 2 + 1.1, FRAME_OUTER_HALF_Z * 2 + 1.1),
    );
    boardShadowGeo.rotateX(-Math.PI * 0.5);
    const boardShadow = new T.Mesh(boardShadowGeo, shadowMat);
    boardShadow.position.set(0.12, TABLE_Y + 0.008, 0.16);
    this.scene.add(boardShadow);

    const trayShadowGeo = this.trackGeo(new T.PlaneGeometry(TRAY_OUTER_HALF_X * 2 + 0.7, 2.0));
    trayShadowGeo.rotateX(-Math.PI * 0.5);
    const trayShadow = new T.Mesh(trayShadowGeo, shadowMat);
    trayShadow.position.set(0.10, TABLE_Y + 0.010, TRAY_CENTER_Z + 0.18);
    this.scene.add(trayShadow);

    // 3. Walnut & brass materials
    const walnutMainMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.44, metalness: 0.08 }),
    );
    const walnutDarkMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0x3b1f10, roughness: 0.50, metalness: 0.08 }),
    );
    const brassMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0xdca94c, roughness: 0.28, metalness: 0.72 }),
    );
    const baizeFeltMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0x1d6b43, roughness: 0.86, metalness: 0.02 }),
    );

    // Lower beveled walnut base skirt
    const skirtH = 0.22;
    batch.add(
      new T.BoxGeometry(FRAME_OUTER_HALF_X * 2 + 0.26, skirtH, FRAME_OUTER_HALF_Z * 2 + 0.26),
      walnutDarkMat,
      0,
      TABLE_Y + skirtH * 0.5,
      0,
    );

    // Main wooden body strictly below deck (0.04 clearance below y = 0)
    const coreH = Math.max(0.12, Math.abs(TABLE_Y) - skirtH - 0.03);
    batch.add(
      new T.BoxGeometry(DECK_W + 0.2, coreH, DECK_D + 0.2),
      walnutDarkMat,
      0,
      -0.04 - coreH * 0.5,
      0,
    );

    // Dark inner bevel lips (strictly inner strip [DECK_HALF, DECK_HALF + lipW], top at FRAME_TOP_Y + 0.02)
    const lipW = 0.12;
    const lipH = FRAME_TOP_Y + 0.02 - (TABLE_Y + skirtH);
    const lipY = TABLE_Y + skirtH + lipH * 0.5;
    // Back lip
    batch.add(new T.BoxGeometry(DECK_W + lipW * 2, lipH, lipW), walnutDarkMat, 0, lipY, -(DECK_HALF_Z + lipW * 0.5));
    // Front lip split around tray
    const frontLipW = DECK_HALF_X + lipW - TRAY_OUTER_HALF_X;
    const frontLipCenterX = TRAY_OUTER_HALF_X + frontLipW * 0.5;
    for (const sx of [-1, 1]) {
      batch.add(
        new T.BoxGeometry(frontLipW, lipH, lipW),
        walnutDarkMat,
        sx * frontLipCenterX,
        lipY,
        DECK_HALF_Z + lipW * 0.5,
      );
    }
    // Left/Right lips
    for (const sx of [-1, 1]) {
      batch.add(new T.BoxGeometry(lipW, lipH, DECK_D), walnutDarkMat, sx * (DECK_HALF_X + lipW * 0.5), lipY, 0);
    }

    // Outer walnut rails strictly outside inner lips ([DECK_HALF + lipW, FRAME_OUTER_HALF], zero coplanar faces!)
    const outerRailW = FRAME_WIDTH - lipW;
    const railH = FRAME_TOP_Y - (TABLE_Y + skirtH);
    const railY = TABLE_Y + skirtH + railH * 0.5;
    const railMidX = DECK_HALF_X + lipW + outerRailW * 0.5;
    const railMidZ = DECK_HALF_Z + lipW + outerRailW * 0.5;

    // Back rail (-Z)
    batch.add(
      new T.BoxGeometry(FRAME_OUTER_HALF_X * 2, railH, outerRailW),
      walnutMainMat,
      0,
      railY,
      -railMidZ,
    );

    // Front rail left & right segments flanking the dice tray
    const frontSegW = FRAME_OUTER_HALF_X - TRAY_OUTER_HALF_X;
    const frontSegCenterX = TRAY_OUTER_HALF_X + frontSegW * 0.5;
    for (const sx of [-1, 1]) {
      batch.add(
        new T.BoxGeometry(frontSegW, railH, outerRailW),
        walnutMainMat,
        sx * frontSegCenterX,
        railY,
        railMidZ,
      );
    }

    // Left & right rails (±X)
    for (const sx of [-1, 1]) {
      batch.add(
        new T.BoxGeometry(outerRailW, railH, DECK_D + lipW * 2),
        walnutMainMat,
        sx * railMidX,
        railY,
        0,
      );
    }

    // Brushed brass inlay strips on the walnut frame crest (0.022 thick, y = FRAME_TOP_Y + 0.011)
    // Strictly terminate >= 0.04 clear of the 4 corner L-brackets and front dice tray (zero coplanar intersection!)
    const stripW = 0.065;
    const stripH = 0.022;
    const stripY = FRAME_TOP_Y + stripH * 0.5;
    const stripOffX = DECK_HALF_X + 0.34;
    const stripOffZ = DECK_HALF_Z + 0.34;
    const bracketSpan = 0.96;
    const stripClearance = 0.04;
    const nsStripHalfX = FRAME_OUTER_HALF_X - bracketSpan - stripClearance;
    const ewStripHalfZ = FRAME_OUTER_HALF_Z - bracketSpan - stripClearance;
    const frontStripInnerX = TRAY_OUTER_HALF_X + stripClearance;
    const frontStripW = Math.max(0.1, nsStripHalfX - frontStripInnerX);

    batch.add(new T.BoxGeometry(nsStripHalfX * 2, stripH, stripW), brassMat, 0, stripY, -stripOffZ);
    for (const sx of [-1, 1]) {
      batch.add(
        new T.BoxGeometry(frontStripW, stripH, stripW),
        brassMat,
        sx * (frontStripInnerX + frontStripW * 0.5),
        stripY,
        stripOffZ,
      );
      batch.add(
        new T.BoxGeometry(stripW, stripH, ewStripHalfZ * 2),
        brassMat,
        sx * stripOffX,
        stripY,
        0,
      );
    }

    // 4 sculpted brass L corner brackets
    const capLongGeo = new T.BoxGeometry(0.96, 0.052, 0.22);
    const capSideGeo = new T.BoxGeometry(0.22, 0.052, 0.74);
    const rivetGeo = new T.CylinderGeometry(0.04, 0.04, 0.028, 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ox = sx * (FRAME_OUTER_HALF_X - 0.11);
        const oz = sz * (FRAME_OUTER_HALF_Z - 0.11);
        batch.add(capLongGeo, brassMat, sx * (FRAME_OUTER_HALF_X - 0.48), FRAME_TOP_Y + 0.026, oz);
        batch.add(capSideGeo, brassMat, ox, FRAME_TOP_Y + 0.026, sz * (FRAME_OUTER_HALF_Z - 0.59));
        batch.add(rivetGeo, brassMat, ox, FRAME_TOP_Y + 0.062, oz);
      }
    }

    // 4. Integrated Front Green-Baize Brass-Trimmed Dice Tray (z ∈ [5.40, 7.06], x ∈ [-1.82, 1.82])
    const trayDepth = TRAY_FRONT_Z - TRAY_BACK_Z; // 1.66
    const traySlabTop = TRAY_FELT_Y - 0.03; // 0.12 (0.03 strictly below felt top 0.15)
    const traySlabH = traySlabTop - TABLE_Y;
    batch.add(
      new T.BoxGeometry(TRAY_OUTER_HALF_X * 2, traySlabH, trayDepth),
      walnutDarkMat,
      0,
      TABLE_Y + traySlabH * 0.5,
      TRAY_CENTER_Z,
    );

    // Green baize felt pad recessed inside tray (top at TRAY_FELT_Y = 0.15)
    const feltThick = 0.03;
    batch.add(
      new T.BoxGeometry(TRAY_FELT_HALF_X * 2, feltThick, TRAY_FELT_HALF_Z * 2),
      baizeFeltMat,
      0,
      TRAY_FELT_Y - feltThick * 0.5,
      TRAY_CENTER_Z,
    );

    // 4 raised walnut cradle walls around felt cavity (top at TRAY_RIM_TOP_Y = 0.30, +0.06 above rails)
    const wallH = TRAY_RIM_TOP_Y - traySlabTop; // 0.18
    const wallY = traySlabTop + wallH * 0.5;
    const wallBackD = (TRAY_CENTER_Z - TRAY_FELT_HALF_Z) - TRAY_BACK_Z; // 0.21
    const wallFrontD = TRAY_FRONT_Z - (TRAY_CENTER_Z + TRAY_FELT_HALF_Z); // 0.21
    const wallSideW = TRAY_OUTER_HALF_X - TRAY_FELT_HALF_X; // 0.28

    batch.add(
      new T.BoxGeometry(TRAY_OUTER_HALF_X * 2, wallH, wallBackD),
      walnutMainMat,
      0,
      wallY,
      TRAY_BACK_Z + wallBackD * 0.5,
    );
    batch.add(
      new T.BoxGeometry(TRAY_OUTER_HALF_X * 2, wallH, wallFrontD),
      walnutMainMat,
      0,
      wallY,
      TRAY_FRONT_Z - wallFrontD * 0.5,
    );
    for (const sx of [-1, 1]) {
      batch.add(
        new T.BoxGeometry(wallSideW, wallH, TRAY_FELT_HALF_Z * 2),
        walnutMainMat,
        sx * (TRAY_FELT_HALF_X + wallSideW * 0.5),
        wallY,
        TRAY_CENTER_Z,
      );
    }

    // Brushed brass trim framing the dice tray crest (y = TRAY_RIM_TOP_Y + 0.011)
    const tStripW = 0.06;
    const tStripH = 0.022;
    const tStripY = TRAY_RIM_TOP_Y + tStripH * 0.5;
    const tOffX = TRAY_FELT_HALF_X + wallSideW * 0.5;
    const tOffBack = TRAY_BACK_Z + wallBackD * 0.5;
    const tOffFront = TRAY_FRONT_Z - wallFrontD * 0.5;
    batch.add(new T.BoxGeometry(tOffX * 2 + tStripW, tStripH, tStripW), brassMat, 0, tStripY, tOffBack);
    batch.add(new T.BoxGeometry(tOffX * 2 + tStripW, tStripH, tStripW), brassMat, 0, tStripY, tOffFront);
    for (const sx of [-1, 1]) {
      batch.add(
        new T.BoxGeometry(tStripW, tStripH, tOffFront - tOffBack - tStripW),
        brassMat,
        sx * tOffX,
        tStripY,
        TRAY_CENTER_Z,
      );
    }
  }

  private rebuildCourseBoard(courseLength: SugorokuCourseLength): void {
    this.disposeCourseResources();
    this.courseLength = courseLength;
    this.tiles = getSugorokuBoard(courseLength);

    // 1. Generate 2048×2048 CanvasTexture for deck + all tile faces
    const boardArt = createSugorokuBoardTexture(courseLength, this.tiles);
    boardArt.texture.anisotropy = this.maxAnisotropy();
    this.courseCanvases.push(boardArt.canvas);
    this.courseTextures.push(boardArt.texture);

    const boardTopMat = this.trackCourseMat(
      new T.MeshStandardMaterial({
        map: boardArt.texture,
        color: 0xffffff,
        roughness: 0.52,
        metalness: 0.02,
      }),
    );

    const normalSideMats = NORMAL_MACARON_PALETTE.map((p) =>
      this.trackCourseMat(new T.MeshStandardMaterial({ color: p.sideHex, roughness: 0.44, metalness: 0.04 })),
    );
    const specialSideMats: Record<Exclude<SugorokuTileKind, 'normal'>, T.MeshStandardMaterial> = {
      start: this.trackCourseMat(new T.MeshStandardMaterial({ color: SPECIAL_SIDE_COLORS.start, roughness: 0.38, metalness: 0.05 })),
      goal: this.trackCourseMat(new T.MeshStandardMaterial({ color: SPECIAL_SIDE_COLORS.goal, roughness: 0.32, metalness: 0.24 })),
      boost: this.trackCourseMat(new T.MeshStandardMaterial({ color: SPECIAL_SIDE_COLORS.boost, roughness: 0.40, metalness: 0.04 })),
      slip: this.trackCourseMat(new T.MeshStandardMaterial({ color: SPECIAL_SIDE_COLORS.slip, roughness: 0.40, metalness: 0.04 })),
      bonus: this.trackCourseMat(new T.MeshStandardMaterial({ color: SPECIAL_SIDE_COLORS.bonus, roughness: 0.38, metalness: 0.05 })),
      rest: this.trackCourseMat(new T.MeshStandardMaterial({ color: SPECIAL_SIDE_COLORS.rest, roughness: 0.44, metalness: 0.04 })),
      event: this.trackCourseMat(new T.MeshStandardMaterial({ color: SPECIAL_SIDE_COLORS.event, roughness: 0.38, metalness: 0.05 })),
      item: this.trackCourseMat(new T.MeshStandardMaterial({ color: SPECIAL_SIDE_COLORS.item, roughness: 0.38, metalness: 0.05 })),
    };

    const batch = new StaticMergeBatch();

    // 2. Flat meadow deck plane at y = 0
    const deckGeo = new T.PlaneGeometry(DECK_W, DECK_D);
    deckGeo.rotateX(-Math.PI * 0.5);
    batch.add(deckGeo, boardTopMat);

    // 3. Raised 3D rounded tile blocks (UV-aligned with the 2048×2048 deck artwork)
    const fp = tileFootprintFor(courseLength);
    for (let i = 0; i < this.tiles.length; i++) {
      const tile = this.tiles[i];
      const h = tileHeightFor(tile.kind);
      const geo = createRoundedTileExtrudeGeo(tile.x, tile.z, fp.w, fp.d, fp.r, h);
      const sideMat =
        tile.kind === 'normal'
          ? normalSideMats[tile.colorIndex % normalSideMats.length]
          : specialSideMats[tile.kind];
      batch.add(geo, [boardTopMat, sideMat], tile.x, 0, tile.z);
    }

    // 4. Miniature brick-style manor festival decorations strictly in outer margins (zero tile overlap!)
    this.buildCourseDecorations(batch, courseLength);

    for (const mesh of batch.buildMeshes()) {
      this.trackCourseGeo(mesh.geometry);
      this.courseGroup.add(mesh);
    }
  }

  private buildCourseDecorations(batch: StaticMergeBatch, courseLength: SugorokuCourseLength): void {
    const trunkMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0x7a4a24, roughness: 0.56 }));
    const leafDarkMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0x2f8f47, roughness: 0.42 }));
    const leafBrightMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0x4cc462, roughness: 0.38 }));
    const blossomPinkMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0xff85a8, roughness: 0.36 }));
    const goldPoleMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0xe6b447, roughness: 0.28, metalness: 0.65 }));
    const flagRedMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0xe23d35, roughness: 0.36 }));
    const flagGoldMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0xffca28, roughness: 0.32 }));
    const creamTowerMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0xfbf4e4, roughness: 0.42 }));
    const roofTerraMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0xd45b38, roughness: 0.44 }));
    const sailMat = this.trackCourseMat(new T.MeshStandardMaterial({ color: 0xfff8e6, roughness: 0.35 }));

    const addBrickTree = (x: number, z: number, scale = 1.0, hasBlossoms = false): void => {
      // Stepped grass plinth -> trunk -> 3 rounded stacked brick-style foliage cylinders (strictly non-overlapping Y spans)
      batch.add(new T.CylinderGeometry(0.18 * scale, 0.22 * scale, 0.05 * scale, 12), leafDarkMat, x, 0.025 * scale, z);
      batch.add(new T.CylinderGeometry(0.06 * scale, 0.08 * scale, 0.30 * scale, 10), trunkMat, x, 0.20 * scale, z);
      batch.add(new T.CylinderGeometry(0.24 * scale, 0.27 * scale, 0.18 * scale, 14), leafDarkMat, x, 0.44 * scale, z);
      batch.add(new T.CylinderGeometry(0.18 * scale, 0.21 * scale, 0.16 * scale, 14), leafBrightMat, x, 0.61 * scale, z);
      batch.add(new T.CylinderGeometry(0.10 * scale, 0.14 * scale, 0.12 * scale, 12), leafBrightMat, x, 0.75 * scale, z);
      if (hasBlossoms) {
        batch.add(new T.BoxGeometry(0.06 * scale, 0.05 * scale, 0.06 * scale), blossomPinkMat, x + 0.14 * scale, 0.56 * scale, z + 0.08 * scale);
        batch.add(new T.BoxGeometry(0.06 * scale, 0.05 * scale, 0.06 * scale), blossomPinkMat, x - 0.11 * scale, 0.68 * scale, z - 0.06 * scale);
      }
    };

    const addPennantPost = (x: number, z: number, flagMat: T.Material, dirX: number): void => {
      batch.add(new T.CylinderGeometry(0.11, 0.13, 0.06, 12), goldPoleMat, x, 0.03, z);
      batch.add(new T.CylinderGeometry(0.028, 0.034, 0.88, 10), goldPoleMat, x, 0.50, z);
      batch.add(new T.SphereGeometry(0.055, 10, 8), goldPoleMat, x, 0.96, z);
      // Flag body [0.03, 0.27] and gold tail [0.27, 0.39] strictly abut with zero overlap (no Z-fighting)
      batch.add(new T.BoxGeometry(0.24, 0.18, 0.036), flagMat, x + dirX * 0.15, 0.80, z);
      batch.add(new T.BoxGeometry(0.12, 0.11, 0.036), flagGoldMat, x + dirX * 0.33, 0.80, z);
    };

    // 1. Back-right manor blossom tree & front-right tree (strictly in right margin x = +6.44)
    addBrickTree(6.44, -4.86, 1.05, true);
    addBrickTree(6.44, 4.78, 0.88, false);

    // 2. Mid-left cozy manor tree (strictly in left margin x = -6.44)
    addBrickTree(-6.44, 0.0, 0.92, true);

    // 3. Festive Goal golden pennant pole (beside Goal tile in back-left outer margin)
    const goalTile = this.tiles[this.tiles.length - 1];
    const startTile = this.tiles[0];
    addPennantPost(-6.44, goalTile.z - 0.15, flagGoldMat, 1);
    // 4. Festive Start crimson pennant pole (beside Start tile in front-left outer margin)
    addPennantPost(-6.44, startTile.z + 0.12, flagRedMat, 1);

    // 5. Miniature brick-style manor windmill on the right margin (x = +6.46, z = -0.35) with spinning sails!
    const wx = 6.46;
    const wz = -0.35;
    batch.add(new T.CylinderGeometry(0.20, 0.24, 0.06, 12), leafDarkMat, wx, 0.03, wz);
    batch.add(new T.CylinderGeometry(0.13, 0.19, 0.62, 12), creamTowerMat, wx, 0.37, wz);
    batch.add(new T.ConeGeometry(0.18, 0.24, 12), roofTerraMat, wx, 0.80, wz);

    // Animated windmill rotor group (2 meshes total: hub + single batched 4-blade geometry)
    const rotor = new T.Group();
    rotor.position.set(wx - 0.15, 0.64, wz);
    const hubGeo = this.trackCourseGeo(new T.CylinderGeometry(0.04, 0.04, 0.08, 10));
    hubGeo.rotateZ(Math.PI * 0.5);
    rotor.add(new T.Mesh(hubGeo, goldPoleMat));

    const bladeParts: T.BufferGeometry[] = [];
    for (let b = 0; b < 4; b++) {
      const part = new T.BoxGeometry(0.025, 0.30, 0.075);
      part.translate(-0.02, 0.19, 0);
      part.rotateX((b * Math.PI) * 0.5);
      bladeParts.push(part);
    }
    const mergedBladesGeo = mergeGeometries(bladeParts);
    for (const part of bladeParts) part.dispose();
    if (mergedBladesGeo) {
      this.trackCourseGeo(mergedBladesGeo);
      rotor.add(new T.Mesh(mergedBladesGeo, sailMat));
    }
    this.courseGroup.add(rotor);
    this.windmillBlades = rotor;

    // 6. Extra back-edge garden flower boxes on 'short' course (where z = -4.92 is wide open)
    if (courseLength === 'short') {
      for (const fx of [-2.7, 0.0, 2.7]) {
        batch.add(new T.BoxGeometry(0.72, 0.11, 0.24), trunkMat, fx, 0.055, -4.94);
        batch.add(new T.BoxGeometry(0.64, 0.06, 0.18), leafBrightMat, fx, 0.14, -4.94);
        batch.add(new T.BoxGeometry(0.10, 0.06, 0.10), blossomPinkMat, fx - 0.18, 0.20, -4.94);
        batch.add(new T.BoxGeometry(0.10, 0.06, 0.10), flagGoldMat, fx, 0.20, -4.94);
        batch.add(new T.BoxGeometry(0.10, 0.06, 0.10), blossomPinkMat, fx + 0.18, 0.20, -4.94);
      }
    }
  }

  private buildPawnSlots(): void {
    const shadowGeo = this.trackGeo(new T.PlaneGeometry(0.86, 0.86));
    shadowGeo.rotateX(-Math.PI * 0.5);
    const shadowMat = this.trackMat(
      new T.MeshBasicMaterial({
        map: this.softShadowTexture,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      }),
    );

    const activeOutlineGeo = this.trackGeo(new T.RingGeometry(0.37, 0.56, 36));
    activeOutlineGeo.rotateX(-Math.PI * 0.5);
    const activeRingGeo = this.trackGeo(new T.RingGeometry(0.40, 0.53, 36));
    activeRingGeo.rotateX(-Math.PI * 0.5);

    const pedestalOuterGeo = this.trackGeo(
      new T.CylinderGeometry(PEDESTAL_OUTER_R, PEDESTAL_OUTER_R + 0.02, PEDESTAL_OUTER_H, 28),
    );
    pedestalOuterGeo.translate(0, PEDESTAL_OUTER_H * 0.5, 0);

    const pedestalInnerGeo = this.trackGeo(
      new T.CylinderGeometry(PEDESTAL_INNER_R, PEDESTAL_INNER_R, PEDESTAL_INNER_H, 28),
    );
    pedestalInnerGeo.translate(0, PEDESTAL_OUTER_H + PEDESTAL_INNER_H * 0.5, 0);

    const goldRimMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0xe6b94c, roughness: 0.28, metalness: 0.68 }),
    );

    const hitGeo = this.trackGeo(new T.CylinderGeometry(PAWN_HIT_R, PAWN_HIT_R, PAWN_HIT_H, 12));
    hitGeo.translate(0, PAWN_HIT_H * 0.5, 0);
    const hitMat = this.trackMat(new T.MeshBasicMaterial({ visible: false }));

    const shieldTorusGeo = this.trackGeo(new T.TorusGeometry(0.44, 0.026, 10, 32));
    // Build shared brick-style voxel 'Z' geometry (matches indoor sleeping owner style: top/diag/bottom bars)
    const sleepZParts: T.BufferGeometry[] = [];
    const zTop = new T.BoxGeometry(0.20, 0.058, 0.058);
    zTop.translate(0, 0.092, 0);
    sleepZParts.push(zTop);
    const zDiag = new T.BoxGeometry(0.24, 0.052, 0.054);
    zDiag.rotateZ(Math.PI * 0.25);
    sleepZParts.push(zDiag);
    const zBot = new T.BoxGeometry(0.20, 0.058, 0.058);
    zBot.translate(0, -0.092, 0);
    sleepZParts.push(zBot);
    const mergedSleepZGeo = mergeGeometries(sleepZParts);
    for (const part of sleepZParts) part.dispose();
    const sleepZGeo = this.trackGeo(mergedSleepZGeo ?? new T.BoxGeometry(0.18, 0.18, 0.058));

    for (let s = 0; s < MAX_SEATS; s++) {
      const root = new T.Group();
      root.visible = false;

      const shadow = new T.Mesh(shadowGeo, shadowMat);
      shadow.position.y = 0.008;
      root.add(shadow);

      // Golden breathing active-turn pedestal aura (with crisp black outline backing)
      const activeOutlineMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: INDICATOR_OUTLINE_COLOR,
          transparent: true,
          opacity: 0.86,
          blending: T.NormalBlending,
          depthWrite: false,
        }),
      );
      const activeOutlineRing = new T.Mesh(activeOutlineGeo, activeOutlineMat);
      activeOutlineRing.position.y = 0.014;
      activeOutlineRing.visible = false;
      activeOutlineRing.renderOrder = 3;
      root.add(activeOutlineRing);

      const activeRingMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: ACTIVE_GOLD_COLOR,
          transparent: true,
          opacity: 0.94,
          blending: T.NormalBlending,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const activeRing = new T.Mesh(activeRingGeo, activeRingMat);
      activeRing.position.y = 0.018;
      activeRing.visible = false;
      activeRing.renderOrder = 4;
      root.add(activeRing);

      // 2-tier boardgame pawn pedestal (gold outer rim + raised team-colored disc)
      const pedestalGroup = new T.Group();
      const outerMesh = new T.Mesh(pedestalOuterGeo, goldRimMat);
      const teamMesh = new T.Mesh(pedestalInnerGeo, this.teamPrimaryMats[s as LudoColorIndex]);
      pedestalGroup.add(outerMesh, teamMesh);
      root.add(pedestalGroup);

      const hitMesh = new T.Mesh(hitGeo, hitMat);
      root.add(hitMesh);

      // Articulated 3D character figure holder mounted cleanly atop pedestal
      const figureHolder = new T.Group();
      figureHolder.rotation.order = 'YXZ';
      figureHolder.position.y = PEDESTAL_TOP_Y;
      root.add(figureHolder);

      // Semi-transparent cyan-gold protective shield aura (visible when shielded === true)
      const shieldGroup = new T.Group();
      shieldGroup.position.y = PEDESTAL_TOP_Y + 0.56;
      shieldGroup.visible = false;

      const shieldMatA = this.trackMat(
        new T.MeshBasicMaterial({
          color: 0x38e8ff,
          transparent: true,
          opacity: 0.68,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const shieldMatB = this.trackMat(
        new T.MeshBasicMaterial({
          color: 0xffdf6b,
          transparent: true,
          opacity: 0.62,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const shieldRingA = new T.Mesh(shieldTorusGeo, shieldMatA);
      shieldRingA.rotation.x = Math.PI * 0.42;
      shieldRingA.renderOrder = 5;

      const shieldRingB = new T.Mesh(shieldTorusGeo, shieldMatB);
      shieldRingB.rotation.x = -Math.PI * 0.38;
      shieldRingB.rotation.y = Math.PI * 0.35;
      shieldRingB.scale.setScalar(0.92);
      shieldRingB.renderOrder = 5;

      shieldGroup.add(shieldRingA, shieldRingB);
      root.add(shieldGroup);

      // Staggered brick-style voxel 'ZZZ' sleep glyphs floating above resting character's head
      const restGroup = new T.Group();
      restGroup.position.y = PEDESTAL_TOP_Y + 1.18;
      restGroup.visible = false;
      const restGlyphs: T.Group[] = [];
      const restMats: T.MeshBasicMaterial[] = [];
      const restOutlineMats: T.MeshBasicMaterial[] = [];
      for (let gIdx = 0; gIdx < SLEEP_Z_COLORS.length; gIdx++) {
        const zMat = this.trackMat(
          new T.MeshBasicMaterial({
            color: SLEEP_Z_COLORS[gIdx],
            transparent: true,
            opacity: 0,
            depthWrite: false,
            toneMapped: false,
          }),
        );
        const zOutMat = this.trackMat(
          new T.MeshBasicMaterial({
            color: SLEEP_Z_OUTLINE_COLOR,
            side: T.BackSide,
            transparent: true,
            opacity: 0,
            depthWrite: false,
          }),
        );
        const glyph = new T.Group();
        const mainMesh = new T.Mesh(sleepZGeo, zMat);
        mainMesh.renderOrder = 7;
        const outMesh = new T.Mesh(sleepZGeo, zOutMat);
        outMesh.scale.setScalar(1.18);
        outMesh.renderOrder = 6;
        glyph.add(mainMesh, outMesh);
        glyph.visible = false;
        restGroup.add(glyph);
        restGlyphs.push(glyph);
        restMats.push(zMat);
        restOutlineMats.push(zOutMat);
      }
      root.add(restGroup);

      this.scene.add(root);

      this.pawnSlots.push({
        seatIndex: s,
        root,
        shadow,
        activeOutlineRing,
        activeOutlineMat,
        activeRing,
        activeRingMat,
        pedestalGroup,
        pedestalTeamMesh: teamMesh,
        hitMesh,
        figureHolder,
        shieldGroup,
        shieldRingA,
        shieldRingB,
        shieldMatA,
        shieldMatB,
        restGroup,
        restGlyphs,
        restMats,
        restOutlineMats,
        rigged: null,
        rigKey: '',
        colorIndex: s as LudoColorIndex,
        visible: false,
        shielded: false,
        skipTurns: 0,
        isActiveTurn: false,
        restX: 0,
        restY: START_TILE_H,
        restZ: 0,
        restYaw: 0,
        figureScale: baseFigureScaleFor(this.courseLength),
        pedestalScale: 1,
        walkStride: 0,
      });
    }
  }

  private ensureSeatFigure(slot: SeatPawnSlot, seat: SugorokuSeatState): void {
    if (seat.isHuman) {
      const key = `owner|${appearanceKeyOf(this.playerAppearance)}`;
      if (slot.rigKey === key && slot.rigged) return;
      this.rebuildPlayerFigure(slot);
      return;
    }

    const role = seat.profile?.role ?? 'tasks';
    const female = (seat.profile?.gender ?? 'female') === 'female';
    const key = `ai|${role}|${female ? 'f' : 'm'}`;
    if (slot.rigKey === key && slot.rigged) return;

    if (slot.rigged) {
      slot.rigged.dispose();
      slot.rigged = null;
    }

    const built = figure(role, female);
    const rigged = createSkinnedFigure(`sugoroku-${built.name}`, built.parts, built.phase);
    rigged.mesh.material = this.figurePlastic;
    rigged.mesh.castShadow = false;
    rigged.mesh.receiveShadow = false;
    slot.figureHolder.add(rigged.group);
    slot.rigged = rigged;
    slot.rigKey = key;
  }

  private rebuildPlayerFigure(slot: SeatPawnSlot): void {
    const key = `owner|${appearanceKeyOf(this.playerAppearance)}`;
    if (slot.rigKey === key && slot.rigged) return;

    if (slot.rigged) {
      slot.rigged.dispose();
      slot.rigged = null;
    }

    const parts = buildManorOwnerParts(this.playerAppearance, 'smile');
    const rigged = createSkinnedFigure('sugoroku-manor-owner', parts, 0);
    rigged.mesh.material = this.figurePlastic;
    rigged.mesh.castShadow = false;
    rigged.mesh.receiveShadow = false;
    slot.figureHolder.add(rigged.group);
    slot.rigged = rigged;
    slot.rigKey = key;
  }

  private buildDiceAndTrayVisuals(): {
    hitMesh: T.Mesh;
    haloOutline: T.Mesh;
    haloOutlineMat: T.MeshBasicMaterial;
    halo: T.Mesh;
    haloMat: T.MeshBasicMaterial;
    pulseOutline: T.Mesh;
    pulseOutlineMat: T.MeshBasicMaterial;
    pulse: T.Mesh;
    pulseMat: T.MeshBasicMaterial;
  } {
    // BoxGeometry material groups: 0=+X(3), 1=-X(4), 2=+Y(1), 3=-Y(6), 4=+Z(2), 5=-Z(5)
    const faceOrder = [3, 4, 1, 6, 2, 5];
    const diceMaterials: T.MeshStandardMaterial[] = [];
    for (let i = 0; i < faceOrder.length; i++) {
      const { canvas, texture } = drawDiceFaceTexture(faceOrder[i]);
      texture.anisotropy = this.maxAnisotropy();
      this.ownedCanvases.push(canvas);
      this.ownedTextures.push(texture);
      diceMaterials.push(
        this.trackMat(
          new T.MeshStandardMaterial({
            map: texture,
            color: 0xffffff,
            roughness: 0.24,
            metalness: 0.04,
          }),
        ),
      );
    }

    const diceGeo = this.trackGeo(createRoundedDiceGeometry(DIE_SIZE, 0.10, 6));
    this.diceGeoRef = diceGeo;
    this.diceFaceMaterialsRef = diceMaterials;
    const shadowGeo = this.trackGeo(new T.PlaneGeometry(0.92, 0.92));
    shadowGeo.rotateX(-Math.PI * 0.5);
    const shadowMat = this.trackMat(
      new T.MeshBasicMaterial({
        map: this.softShadowTexture,
        transparent: true,
        opacity: 0.54,
        depthWrite: false,
      }),
    );

    for (let i = 0; i < 2; i++) {
      const group = new T.Group();
      const body = new T.Group();
      body.add(new T.Mesh(diceGeo, diceMaterials));
      group.add(body);
      group.position.set(0, DIE_REST_Y, TRAY_CENTER_Z);
      group.visible = i === 0;
      this.scene.add(group);

      const shadow = new T.Mesh(shadowGeo, shadowMat);
      shadow.position.set(0, TRAY_FELT_Y + 0.008, TRAY_CENTER_Z);
      shadow.visible = i === 0;
      this.scene.add(shadow);

      this.diceUnits.push({
        group,
        body,
        shadow,
        restX: 0,
        restYaw: i === 0 ? 0.18 : -0.22,
        face: 6,
        startX: 0,
        startZ: TRAY_CENTER_Z,
        startQuat: new T.Quaternion(),
        endQuat: new T.Quaternion(),
        spinAxis: new T.Vector3(1, 0.4, 0.6).normalize(),
        spinRadians: Math.PI * 5,
      });
    }

    // Generous raycast target spanning entire front dice tray + dice volume
    const hitGeo = this.trackGeo(new T.BoxGeometry(TRAY_OUTER_HALF_X * 2 + 0.3, 1.55, 2.05));
    const hitMat = this.trackMat(new T.MeshBasicMaterial({ visible: false }));
    const hitMesh = new T.Mesh(hitGeo, hitMat);
    hitMesh.position.set(0, TRAY_FELT_Y + 0.55, TRAY_CENTER_Z);
    this.scene.add(hitMesh);

    // Rounded rectangular golden breathing halo framing the green baize well
    const makeTrayHaloRingGeo = (outerExpand: number, innerShrink: number): T.BufferGeometry => {
      const ox = TRAY_FELT_HALF_X - 0.04 + outerExpand;
      const oz = TRAY_FELT_HALF_Z - 0.04 + outerExpand;
      const ix = TRAY_FELT_HALF_X - 0.04 - innerShrink;
      const iz = TRAY_FELT_HALF_Z - 0.04 - innerShrink;
      const shape = new T.Shape();
      shape.moveTo(-ox, -oz);
      shape.lineTo(ox, -oz);
      shape.lineTo(ox, oz);
      shape.lineTo(-ox, oz);
      shape.closePath();
      const hole = new T.Path();
      hole.moveTo(-ix, -iz);
      hole.lineTo(-ix, iz);
      hole.lineTo(ix, iz);
      hole.lineTo(ix, -iz);
      hole.closePath();
      shape.holes.push(hole);
      const geo = new T.ShapeGeometry(shape);
      geo.rotateX(-Math.PI * 0.5);
      return geo;
    };

    const haloOutlineGeo = this.trackGeo(makeTrayHaloRingGeo(0.06, 0.15));
    const haloOutlineMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: INDICATOR_OUTLINE_COLOR,
        transparent: true,
        opacity: 0.85,
        blending: T.NormalBlending,
        depthWrite: false,
      }),
    );
    const haloOutline = new T.Mesh(haloOutlineGeo, haloOutlineMat);
    haloOutline.position.set(0, TRAY_FELT_Y + 0.012, TRAY_CENTER_Z);
    haloOutline.visible = false;
    haloOutline.renderOrder = 2;
    this.scene.add(haloOutline);

    const haloGeo = this.trackGeo(makeTrayHaloRingGeo(0.025, 0.115));
    const haloMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: DICE_HALO_GOLD_COLOR,
        transparent: true,
        opacity: 0.94,
        blending: T.NormalBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    const halo = new T.Mesh(haloGeo, haloMat);
    halo.position.set(0, TRAY_FELT_Y + 0.016, TRAY_CENTER_Z);
    halo.visible = false;
    halo.renderOrder = 3;
    this.scene.add(halo);

    // Expanding touchdown ring inside the tray
    const pulseOutlineGeo = this.trackGeo(new T.RingGeometry(0.32, 0.52, 36));
    pulseOutlineGeo.rotateX(-Math.PI * 0.5);
    const pulseOutlineMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: INDICATOR_OUTLINE_COLOR,
        transparent: true,
        opacity: 0,
        blending: T.NormalBlending,
        depthWrite: false,
      }),
    );
    const pulseOutline = new T.Mesh(pulseOutlineGeo, pulseOutlineMat);
    pulseOutline.position.set(0, TRAY_FELT_Y + 0.018, TRAY_CENTER_Z);
    pulseOutline.visible = false;
    pulseOutline.renderOrder = 3;
    this.scene.add(pulseOutline);

    const pulseGeo = this.trackGeo(new T.RingGeometry(0.35, 0.49, 36));
    pulseGeo.rotateX(-Math.PI * 0.5);
    const pulseMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: DICE_PULSE_COLOR,
        transparent: true,
        opacity: 0,
        blending: T.NormalBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    const pulse = new T.Mesh(pulseGeo, pulseMat);
    pulse.position.set(0, TRAY_FELT_Y + 0.022, TRAY_CENTER_Z);
    pulse.visible = false;
    pulse.renderOrder = 4;
    this.scene.add(pulse);

    return {
      hitMesh,
      haloOutline,
      haloOutlineMat,
      halo,
      haloMat,
      pulseOutline,
      pulseOutlineMat,
      pulse,
      pulseMat,
    };
  }

  private buildEffectPools(): void {
    // 1. Golden star sparkle trail orbs (for boost leaps)
    const orbGeo = this.trackGeo(new T.OctahedronGeometry(0.11, 0));
    for (let i = 0; i < TRAIL_ORB_COUNT; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: BOOST_TRAIL_COLOR,
          transparent: true,
          opacity: 0,
          blending: T.NormalBlending,
          depthWrite: true,
          toneMapped: false,
        }),
      );
      const orb = new T.Mesh(orbGeo, mat);
      orb.visible = false;
      orb.renderOrder = 6;

      const outlineMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: INDICATOR_OUTLINE_COLOR,
          side: T.BackSide,
          transparent: true,
          opacity: 0,
          blending: T.NormalBlending,
          depthWrite: false,
        }),
      );
      const outline = new T.Mesh(orbGeo, outlineMat);
      outline.scale.setScalar(1.24);
      outline.renderOrder = 7;
      orb.add(outline);

      this.trailOrbs.push(orb);
      this.trailOrbMats.push(mat);
      this.trailOrbOutlineMats.push(outlineMat);
      this.scene.add(orb);
    }

    // 2. Tile expanding effect rings (boost / slip / swap / shield / item / rest / bonus)
    const ringOutlineGeo = this.trackGeo(new T.RingGeometry(0.24, 0.50, 32));
    ringOutlineGeo.rotateX(-Math.PI * 0.5);
    const ringGeo = this.trackGeo(new T.RingGeometry(0.28, 0.46, 32));
    ringGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < EFFECT_RING_POOL_SIZE; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: ACTIVE_GOLD_COLOR,
          transparent: true,
          opacity: 0,
          blending: T.NormalBlending,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const mesh = new T.Mesh(ringGeo, mat);
      mesh.visible = false;
      mesh.renderOrder = 7;

      const outlineMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: INDICATOR_OUTLINE_COLOR,
          transparent: true,
          opacity: 0,
          blending: T.NormalBlending,
          depthWrite: false,
        }),
      );
      const outline = new T.Mesh(ringOutlineGeo, outlineMat);
      outline.position.y = -0.003;
      outline.renderOrder = 6;
      mesh.add(outline);

      this.scene.add(mesh);
      this.effectRings.push({
        mesh,
        mat,
        outlineMat,
        active: false,
        startMs: 0,
        durationMs: 440,
        baseScale: 0.6,
        expandScale: 1.35,
      });
    }

    // 3. Dual expanding victory celebration rings
    const vicOutlineGeo = this.trackGeo(new T.RingGeometry(0.38, 0.62, 40));
    vicOutlineGeo.rotateX(-Math.PI * 0.5);
    const vicGeo = this.trackGeo(new T.RingGeometry(0.42, 0.58, 40));
    vicGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: i === 0 ? TEAM_PALETTES[0].glow : VICTORY_GOLD_COLOR,
          transparent: true,
          opacity: 0,
          blending: T.NormalBlending,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const mesh = new T.Mesh(vicGeo, mat);
      mesh.visible = false;
      mesh.renderOrder = 7 + i;

      const outlineMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: INDICATOR_OUTLINE_COLOR,
          transparent: true,
          opacity: 0,
          blending: T.NormalBlending,
          depthWrite: false,
        }),
      );
      const outline = new T.Mesh(vicOutlineGeo, outlineMat);
      outline.position.y = -0.003;
      outline.renderOrder = 6 + i;
      mesh.add(outline);

      this.scene.add(mesh);
      this.victoryRings.push({ mesh, mat, outlineMat });
    }
  }

  private buildSpecialEffects(): void {
    // Shared brick-style glossy plastic & glowing effect materials (all tracked for zero-leak dispose)
    const goldMat = this.trackMat(new T.MeshStandardMaterial({ color: 0xffd147, roughness: 0.24, metalness: 0.62 }));
    const crimsonMat = this.trackMat(new T.MeshStandardMaterial({ color: 0xe63946, roughness: 0.30, metalness: 0.06 }));
    const flameGlowMat = this.trackMat(new T.MeshBasicMaterial({ color: ROCKET_FLAME_COLOR, toneMapped: false }));
    const bananaYellowMat = this.trackMat(new T.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.32, metalness: 0.04 }));
    const bananaStemMat = this.trackMat(new T.MeshStandardMaterial({ color: 0x6b3e12, roughness: 0.56 }));
    const emeraldMat = this.trackMat(new T.MeshStandardMaterial({ color: 0x10b981, roughness: 0.30, metalness: 0.08 }));
    const ivoryMat = this.trackMat(new T.MeshStandardMaterial({ color: 0xfff8e7, roughness: 0.34, metalness: 0.04 }));
    const woodMat = this.trackMat(new T.MeshStandardMaterial({ color: 0x7c4724, roughness: 0.48, metalness: 0.06 }));
    const cyanGlowMat = this.trackMat(new T.MeshBasicMaterial({ color: 0x38e8ff, toneMapped: false }));
    const goldGlowMat = this.trackMat(new T.MeshBasicMaterial({ color: 0xffdf4d, toneMapped: false }));
    const outlineBackMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: INDICATOR_OUTLINE_COLOR,
        side: T.BackSide,
      }),
    );

    const mergeAndTrack = (parts: T.BufferGeometry[]): T.BufferGeometry => {
      const normalized = parts.map((p) => {
        const g = p.index ? p.toNonIndexed() : p;
        if (g !== p) p.dispose();
        return g;
      });
      const merged = mergeGeometries(normalized);
      for (const g of normalized) g.dispose();
      return this.trackGeo(merged ?? new T.BoxGeometry(0.1, 0.1, 0.1));
    };

    // 1. Brick-style Red-Gold Twin-Thruster Rocket Backpack + 3 Golden Sonic Boom Rings (rocketDash)
    this.rocketGroup = new T.Group();
    this.rocketGroup.visible = false;
    {
      const redParts: T.BufferGeometry[] = [];
      const goldParts: T.BufferGeometry[] = [];
      const flameParts: T.BufferGeometry[] = [];
      for (const sx of [-1, 1]) {
        const tx = sx * 0.13;
        const body = new T.CylinderGeometry(0.075, 0.082, 0.34, 12);
        body.translate(tx, 0, 0);
        redParts.push(body);

        const nose = new T.ConeGeometry(0.075, 0.14, 12);
        nose.translate(tx, 0.24, 0);
        goldParts.push(nose);

        const fin = new T.BoxGeometry(0.09, 0.15, 0.028);
        fin.translate(sx * 0.22, -0.09, 0);
        redParts.push(fin);

        const nozzle = new T.CylinderGeometry(0.055, 0.072, 0.06, 10);
        nozzle.translate(tx, -0.20, 0);
        goldParts.push(nozzle);

        const flame = new T.ConeGeometry(0.062, 0.24, 10);
        flame.rotateX(Math.PI);
        flame.translate(tx, -0.35, 0);
        flameParts.push(flame);
      }
      const bridge = new T.BoxGeometry(0.14, 0.18, 0.07);
      redParts.push(bridge);

      this.rocketGroup.add(
        new T.Mesh(mergeAndTrack(redParts), crimsonMat),
        new T.Mesh(mergeAndTrack(goldParts), goldMat),
        new T.Mesh(mergeAndTrack(flameParts), flameGlowMat),
      );
    }
    this.scene.add(this.rocketGroup);

    // 3 Golden Sonic Boom Rings (perpendicular to flight or upright, reused via pool)
    const sonicOutGeo = this.trackGeo(new T.RingGeometry(0.26, 0.44, 28));
    const sonicGeo = this.trackGeo(new T.RingGeometry(0.29, 0.41, 28));
    for (let i = 0; i < 3; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: ACTIVE_GOLD_COLOR,
          transparent: true,
          opacity: 0,
          side: T.DoubleSide,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const outMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: INDICATOR_OUTLINE_COLOR,
          transparent: true,
          opacity: 0,
          side: T.DoubleSide,
          depthWrite: false,
        }),
      );
      const mesh = new T.Mesh(sonicGeo, mat);
      mesh.visible = false;
      mesh.renderOrder = 7;
      const out = new T.Mesh(sonicOutGeo, outMat);
      out.position.z = -0.004;
      out.renderOrder = 6;
      mesh.add(out);
      this.scene.add(mesh);
      this.sonicRings.push({
        mesh,
        mat,
        outlineMat: outMat,
        active: false,
        startMs: 0,
        durationMs: 360,
        baseScale: 0.55,
        expandScale: 1.55,
      });
    }

    // 2. Cartoon 4-Petal brick-style Yellow Banana Peel + 3 Orbiting Dizzy Gold Stars (bananaTrap / slip / leaderSlip)
    this.bananaGroup = new T.Group();
    this.bananaGroup.visible = false;
    {
      const peelParts: T.BufferGeometry[] = [];
      for (let p = 0; p < 4; p++) {
        const ang = (p * Math.PI) * 0.5 + Math.PI * 0.25;
        const inner = new T.BoxGeometry(0.10, 0.04, 0.22);
        inner.rotateX(0.45);
        inner.translate(0, 0.085, 0.11);
        inner.rotateY(ang);
        peelParts.push(inner);

        const tip = new T.BoxGeometry(0.085, 0.032, 0.16);
        tip.rotateX(0.08);
        tip.translate(0, 0.025, 0.26);
        tip.rotateY(ang);
        peelParts.push(tip);
      }
      const stemGeo = this.trackGeo(new T.CylinderGeometry(0.035, 0.048, 0.07, 8));
      stemGeo.translate(0, 0.16, 0);
      this.bananaGroup.add(
        new T.Mesh(mergeAndTrack(peelParts), bananaYellowMat),
        new T.Mesh(stemGeo, bananaStemMat),
      );
    }
    this.scene.add(this.bananaGroup);

    this.dizzyStarsGroup = new T.Group();
    this.dizzyStarsGroup.visible = false;
    {
      const starParts: T.BufferGeometry[] = [];
      for (let s = 0; s < 3; s++) {
        const a = (s / 3) * TAU;
        const star = new T.OctahedronGeometry(0.095, 0);
        star.translate(Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34);
        starParts.push(star);
      }
      const starsGeo = mergeAndTrack(starParts);
      const starsMesh = new T.Mesh(starsGeo, goldGlowMat);
      starsMesh.renderOrder = 8;
      const starsOut = new T.Mesh(starsGeo, outlineBackMat);
      starsOut.scale.setScalar(1.18);
      starsOut.renderOrder = 7;
      this.dizzyStarsGroup.add(starsMesh, starsOut);
    }
    this.scene.add(this.dizzyStarsGroup);

    // 3. Brick-style Emerald-Ivory-Gold Parasol + Translucent Octagonal Shield Dome (luckyShield / shieldBlock)
    this.parasolGroup = new T.Group();
    this.parasolGroup.visible = false;
    {
      const canopyGeo = this.trackGeo(new T.ConeGeometry(0.56, 0.22, 8));
      canopyGeo.translate(0, 0.44, 0);
      const rimGeo = this.trackGeo(new T.TorusGeometry(0.56, 0.028, 8, 8));
      rimGeo.rotateX(Math.PI * 0.5);
      rimGeo.translate(0, 0.33, 0);
      const poleGeo = this.trackGeo(new T.CylinderGeometry(0.022, 0.022, 0.52, 8));
      poleGeo.translate(0, 0.14, 0);
      const finialGeo = this.trackGeo(new T.SphereGeometry(0.048, 10, 8));
      finialGeo.translate(0, 0.58, 0);
      const handleGeo = this.trackGeo(new T.TorusGeometry(0.05, 0.02, 8, 12, Math.PI));
      handleGeo.rotateZ(Math.PI);
      handleGeo.translate(0.05, -0.12, 0);

      this.parasolGroup.add(
        new T.Mesh(canopyGeo, emeraldMat),
        new T.Mesh(rimGeo, ivoryMat),
        new T.Mesh(poleGeo, goldMat),
        new T.Mesh(finialGeo, goldMat),
        new T.Mesh(handleGeo, goldMat),
      );
    }
    this.scene.add(this.parasolGroup);

    this.shieldDomeGroup = new T.Group();
    this.shieldDomeGroup.visible = false;
    {
      const domeGeo = this.trackGeo(new T.SphereGeometry(0.68, 8, 6, 0, TAU, 0, Math.PI * 0.66));
      this.shieldDomeMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: SHIELD_RING_COLOR,
          transparent: true,
          opacity: 0.26,
          side: T.DoubleSide,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const domeMesh = new T.Mesh(domeGeo, this.shieldDomeMat);
      domeMesh.renderOrder = 6;

      const rimGeo = this.trackGeo(new T.TorusGeometry(0.66, 0.03, 8, 8));
      rimGeo.rotateX(Math.PI * 0.5);
      this.shieldDomeRimMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: ACTIVE_GOLD_COLOR,
          transparent: true,
          opacity: 0.86,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const rimMesh = new T.Mesh(rimGeo, this.shieldDomeRimMat);
      rimMesh.position.y = 0.04;
      rimMesh.renderOrder = 7;

      const crownStarGeo = this.trackGeo(new T.OctahedronGeometry(0.11, 0));
      const crownStar = new T.Mesh(crownStarGeo, goldGlowMat);
      crownStar.position.y = 0.72;
      crownStar.renderOrder = 8;

      this.shieldDomeGroup.add(domeMesh, rimMesh, crownStar);
    }
    this.scene.add(this.shieldDomeGroup);

    // 4. Twin Glowing Golden Mini Dice (doubleDice showcase)
    this.miniDiceGroup = new T.Group();
    this.miniDiceGroup.visible = false;
    {
      const goldDieMats = this.diceFaceMaterialsRef.map((src) =>
        this.trackMat(
          new T.MeshStandardMaterial({
            map: src.map,
            color: 0xffe680,
            emissive: 0xd99100,
            emissiveIntensity: 0.52,
            roughness: 0.22,
            metalness: 0.22,
          }),
        ),
      );
      this.miniDieA = new T.Mesh(this.diceGeoRef, goldDieMats);
      this.miniDieB = new T.Mesh(this.diceGeoRef, goldDieMats);
      this.miniDieA.scale.setScalar(0.52);
      this.miniDieB.scale.setScalar(0.52);
      this.miniDiceGroup.add(this.miniDieA, this.miniDieB);
    }
    this.scene.add(this.miniDiceGroup);

    // 5. Brick-style Wood-Gold Remote Antenna Transmitter + 3 Holographic Signal Rings (remoteDice showcase)
    this.antennaGroup = new T.Group();
    this.antennaGroup.visible = false;
    {
      const baseGeo = this.trackGeo(new T.BoxGeometry(0.28, 0.14, 0.22));
      const mastGeo = this.trackGeo(new T.CylinderGeometry(0.022, 0.032, 0.42, 10));
      mastGeo.translate(0, 0.28, 0);
      const dishGeo = this.trackGeo(new T.TorusGeometry(0.14, 0.022, 8, 18));
      dishGeo.rotateX(Math.PI * 0.5);
      dishGeo.translate(0, 0.36, 0);
      const orbGeo = this.trackGeo(new T.SphereGeometry(0.075, 12, 10));
      orbGeo.translate(0, 0.53, 0);

      this.antennaGroup.add(
        new T.Mesh(baseGeo, woodMat),
        new T.Mesh(mastGeo, goldMat),
        new T.Mesh(dishGeo, goldMat),
        new T.Mesh(orbGeo, cyanGlowMat),
      );
    }
    this.scene.add(this.antennaGroup);

    const sigOutGeo = this.trackGeo(new T.RingGeometry(0.16, 0.30, 32));
    sigOutGeo.rotateX(-Math.PI * 0.5);
    const sigGeo = this.trackGeo(new T.RingGeometry(0.18, 0.28, 32));
    sigGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: i % 2 === 0 ? SHIELD_RING_COLOR : ACTIVE_GOLD_COLOR,
          transparent: true,
          opacity: 0,
          side: T.DoubleSide,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const outMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: INDICATOR_OUTLINE_COLOR,
          transparent: true,
          opacity: 0,
          side: T.DoubleSide,
          depthWrite: false,
        }),
      );
      const mesh = new T.Mesh(sigGeo, mat);
      mesh.visible = false;
      mesh.renderOrder = 8;
      const out = new T.Mesh(sigOutGeo, outMat);
      out.position.y = -0.003;
      out.renderOrder = 7;
      mesh.add(out);
      this.scene.add(mesh);
      this.signalRings.push({
        mesh,
        mat,
        outlineMat: outMat,
        active: false,
        startMs: 0,
        durationMs: 420,
        baseScale: 0.65,
        expandScale: 2.2,
      });
    }

    // 6. Twin-Layer Counter-Rotating Coral-Gold & Violet Magic Swap Rings (4 seats)
    const swapOuterGeo = this.trackGeo(new T.RingGeometry(0.42, 0.56, 12));
    swapOuterGeo.rotateX(-Math.PI * 0.5);
    const swapInnerGeo = this.trackGeo(new T.RingGeometry(0.24, 0.36, 8));
    swapInnerGeo.rotateX(-Math.PI * 0.5);
    for (let s = 0; s < MAX_SEATS; s++) {
      const group = new T.Group();
      group.visible = false;
      const outerMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: SWAP_CORAL_COLOR,
          transparent: true,
          opacity: 0.9,
          side: T.DoubleSide,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const innerMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: SWAP_RING_COLOR,
          transparent: true,
          opacity: 0.92,
          side: T.DoubleSide,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const outer = new T.Mesh(swapOuterGeo, outerMat);
      outer.position.y = 0.032;
      outer.renderOrder = 6;
      const inner = new T.Mesh(swapInnerGeo, innerMat);
      inner.position.y = 0.056; // +0.024 vertical separation (zero Z-fighting)
      inner.renderOrder = 7;
      group.add(outer, inner);
      this.scene.add(group);
      this.swapRings.push({ group, outer, inner, outerMat, innerMat });
    }

    // 7. 5-Color 3D Rainbow Arch Bridge (rainbowBridge surprise event, unit chord x ∈ [-0.5, +0.5])
    this.rainbowBridgeGroup = new T.Group();
    this.rainbowBridgeGroup.visible = false;
    {
      const segs = 20;
      const bandWidth = 0.095;
      const bandOffsets = [-0.24, -0.12, 0, 0.12, 0.24]; // 0.025 gap between bands -> zero overlap!
      for (let b = 0; b < RAINBOW_COLORS.length; b++) {
        const bandParts: T.BufferGeometry[] = [];
        const zOff = bandOffsets[b];
        for (let k = 0; k < segs; k++) {
          const u0 = k / segs;
          const u1 = (k + 1) / segs;
          const um = (u0 + u1) * 0.5;
          const x0 = u0 - 0.5;
          const x1 = u1 - 0.5;
          const y0 = 4 * u0 * (1 - u0);
          const y1 = 4 * u1 * (1 - u1);
          const dx = x1 - x0;
          const dy = y1 - y0;
          const len = Math.hypot(dx, dy);
          const box = new T.BoxGeometry(len + 0.008, 0.045, bandWidth);
          box.rotateZ(Math.atan2(dy, dx));
          box.translate(um - 0.5, (y0 + y1) * 0.5, zOff);
          bandParts.push(box);
        }
        const bandMat = this.trackMat(
          new T.MeshBasicMaterial({
            color: RAINBOW_COLORS[b],
            transparent: true,
            opacity: 0.88,
            toneMapped: false,
          }),
        );
        const mesh = new T.Mesh(mergeAndTrack(bandParts), bandMat);
        mesh.renderOrder = 5;
        this.rainbowBridgeGroup.add(mesh);
      }
    }
    this.scene.add(this.rainbowBridgeGroup);

    // 8. 4 Festive brick-style Balloons + Golden Strings (tailwindAll surprise event)
    const balloonBodyGeo = this.trackGeo(new T.SphereGeometry(0.24, 14, 12));
    balloonBodyGeo.scale(1, 1.18, 1);
    const balloonKnotGeo = this.trackGeo(new T.ConeGeometry(0.05, 0.07, 8));
    balloonKnotGeo.translate(0, -0.29, 0);
    const balloonStringGeo = this.trackGeo(new T.CylinderGeometry(0.009, 0.009, 0.64, 6));
    balloonStringGeo.translate(0, -0.62, 0);
    for (let s = 0; s < MAX_SEATS; s++) {
      const bGroup = new T.Group();
      bGroup.visible = false;
      const bMat = this.trackMat(
        new T.MeshStandardMaterial({
          color: BALLOON_COLORS[s % BALLOON_COLORS.length],
          roughness: 0.22,
          metalness: 0.05,
        }),
      );
      bGroup.add(
        new T.Mesh(balloonBodyGeo, bMat),
        new T.Mesh(balloonKnotGeo, ivoryMat),
        new T.Mesh(balloonStringGeo, goldMat),
      );
      this.scene.add(bGroup);
      this.balloonGroups.push(bGroup);
    }

    // 9. Brick-style Red-White Two-Tone Gacha Capsule + Golden Star Core (gainItem / gachaParty)
    this.gachaGroup = new T.Group();
    this.gachaGroup.visible = false;
    {
      this.gachaTop = new T.Group();
      const topDomeGeo = this.trackGeo(new T.SphereGeometry(0.23, 14, 10, 0, TAU, 0, Math.PI * 0.5));
      const bandGeo = this.trackGeo(new T.TorusGeometry(0.238, 0.022, 8, 22));
      bandGeo.rotateX(Math.PI * 0.5);
      bandGeo.translate(0, 0.015, 0);
      this.gachaTop.add(new T.Mesh(topDomeGeo, crimsonMat), new T.Mesh(bandGeo, goldMat));

      this.gachaBottom = new T.Group();
      const botDomeGeo = this.trackGeo(new T.SphereGeometry(0.23, 14, 10, 0, TAU, Math.PI * 0.5, Math.PI * 0.5));
      this.gachaBottom.add(new T.Mesh(botDomeGeo, ivoryMat));

      const coreGeo = this.trackGeo(new T.OctahedronGeometry(0.13, 0));
      this.gachaCore = new T.Mesh(coreGeo, goldGlowMat);
      this.gachaCore.renderOrder = 8;
      const coreOut = new T.Mesh(coreGeo, outlineBackMat);
      coreOut.scale.setScalar(1.22);
      coreOut.renderOrder = 7;
      this.gachaCore.add(coreOut);

      this.gachaGroup.add(this.gachaTop, this.gachaBottom, this.gachaCore);
    }
    this.scene.add(this.gachaGroup);

    // 10. Golden Star Crown (bonusRoll / luckyDouble)
    this.crownGroup = new T.Group();
    this.crownGroup.visible = false;
    {
      const crownParts: T.BufferGeometry[] = [];
      const band = new T.TorusGeometry(0.28, 0.028, 8, 24);
      band.rotateX(Math.PI * 0.5);
      crownParts.push(band);
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * TAU;
        const tip = new T.OctahedronGeometry(0.075, 0);
        tip.translate(Math.cos(a) * 0.28, 0.09, Math.sin(a) * 0.28);
        crownParts.push(tip);
      }
      const crownGeo = mergeAndTrack(crownParts);
      const crownMesh = new T.Mesh(crownGeo, goldGlowMat);
      crownMesh.renderOrder = 8;
      const crownOut = new T.Mesh(crownGeo, outlineBackMat);
      crownOut.scale.setScalar(1.16);
      crownOut.renderOrder = 7;
      this.crownGroup.add(crownMesh, crownOut);
    }
    this.scene.add(this.crownGroup);

    // 12. 10 Colorful brick-style Confetti Cubes Pool (bonusRoll, gainItem, surpriseEvent kickoff)
    const confettiGeo = this.trackGeo(new T.BoxGeometry(0.095, 0.095, 0.095));
    const confettiMats = CONFETTI_COLORS.map((hex) =>
      this.trackMat(new T.MeshBasicMaterial({ color: hex, toneMapped: false })),
    );
    for (let i = 0; i < CONFETTI_COUNT; i++) {
      const mesh = new T.Mesh(confettiGeo, confettiMats[i % confettiMats.length]);
      mesh.visible = false;
      mesh.renderOrder = 8;
      this.scene.add(mesh);
      this.confettiPool.push({
        mesh,
        active: false,
        startMs: 0,
        durationMs: 700,
        originX: 0,
        originY: 0,
        originZ: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        spinX: 0,
        spinY: 0,
        spinZ: 0,
      });
    }
  }

  // ── Layout & Positioning Helpers ───────────────────────────────────────────

  private setActiveRingVisible(slot: SeatPawnSlot, visible: boolean): void {
    slot.activeOutlineRing.visible = visible;
    slot.activeRing.visible = visible;
  }

  /** Pedestal ring color at rest: a tappable item target, else the active turn, else none. */
  private idleRingColorFor(slot: SeatPawnSlot): number | null {
    if (this.stepAnim.active || this.diceAnim.active || this.showcaseAnim.active) return null;
    if (this.targetSeats.includes(slot.seatIndex)) return this.targetRingColor;
    return slot.isActiveTurn ? ACTIVE_GOLD_COLOR : null;
  }

  /**
   * True until the seat's queued step of this kind erupts. The snapshot already holds the settled
   * result while the pawn is still on its way, so status effects follow the step, not the snapshot.
   */
  private awaitsReaction(seat: number, kind: 'restSet' | 'shieldBlock'): boolean {
    if (!this.stepAnim.active) return false;
    const steps = this.stepAnim.steps;
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      if (
        (st.kind === 'restSet' || st.kind === 'shieldBlock') &&
        st.kind === kind &&
        st.seat === seat &&
        !st.started
      ) {
        return true;
      }
    }
    return false;
  }

  /** ZZZ and dozing: a rest earned by the running steps starts with its own step. */
  private showsRest(slot: SeatPawnSlot): boolean {
    return slot.skipTurns > 0 && !this.awaitsReaction(slot.seatIndex, 'restSet');
  }

  /** Shield aura: a shield spent by the running steps stays up until it blocks. */
  private showsShield(slot: SeatPawnSlot): boolean {
    return slot.shielded || this.awaitsReaction(slot.seatIndex, 'shieldBlock');
  }

  private setTrayHaloVisible(visible: boolean): void {
    this.trayHaloOutline.visible = visible;
    this.trayHalo.visible = visible;
  }

  private computeCanShowDiceIdleGlow(): boolean {
    if (!this.snapshot || !this.allowHumanRollGlow) return false;
    if (this.snapshot.phase !== 'awaiting_roll') return false;
    const curTurnSeat = this.snapshot.seats[this.activeSeat];
    return Boolean(curTurnSeat?.isHuman && curTurnSeat.skipTurns === 0);
  }

  private hideAllSpecialProps(): void {
    this.rocketGroup.visible = false;
    this.bananaGroup.visible = false;
    this.dizzyStarsGroup.visible = false;
    this.parasolGroup.visible = false;
    this.shieldDomeGroup.visible = false;
    this.miniDiceGroup.visible = false;
    this.antennaGroup.visible = false;
    this.rainbowBridgeGroup.visible = false;
    this.gachaGroup.visible = false;
    this.crownGroup.visible = false;
    for (let i = 0; i < this.swapRings.length; i++) {
      this.swapRings[i].group.visible = false;
    }
    for (let i = 0; i < this.balloonGroups.length; i++) {
      this.balloonGroups[i].visible = false;
    }
  }

  private stepRingPool(pool: EffectRing[], now: number): boolean {
    let anyActive = false;
    for (let i = 0; i < pool.length; i++) {
      const r = pool[i];
      if (!r.active) continue;
      const elapsed = Math.max(0, now - r.startMs);
      if (elapsed >= r.durationMs) {
        r.active = false;
        r.mesh.visible = false;
      } else {
        const t = elapsed / r.durationMs;
        const eased = 1 - (1 - t) * (1 - t);
        r.mesh.scale.setScalar(r.baseScale + eased * r.expandScale);
        r.mat.opacity = 0.95 * (1 - t);
        r.outlineMat.opacity = 0.88 * (1 - t);
        anyActive = true;
      }
    }
    return anyActive;
  }

  private spawnSonicRing(x: number, y: number, z: number, yaw: number, now: number): void {
    for (let i = 0; i < this.sonicRings.length; i++) {
      const r = this.sonicRings[i];
      if (!r.active) {
        r.active = true;
        r.startMs = now;
        r.durationMs = 340;
        r.baseScale = 0.48;
        r.expandScale = 1.45;
        r.mesh.visible = true;
        r.mesh.position.set(x, y, z);
        r.mesh.rotation.set(0, yaw, 0);
        r.mesh.scale.setScalar(r.baseScale);
        r.mat.opacity = 0.95;
        r.outlineMat.opacity = 0.85;
        return;
      }
    }
  }

  private spawnSignalRing(x: number, y: number, z: number, now: number): void {
    for (let i = 0; i < this.signalRings.length; i++) {
      const r = this.signalRings[i];
      if (!r.active) {
        r.active = true;
        r.startMs = now;
        r.durationMs = 420;
        r.baseScale = 0.55;
        r.expandScale = 2.1;
        r.mesh.visible = true;
        r.mesh.position.set(x, y, z);
        r.mesh.scale.setScalar(r.baseScale);
        r.mat.opacity = 0.96;
        r.outlineMat.opacity = 0.86;
        return;
      }
    }
  }

  private spawnConfettiBurst(x: number, y: number, z: number, now: number, speedMultiplier = 1): void {
    const dur = Math.round(760 / speedMultiplier);
    for (let i = 0; i < this.confettiPool.length; i++) {
      const p = this.confettiPool[i];
      const ang = (i / this.confettiPool.length) * TAU + 0.25;
      const spd = 1.15 + (i % 3) * 0.42;
      p.active = true;
      p.startMs = now;
      p.durationMs = dur;
      p.originX = x;
      p.originY = y;
      p.originZ = z;
      p.vx = Math.cos(ang) * spd;
      p.vy = 2.65 + (i % 4) * 0.45;
      p.vz = Math.sin(ang) * spd;
      p.spinX = 6 + (i % 3) * 3;
      p.spinY = 7 + (i % 4) * 2.5;
      p.spinZ = 5 + (i % 2) * 4;
      p.mesh.visible = true;
      p.mesh.position.set(x, y, z);
      p.mesh.scale.setScalar(1);
    }
  }

  private stepConfetti(now: number): boolean {
    let anyActive = false;
    for (let i = 0; i < this.confettiPool.length; i++) {
      const p = this.confettiPool[i];
      if (!p.active) continue;
      const elapsed = Math.max(0, now - p.startMs);
      if (elapsed >= p.durationMs) {
        p.active = false;
        p.mesh.visible = false;
      } else {
        const t = elapsed / p.durationMs;
        const sec = elapsed * 0.001;
        const gravity = 6.2;
        p.mesh.position.set(
          p.originX + p.vx * sec,
          Math.max(0.08, p.originY + p.vy * sec - 0.5 * gravity * sec * sec),
          p.originZ + p.vz * sec,
        );
        p.mesh.rotation.set(p.spinX * sec, p.spinY * sec, p.spinZ * sec);
        const sc = t > 0.72 ? clamp(1 - (t - 0.72) / 0.28, 0.01, 1) : 1;
        p.mesh.scale.setScalar(sc);
        anyActive = true;
      }
    }
    return anyActive;
  }

  private requestFocusCamera(
    tx: number,
    ty: number,
    tz: number,
    distance: number,
    pitchDeg: number,
    orbitAmpRad: number,
    speedMultiplier: number,
  ): void {
    const fc = this.focusCam;
    if (!fc.active && fc.rawBlend <= 0.01) {
      fc.smoothX = tx;
      fc.smoothY = ty;
      fc.smoothZ = tz;
      fc.smoothDist = distance;
      fc.orbitPhase = 0;
    }
    fc.active = true;
    fc.holdUntilMs = 0;
    fc.targetX = tx;
    fc.targetY = ty;
    fc.targetZ = tz;
    fc.distance = distance;
    fc.pitchDeg = pitchDeg;
    fc.orbitAmpRad = orbitAmpRad;
    fc.speedMultiplier = speedMultiplier;
  }

  private releaseFocusCamera(now: number, speedMultiplier: number): void {
    const fc = this.focusCam;
    if (!fc.active) return;
    fc.active = false;
    fc.speedMultiplier = speedMultiplier;
    fc.holdUntilMs = now + Math.round(210 / speedMultiplier);
  }

  private triggerCameraShake(now: number, durationMs = 300): void {
    this.focusCam.shakeStartMs = now;
    this.focusCam.shakeDurMs = durationMs;
  }

  private resetFocusCamera(): void {
    const fc = this.focusCam;
    fc.active = false;
    fc.rawBlend = 0;
    fc.holdUntilMs = 0;
    fc.shakeStartMs = -1;
    fc.lastNow = -1;
    this.applyOverviewToRenderCamera();
  }

  private applyOverviewToRenderCamera(): void {
    const { width, height } = this.viewport;
    this.camera.fov = this.baseFov;
    this.camera.aspect = this.baseCamera.aspect;
    if (width > 0 && height > 0) {
      this.camera.setViewOffset(width, height, this.baseViewOffsetX, this.baseViewOffsetY, width, height);
    }
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.baseLookAt);
    this.camera.updateMatrixWorld();
  }

  private stepFocusCamera(now: number): void {
    const fc = this.focusCam;
    if (fc.lastNow < 0) fc.lastNow = now;
    const dtMs = clamp(now - fc.lastNow, 0, 50);
    fc.lastNow = now;
    const dtSec = dtMs * 0.001;

    // Exponentially damp focus target & distance for silky-smooth motion tracking
    const trackRate = 1 - Math.exp(-dtSec * 11 * fc.speedMultiplier);
    fc.smoothX += (fc.targetX - fc.smoothX) * trackRate;
    fc.smoothY += (fc.targetY - fc.smoothY) * trackRate;
    fc.smoothZ += (fc.targetZ - fc.smoothZ) * trackRate;
    fc.smoothDist += (fc.distance - fc.smoothDist) * trackRate;

    if (fc.active) {
      const rampInMs = 220 / fc.speedMultiplier;
      fc.rawBlend = clamp(fc.rawBlend + dtMs / rampInMs, 0, 1);
      if (fc.orbitAmpRad > 0) {
        fc.orbitPhase += dtSec * 1.95 * fc.speedMultiplier;
      }
    } else if (now >= fc.holdUntilMs) {
      const rampOutMs = 340 / fc.speedMultiplier;
      fc.rawBlend = clamp(fc.rawBlend - dtMs / rampOutMs, 0, 1);
    }

    if (fc.rawBlend <= 0.0001 && !fc.active) {
      fc.rawBlend = 0;
      fc.lastNow = -1;
      this.applyOverviewToRenderCamera();
      return;
    }

    const b = fc.rawBlend;
    const eased = b * b * (3 - 2 * b);
    const portraitMul = this.isPortraitViewport() ? 1.14 : 1.0;
    const dist = fc.smoothDist * portraitMul;
    const pitchRad = T.MathUtils.degToRad(fc.pitchDeg);
    const azimuth = Math.sin(fc.orbitPhase) * fc.orbitAmpRad;
    const horiz = dist * Math.cos(pitchRad);

    const fx = fc.smoothX + horiz * Math.sin(azimuth);
    const fy = Math.max(1.85, fc.smoothY + dist * Math.sin(pitchRad));
    const fz = fc.smoothZ + horiz * Math.cos(azimuth);

    this.tmpCamPos.set(
      this.baseCamPos.x + (fx - this.baseCamPos.x) * eased,
      this.baseCamPos.y + (fy - this.baseCamPos.y) * eased,
      this.baseCamPos.z + (fz - this.baseCamPos.z) * eased,
    );
    this.tmpLookAt.set(
      this.baseLookAt.x + (fc.smoothX - this.baseLookAt.x) * eased,
      this.baseLookAt.y + (fc.smoothY - this.baseLookAt.y) * eased,
      this.baseLookAt.z + (fc.smoothZ - this.baseLookAt.z) * eased,
    );

    // Playful decaying micro-shake on banana/slip impact
    if (fc.shakeStartMs >= 0) {
      const sElapsed = now - fc.shakeStartMs;
      if (sElapsed >= fc.shakeDurMs) {
        fc.shakeStartMs = -1;
      } else if (sElapsed >= 0) {
        const st = sElapsed / fc.shakeDurMs;
        const amp = 0.14 * (1 - st) * (1 - st) * eased;
        const ox = Math.sin(st * Math.PI * 10) * amp;
        const oy = Math.cos(st * Math.PI * 8) * amp * 0.65;
        this.tmpCamPos.x += ox;
        this.tmpCamPos.y += oy;
        this.tmpLookAt.x += ox * 0.5;
        this.tmpLookAt.y += oy * 0.5;
      }
    }

    const { width, height } = this.viewport;
    this.camera.fov = this.baseFov + (38 - this.baseFov) * eased;
    this.camera.aspect = this.baseCamera.aspect;
    if (width > 0 && height > 0) {
      const offsetWeight = 1 - eased * 0.55;
      this.camera.setViewOffset(
        width,
        height,
        this.baseViewOffsetX * offsetWeight,
        this.baseViewOffsetY * offsetWeight,
        width,
        height,
      );
    }
    this.camera.position.copy(this.tmpCamPos);
    this.camera.lookAt(this.tmpLookAt);
    this.camera.updateMatrixWorld();
  }

  private tileWorldCenter(tileIndex: number): { x: number; y: number; z: number } {
    const idx = clamp(tileIndex, 0, this.tiles.length - 1);
    const tile = this.tiles[idx];
    return { x: tile.x, y: tileHeightFor(tile.kind), z: tile.z };
  }

  private idleFacingYawForTile(tileIndex: number): number {
    const idx = clamp(tileIndex, 0, this.tiles.length - 1);
    if (idx >= this.tiles.length - 1) return 0; // Goal podium: face camera proudly!
    const cur = this.tiles[idx];
    const nxt = this.tiles[idx + 1];
    const dx = nxt.x - cur.x;
    const dz = nxt.z - cur.z;
    // Gentle bias toward camera (+Z) so adorable minifigure faces stay readable
    const pathYaw = Math.atan2(dx, dz);
    return clamp(Math.sin(pathYaw) * 0.42, -0.42, 0.42);
  }

  private syncShieldToFigure(slot: SeatPawnSlot, scale: number, extraScaleMul = 1): void {
    slot.shieldGroup.position.y = slot.figureHolder.position.y + 0.56 * scale;
    slot.shieldGroup.scale.setScalar(scale * extraScaleMul);
  }

  private updateRestSleepZ(
    slot: SeatPawnSlot,
    timeSec: number,
    animated: boolean,
    currentFigScale: number,
  ): void {
    slot.restGroup.visible = true;
    slot.restGroup.position.set(
      0,
      slot.figureHolder.position.y + 2.65 * currentFigScale + 0.06,
      0,
    );
    const camYaw = Math.atan2(
      this.camera.position.x - slot.root.position.x,
      this.camera.position.z - slot.root.position.z,
    );
    const count = slot.restGlyphs.length;
    for (let idx = 0; idx < count; idx++) {
      const cycle = animated
        ? (((timeSec * 0.48 + idx / count) % 1) + 1) % 1
        : SLEEP_Z_STATIC_CYCLES[idx % SLEEP_Z_STATIC_CYCLES.length];
      const fadeIn = T.MathUtils.smoothstep(cycle, 0, 0.2);
      const fadeOut = 1 - T.MathUtils.smoothstep(cycle, 0.68, 1.0);
      const alpha = fadeIn * fadeOut * 0.94;
      const glyph = slot.restGlyphs[idx];
      const mat = slot.restMats[idx];
      const outMat = slot.restOutlineMats[idx];
      if (alpha <= 0.01) {
        glyph.visible = false;
        continue;
      }
      glyph.visible = true;
      mat.opacity = alpha;
      outMat.opacity = alpha * 0.78;
      const driftX = 0.08 + cycle * 0.16 + Math.sin(cycle * TAU + idx * 1.4) * 0.08;
      const driftZ = Math.cos(cycle * TAU * 0.7 + idx) * 0.05;
      glyph.position.set(driftX, cycle * 0.86, driftZ);
      glyph.rotation.set(0, camYaw, animated ? 0.12 * Math.sin(cycle * TAU) : 0.06 * (idx - 1));
      const sc = 0.56 + 0.56 * T.MathUtils.smoothstep(cycle, 0, 0.36);
      glyph.scale.setScalar(sc);
    }
  }

  private syncPawnsFromDisplayTiles(excludeSeats?: Set<number>): void {
    // Group visible seats by displayTileIndex for anti-clipping crowd layout
    const tileGroups = new Map<number, SeatPawnSlot[]>();
    for (let i = 0; i < this.pawnSlots.length; i++) {
      const slot = this.pawnSlots[i];
      if (!slot.visible) continue;
      const tIdx = clamp(this.displayTiles[slot.seatIndex] ?? 0, 0, this.tiles.length - 1);
      let list = tileGroups.get(tIdx);
      if (!list) {
        list = [];
        tileGroups.set(tIdx, list);
      }
      list.push(slot);
    }

    const baseFigScale = baseFigureScaleFor(this.courseLength);

    for (const [tIdx, list] of tileGroups) {
      const center = this.tileWorldCenter(tIdx);
      const count = list.length;
      const yaw = this.idleFacingYawForTile(tIdx);

      for (let i = 0; i < count; i++) {
        const slot = list[i];
        let ox = 0;
        let oz = 0;
        let figScale = baseFigScale;
        let pedScale = 1.0;

        if (count === 2) {
          const off = CROWD_OFFSETS_2[i % 2];
          ox = off[0];
          oz = off[1];
          figScale = baseFigScale * 0.86;
          pedScale = 0.86;
        } else if (count >= 3) {
          const off = CROWD_OFFSETS_4[i % 4];
          ox = off[0];
          oz = off[1];
          figScale = baseFigScale * 0.80;
          pedScale = 0.76;
        }

        slot.restX = center.x + ox;
        slot.restY = center.y;
        slot.restZ = center.z + oz;
        slot.restYaw = yaw;
        slot.figureScale = figScale;
        slot.pedestalScale = pedScale;

        if (excludeSeats?.has(slot.seatIndex)) continue;
        if (this.openingAnim.active) continue;
        if (this.victoryAnim.active && slot.seatIndex === this.victoryAnim.winnerSeat) continue;

        slot.root.visible = true;
        slot.root.position.set(slot.restX, slot.restY, slot.restZ);
        slot.pedestalGroup.position.y = 0;
        slot.pedestalGroup.scale.setScalar(slot.pedestalScale);
        slot.hitMesh.scale.setScalar(slot.pedestalScale);
        slot.shadow.scale.setScalar(slot.pedestalScale);
        slot.figureHolder.position.set(0, PEDESTAL_TOP_Y * slot.pedestalScale, 0);
        slot.figureHolder.rotation.set(0, slot.restYaw, 0);
        slot.shieldGroup.visible = this.showsShield(slot);
        this.syncShieldToFigure(slot, slot.pedestalScale);
        if (slot.rigged) {
          slot.rigged.group.scale.setScalar(slot.figureScale);
        }
        this.setActiveRingVisible(slot, this.idleRingColorFor(slot) !== null);
      }
    }
  }

  private applyDiceRestTransform(): void {
    const count = this.visibleDiceCount;
    for (let i = 0; i < 2; i++) {
      const unit = this.diceUnits[i];
      const show = i < count;
      unit.group.visible = show;
      unit.shadow.visible = show;
      if (!show) continue;

      unit.face = this.lastDiceValues[i] ?? 6;
      unit.restX = count === 1 ? 0 : i === 0 ? -DUAL_DIE_OFFSET_X : DUAL_DIE_OFFSET_X;
      setFaceUpQuaternion(unit.face, unit.restYaw, this.tmpQuatA, this.tmpQuatB);
      unit.body.quaternion.copy(this.tmpQuatA);
      unit.group.position.set(unit.restX, DIE_REST_Y, TRAY_CENTER_Z);
      unit.shadow.position.set(unit.restX, TRAY_FELT_Y + 0.008, TRAY_CENTER_Z);
      unit.shadow.scale.setScalar(1.0);
    }
  }

  // ── Effect Helpers ─────────────────────────────────────────────────────────

  private spawnEffectRing(
    x: number,
    y: number,
    z: number,
    colorHex: number,
    now: number,
    durationMs = 460,
    baseScale = 0.6,
    expandScale = 1.25,
  ): void {
    for (let i = 0; i < this.effectRings.length; i++) {
      const r = this.effectRings[i];
      if (!r.active) {
        r.active = true;
        r.startMs = now;
        r.durationMs = durationMs;
        r.baseScale = baseScale;
        r.expandScale = expandScale;
        r.mesh.visible = true;
        r.mesh.position.set(x, y + 0.028, z);
        r.mesh.scale.setScalar(baseScale);
        r.mat.color.setHex(colorHex);
        r.mat.opacity = 0.95;
        r.outlineMat.opacity = 0.88;
        return;
      }
    }
  }

  private hideEffectRings(): void {
    for (let i = 0; i < this.effectRings.length; i++) {
      this.effectRings[i].active = false;
      this.effectRings[i].mesh.visible = false;
    }
    for (let i = 0; i < this.sonicRings.length; i++) {
      this.sonicRings[i].active = false;
      this.sonicRings[i].mesh.visible = false;
    }
    for (let i = 0; i < this.signalRings.length; i++) {
      this.signalRings[i].active = false;
      this.signalRings[i].mesh.visible = false;
    }
    for (let i = 0; i < this.confettiPool.length; i++) {
      this.confettiPool[i].active = false;
      this.confettiPool[i].mesh.visible = false;
    }
  }

  private hideTrailOrbs(): void {
    for (let i = 0; i < this.trailOrbs.length; i++) {
      this.trailOrbs[i].visible = false;
    }
  }

  private updateBoostTrail(
    fx: number,
    fy: number,
    fz: number,
    tx: number,
    ty: number,
    tz: number,
    arcH: number,
    u: number,
    now: number,
    colorHex = BOOST_TRAIL_COLOR,
  ): void {
    for (let i = 0; i < TRAIL_ORB_COUNT; i++) {
      const lag = u - (i + 1) * 0.042;
      const orb = this.trailOrbs[i];
      const mat = this.trailOrbMats[i];
      const outlineMat = this.trailOrbOutlineMats[i];
      if (lag <= 0.01 || lag >= 0.99) {
        orb.visible = false;
        continue;
      }
      const su = lag * lag * (3 - 2 * lag);
      const lx = fx + (tx - fx) * su;
      const lz = fz + (tz - fz) * su;
      const ly = fy + (ty - fy) * su + PEDESTAL_TOP_Y + 0.45 + 4 * lag * (1 - lag) * arcH;
      const fade = 1 - i / TRAIL_ORB_COUNT;
      orb.visible = true;
      orb.position.set(lx, ly, lz);
      orb.rotation.set(now * 0.005 + i, now * 0.007 + i, 0);
      orb.scale.setScalar(0.55 + fade * 0.82);
      mat.color.setHex(colorHex);
      mat.opacity = 0.95 * fade;
      outlineMat.opacity = 0.88 * fade;
    }
  }

  private hideVictoryRings(): void {
    for (let i = 0; i < this.victoryRings.length; i++) {
      this.victoryRings[i].mesh.visible = false;
      this.victoryRings[i].mat.opacity = 0;
      this.victoryRings[i].outlineMat.opacity = 0;
    }
  }

  private triggerTrayPulse(now: number): void {
    this.trayPulseStartMs = now;
    this.trayPulseOutline.position.set(0, TRAY_FELT_Y + 0.018, TRAY_CENTER_Z);
    this.trayPulseOutline.scale.setScalar(0.85);
    this.trayPulseOutlineMat.opacity = 0.88;
    this.trayPulseOutline.visible = true;
    this.trayPulse.position.set(0, TRAY_FELT_Y + 0.022, TRAY_CENTER_Z);
    this.trayPulse.scale.setScalar(0.85);
    this.trayPulseMat.opacity = 0.94;
    this.trayPulse.visible = true;
  }

  // ── Animation Steppers ─────────────────────────────────────────────────────

  private stepDiceRollAnim(now: number): void {
    const anim = this.diceAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);
    const t = clamp(elapsed / anim.durationMs, 0, 1);

    const moveT = clamp(t / 0.84, 0, 1);
    const easeMove = 1 - (1 - moveT) * (1 - moveT);

    // 3-bounce lively parabola inside the green-baize tray
    let lift = 0;
    if (t < 0.54) {
      const u = t / 0.54;
      lift = 4 * u * (1 - u) * 2.65;
    } else if (t < 0.78) {
      const u = (t - 0.54) / 0.24;
      lift = 4 * u * (1 - u) * 0.92;
    } else if (t < 0.92) {
      const u = (t - 0.78) / 0.14;
      lift = 4 * u * (1 - u) * 0.24;
    }

    const spinEase = 1 - Math.pow(1 - t, 2.2);

    for (let i = 0; i < anim.diceCount; i++) {
      const unit = this.diceUnits[i];
      const x = unit.startX + (unit.restX - unit.startX) * easeMove;
      const z = unit.startZ + (TRAY_CENTER_Z - unit.startZ) * easeMove;
      // Subtle bounce phase offset between dual dice so they feel joyfully organic
      const dieLift = i === 1 ? lift * 0.94 : lift;

      unit.group.position.set(x, DIE_REST_Y + dieLift, z);
      unit.shadow.position.set(x, TRAY_FELT_Y + 0.008, z);
      unit.shadow.scale.setScalar(clamp(1 - dieLift * 0.14, 0.45, 1.0));

      this.tmpQuatA.setFromAxisAngle(unit.spinAxis, unit.spinRadians * spinEase);
      this.tmpQuatB.multiplyQuaternions(this.tmpQuatA, unit.startQuat);

      if (t < 0.62) {
        unit.body.quaternion.copy(this.tmpQuatB);
      } else {
        const settleT = clamp((t - 0.62) / 0.34, 0, 1);
        const smooth = settleT * settleT * (3 - 2 * settleT);
        unit.body.quaternion.copy(this.tmpQuatB).slerp(unit.endQuat, smooth);
      }
    }

    if (!anim.impactFired && t >= 0.78) {
      anim.impactFired = true;
      this.triggerTrayPulse(now);
    }

    if (t >= 1) {
      anim.active = false;
      this.applyDiceRestTransform();
    }
  }

  private setLiveCalloutForSeat(
    stepIndex: number,
    slot: SeatPawnSlot,
    env: { alpha: number; scale: number },
    accentColor: number,
  ): void {
    if (env.alpha <= 0.01) {
      this.liveCallout.active = false;
      return;
    }
    const figScale = slot.rigged ? slot.rigged.group.scale.x : slot.figureScale;
    this.liveCallout.active = true;
    this.liveCallout.stepIndex = stepIndex;
    this.liveCallout.worldX = slot.root.position.x;
    this.liveCallout.worldY =
      slot.root.position.y + slot.figureHolder.position.y + 2.75 * figScale + 0.22;
    this.liveCallout.worldZ = slot.root.position.z;
    this.liveCallout.alpha = env.alpha;
    this.liveCallout.scale = env.scale;
    this.liveCallout.accentColor = accentColor;
  }

  private setLiveCalloutWorld(
    stepIndex: number,
    wx: number,
    wy: number,
    wz: number,
    env: { alpha: number; scale: number },
    accentColor: number,
  ): void {
    if (env.alpha <= 0.01) {
      this.liveCallout.active = false;
      return;
    }
    this.liveCallout.active = true;
    this.liveCallout.stepIndex = stepIndex;
    this.liveCallout.worldX = wx;
    this.liveCallout.worldY = wy;
    this.liveCallout.worldZ = wz;
    this.liveCallout.alpha = env.alpha;
    this.liveCallout.scale = env.scale;
    this.liveCallout.accentColor = accentColor;
  }

  private poseCueAnticipation(
    slot: SeatPawnSlot,
    cueProgress: number,
    tSec: number,
    mood: 'cheer' | 'surprise' | 'cozy',
  ): void {
    const pedTop = PEDESTAL_TOP_Y * slot.pedestalScale;
    const perk = Math.sin(clamp(cueProgress, 0, 1) * Math.PI);
    const tinyLift = mood === 'cheer' ? Math.max(0, Math.sin(cueProgress * Math.PI * 2)) * 0.045 : 0;

    slot.root.visible = true;
    this.setActiveRingVisible(slot, false);
    slot.root.position.set(slot.restX, slot.restY, slot.restZ);
    slot.pedestalGroup.position.y = 0;
    slot.pedestalGroup.scale.setScalar(slot.pedestalScale);
    slot.figureHolder.position.set(0, pedTop + tinyLift, 0);
    slot.figureHolder.rotation.set(0, 0, 0);
    this.syncShieldToFigure(slot, slot.pedestalScale);
    slot.shadow.scale.setScalar(slot.pedestalScale);

    if (slot.rigged) {
      slot.rigged.group.scale.setScalar(slot.figureScale);
      slot.rigged.pose(tSec, 0, 0);
      const { head, left, right } = slot.rigged.bones;
      if (mood === 'cheer') {
        head.rotation.x -= 0.10 * perk;
        left.rotation.x -= 0.42 * perk;
        right.rotation.x -= 0.42 * perk;
      } else if (mood === 'surprise') {
        head.rotation.x -= 0.07 * perk;
        head.rotation.z += 0.14 * perk;
        left.rotation.z -= 0.22 * perk;
        right.rotation.z += 0.22 * perk;
      } else {
        head.rotation.x += 0.14 * perk;
      }
    }
  }

  private stepShowcaseAnim(now: number): void {
    const anim = this.showcaseAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);
    const tSec = now * 0.001;
    const slot = this.pawnSlots[anim.seat];

    if (elapsed >= anim.durationMs) {
      anim.active = false;
      anim.onStepSfx = null;
      this.liveCallout.active = false;
      this.hideAllSpecialProps();
      this.releaseFocusCamera(now, anim.speedMultiplier);
      if (this.snapshot) {
        const curTurnSeat = this.snapshot.seats[this.activeSeat];
        this.diceIdleActive =
          this.computeCanShowDiceIdleGlow() && !this.diceAnim.active && !this.stepAnim.active;
        if (curTurnSeat?.doubleDiceReady) {
          this.visibleDiceCount = 2;
        } else if (this.snapshot.phase === 'awaiting_roll') {
          this.visibleDiceCount = 1;
        }
        this.applyDiceRestTransform();
        this.setTrayHaloVisible(this.diceIdleActive);
      }
      this.syncPawnsFromDisplayTiles();
      return;
    }

    this.tmpSeatSet.clear();
    this.tmpSeatSet.add(anim.seat);
    this.syncPawnsFromDisplayTiles(this.tmpSeatSet);
    this.hideAllSpecialProps();

    if (!slot || !slot.visible) {
      this.liveCallout.active = false;
      return;
    }

    const px = slot.restX;
    const py = slot.restY;
    const pz = slot.restZ;
    const pedTop = PEDESTAL_TOP_Y * slot.pedestalScale;
    const accent =
      anim.item === 'luckyShield'
        ? SHIELD_RING_COLOR
        : anim.item === 'remoteDice'
          ? BONUS_RING_COLOR
          : ITEM_RING_COLOR;
    const calloutEnv = computeCalloutEnvelope(
      elapsed,
      anim.cueMs,
      anim.actionDurMs,
      anim.calloutAppearMs,
      anim.speedMultiplier,
    );

    // Beat 1 & Beat 2: Lock low-angle 3/4 hero close-up & display overhead callout before item erupts!
    this.requestFocusCamera(px, py + 0.85, pz, 5.05, 25.5, 0.175, anim.speedMultiplier);

    if (elapsed < anim.cueMs) {
      this.poseCueAnticipation(slot, elapsed / Math.max(1, anim.cueMs), tSec, 'cheer');
      this.setLiveCalloutForSeat(-1, slot, calloutEnv, accent);
      return;
    }

    // Beat 3: Erupt bespoke 3D item showcase effect & SFX!
    const u = clamp((elapsed - anim.cueMs) / Math.max(1, anim.actionDurMs), 0, 1);

    slot.root.visible = true;
    slot.root.position.set(px, py, pz);
    slot.pedestalGroup.position.y = 0;
    slot.pedestalGroup.scale.setScalar(slot.pedestalScale);
    this.setActiveRingVisible(slot, false);
    if (slot.rigged) {
      slot.rigged.group.scale.setScalar(slot.figureScale);
      slot.rigged.pose(tSec, 0, 0);
    }

    if (anim.item === 'doubleDice') {
      if (!anim.started) {
        anim.started = true;
        anim.onStepSfx?.('sugorokuItem');
        this.spawnEffectRing(px, py, pz, ITEM_RING_COLOR, now, 520, 0.55, 1.45);
      }

      const hop = 4 * clamp(u / 0.72, 0, 1) * (1 - clamp(u / 0.72, 0, 1)) * 0.58;
      slot.figureHolder.position.set(0, pedTop + hop, 0);
      slot.figureHolder.rotation.set(0, 0, 0);
      this.syncShieldToFigure(slot, slot.pedestalScale);
      if (slot.rigged) {
        const w = Math.sin(clamp(u / 0.78, 0, 1) * Math.PI);
        slot.rigged.bones.left.rotation.x -= 2.38 * w;
        slot.rigged.bones.left.rotation.z -= 0.34 * w;
        slot.rigged.bones.right.rotation.x -= 2.38 * w;
        slot.rigged.bones.right.rotation.z += 0.34 * w;
      }

      // Twin golden glowing mini dice spiral overhead, then whoosh to front dice tray!
      this.miniDiceGroup.visible = true;
      if (u < 0.72) {
        const p = u / 0.72;
        const rad = 0.68 - p * 0.22;
        const height = py + pedTop + 0.45 + p * 1.15;
        const ang = p * TAU * 1.85;
        this.miniDieA.position.set(px + Math.cos(ang) * rad, height, pz + Math.sin(ang) * rad);
        this.miniDieB.position.set(px - Math.cos(ang) * rad, height, pz - Math.sin(ang) * rad);
        this.miniDieA.rotation.set(p * 11, p * 14, p * 7);
        this.miniDieB.rotation.set(-p * 12, p * 13, -p * 8);
        const sc = 0.52 * (0.65 + 0.5 * Math.sin(p * Math.PI * 0.5));
        this.miniDieA.scale.setScalar(sc);
        this.miniDieB.scale.setScalar(sc);
      } else {
        const fly = (u - 0.72) / 0.28;
        const su = fly * fly * (3 - 2 * fly);
        const startY = py + pedTop + 1.60;
        const arc = 4 * fly * (1 - fly) * 1.25;
        this.miniDieA.position.set(
          px + (-DUAL_DIE_OFFSET_X - px) * su,
          startY + (DIE_REST_Y - startY) * su + arc,
          pz + (TRAY_CENTER_Z - pz) * su,
        );
        this.miniDieB.position.set(
          px + (DUAL_DIE_OFFSET_X - px) * su,
          startY + (DIE_REST_Y - startY) * su + arc,
          pz + (TRAY_CENTER_Z - pz) * su,
        );
        this.miniDieA.rotation.set(fly * 9, fly * 12, 0);
        this.miniDieB.rotation.set(-fly * 9, -fly * 12, 0);
        const sc = 0.58 * (1 - fly * 0.35);
        this.miniDieA.scale.setScalar(sc);
        this.miniDieB.scale.setScalar(sc);
        if (!anim.trayPulseFired && fly >= 0.78) {
          anim.trayPulseFired = true;
          this.visibleDiceCount = 2;
          this.applyDiceRestTransform();
          this.triggerTrayPulse(now);
        }
      }
    } else if (anim.item === 'remoteDice') {
      if (!anim.started) {
        anim.started = true;
        anim.onStepSfx?.('sugorokuItem');
        this.spawnEffectRing(px, py, pz, SHIELD_RING_COLOR, now, 480, 0.55, 1.35);
      }

      slot.figureHolder.position.set(0, pedTop + Math.sin(u * Math.PI) * 0.14, 0);
      slot.figureHolder.rotation.set(0, 0, 0);
      this.syncShieldToFigure(slot, slot.pedestalScale);
      if (slot.rigged) {
        const w = Math.sin(u * Math.PI);
        slot.rigged.bones.right.rotation.x -= 1.38 * w;
        slot.rigged.bones.right.rotation.z += 0.16 * w;
        slot.rigged.bones.head.rotation.z -= 0.12 * w;
      }

      // Brick-style wood-gold mini antenna rises overhead & emits 3 staggered holographic signal rings
      const rise = Math.sin(clamp(u / 0.25, 0, 1) * Math.PI * 0.5);
      const fadeOut = u > 0.84 ? 1 - (u - 0.84) / 0.16 : 1;
      const antY = py + pedTop + 1.25 + rise * 0.25;
      this.antennaGroup.visible = true;
      this.antennaGroup.position.set(px, antY, pz);
      this.antennaGroup.rotation.y = u * Math.PI * 1.4;
      this.antennaGroup.scale.setScalar(0.95 * rise * fadeOut);

      const sigThresholds = [0.16, 0.42, 0.68];
      while (anim.signalFired < sigThresholds.length && u >= sigThresholds[anim.signalFired]) {
        anim.signalFired += 1;
        this.spawnSignalRing(px, antY + 0.48, pz, now);
      }
    } else if (anim.item === 'luckyShield') {
      if (!anim.started) {
        anim.started = true;
        anim.onStepSfx?.('sugorokuShield');
        this.spawnEffectRing(px, py, pz, SHIELD_RING_COLOR, now, 540, 0.55, 1.55);
      }

      const hop = 4 * u * (1 - u) * 0.26;
      slot.figureHolder.position.set(0, pedTop + hop, 0);
      slot.figureHolder.rotation.set(0, 0, 0);
      this.syncShieldToFigure(slot, slot.pedestalScale);
      if (slot.rigged) {
        const w = Math.sin(u * Math.PI);
        slot.rigged.bones.right.rotation.x -= 1.85 * w;
        slot.rigged.bones.right.rotation.z += 0.22 * w;
      }

      const bloom = Math.sin(clamp(u / 0.35, 0, 1) * Math.PI * 0.5);
      const shrink = u > 0.82 ? 1 - (u - 0.82) / 0.18 : 1;
      this.parasolGroup.visible = true;
      this.parasolGroup.position.set(px + 0.12, py + pedTop + 1.18 + hop, pz);
      this.parasolGroup.rotation.set(0.08, u * TAU * 1.5, -0.14);
      this.parasolGroup.scale.setScalar(bloom * shrink * 1.05);

      this.shieldDomeGroup.visible = true;
      this.shieldDomeGroup.position.set(px, py + pedTop + hop + 0.18, pz);
      this.shieldDomeGroup.rotation.y = -u * TAU;
      this.shieldDomeGroup.scale.setScalar(bloom * (0.94 + 0.08 * Math.sin(u * Math.PI * 3)));
      this.shieldDomeMat.opacity = 0.30 * shrink;
      this.shieldDomeRimMat.opacity = 0.88 * shrink;
    } else {
      if (!anim.started) {
        anim.started = true;
        anim.onStepSfx?.('sugorokuItem');
        this.spawnEffectRing(px, py, pz, ITEM_RING_COLOR, now, 480, 0.55, 1.35);
      }
      const hop = 4 * u * (1 - u) * 0.48;
      slot.figureHolder.position.set(0, pedTop + hop, 0);
      slot.figureHolder.rotation.set(0, 0, 0);
      this.syncShieldToFigure(slot, slot.pedestalScale);
      if (slot.rigged) {
        const w = Math.sin(u * Math.PI);
        slot.rigged.bones.left.rotation.x -= 2.1 * w;
        slot.rigged.bones.right.rotation.x -= 2.1 * w;
      }
    }

    this.setLiveCalloutForSeat(-1, slot, calloutEnv, accent);
  }

  private stepSequenceAnim(now: number): void {
    const anim = this.stepAnim;
    if (anim.startTime < 0) {
      anim.startTime = now;
      anim.lastFrameNow = now;
    }
    const dtSec = clamp((now - anim.lastFrameNow) * 0.001, 0, 0.06);
    anim.lastFrameNow = now;

    const elapsed = Math.max(0, now - anim.startTime);
    const tSec = now * 0.001;
    const steps = anim.steps;

    // 1. Finalize any earlier steps that have completed since last frame (each step finalizes strictly once!)
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      if (elapsed < st.endMs) break;
      if (st.kind === 'walk' && !st.finished) {
        if (st.lastHopFired < st.toTiles.length - 1) {
          st.lastHopFired = st.toTiles.length - 1;
          anim.onStepSfx?.('step');
        }
        st.finished = true;
        this.displayTiles[st.seat] = st.toTiles[st.toTiles.length - 1];
      } else if (st.kind === 'boost' && !st.finished) {
        if (!st.started) {
          st.started = true;
          anim.onStepSfx?.('sugorokuBoost');
        }
        st.finished = true;
        this.displayTiles[st.seat] = st.toTile;
        const dst = this.tileWorldCenter(st.toTile);
        const isRocket = st.reason === 'rocket' || anim.context?.usedItem === 'rocketDash';
        this.spawnEffectRing(
          dst.x,
          dst.y,
          dst.z,
          isRocket ? ROCKET_FLAME_COLOR : BOOST_TRAIL_COLOR,
          now,
          460,
          0.6,
          isRocket ? 1.55 : 1.2,
        );
        if (isRocket) {
          this.spawnConfettiBurst(dst.x, dst.y + 0.55, dst.z, now, anim.speedMultiplier);
        }
      } else if (st.kind === 'balloonGroup' && !st.finished) {
        if (!st.started) {
          st.started = true;
          anim.onStepSfx?.('sugorokuBoost');
        }
        st.finished = true;
        for (let m = 0; m < st.moves.length; m++) {
          const mv = st.moves[m];
          this.displayTiles[mv.seat] = mv.toTile;
          const dst = this.tileWorldCenter(mv.toTile);
          this.spawnEffectRing(dst.x, dst.y, dst.z, BOOST_TRAIL_COLOR, now, 420, 0.52, 1.15);
        }
      } else if (st.kind === 'slip' && !st.finished) {
        if (!st.started) {
          st.started = true;
          anim.onStepSfx?.('sugorokuSlip');
        }
        st.finished = true;
        this.displayTiles[st.seat] = st.toTile;
        const dst = this.tileWorldCenter(st.toTile);
        this.spawnEffectRing(dst.x, dst.y, dst.z, SLIP_RING_COLOR, now, 440, 0.58, 1.25);
      } else if (st.kind === 'swap' && !st.finished) {
        if (!st.started) {
          st.started = true;
          anim.onStepSfx?.('sugorokuSwap');
        }
        st.finished = true;
        for (let m = 0; m < st.moves.length; m++) {
          const mv = st.moves[m];
          this.displayTiles[mv.seat] = mv.toTile;
          const dst = this.tileWorldCenter(mv.toTile);
          this.spawnEffectRing(dst.x, dst.y, dst.z, SWAP_RING_COLOR, now, 480, 0.6, 1.35);
        }
      } else if (
        (st.kind === 'shieldBlock' ||
          st.kind === 'gainItem' ||
          st.kind === 'restSet' ||
          st.kind === 'bonusRoll') &&
        !st.started
      ) {
        st.started = true;
        this.fireReactionStepStart(st, now);
      }
    }

    // 2. Complete sequence if elapsed >= totalMs
    if (elapsed >= anim.totalMs) {
      anim.active = false;
      anim.steps = [];
      anim.onStepSfx = null;
      anim.context = null;
      this.liveCallout.active = false;
      this.hideTrailOrbs();
      this.hideAllSpecialProps();
      this.releaseFocusCamera(now, anim.speedMultiplier);
      if (this.snapshot) {
        for (let i = 0; i < this.snapshot.seats.length; i++) {
          const s = this.snapshot.seats[i];
          this.displayTiles[s.seat] = clamp(s.tileIndex, 0, this.tiles.length - 1);
        }
        const curTurnSeat = this.snapshot.seats[this.activeSeat];
        this.diceIdleActive =
          this.computeCanShowDiceIdleGlow() && !this.diceAnim.active && !this.showcaseAnim.active;
        if (curTurnSeat?.doubleDiceReady) {
          this.visibleDiceCount = 2;
        } else if (this.snapshot.phase === 'awaiting_roll') {
          this.visibleDiceCount = 1;
        }
        this.applyDiceRestTransform();
        this.setTrayHaloVisible(this.diceIdleActive);
      }
      this.syncPawnsFromDisplayTiles();
      return;
    }

    // 3. Find current active step
    let activeStep = steps[steps.length - 1];
    for (let i = 0; i < steps.length; i++) {
      if (elapsed < steps[i].endMs) {
        activeStep = steps[i];
        break;
      }
    }

    // Collect animated seat indices so idle layout doesn't override them (zero per-frame Set allocation)
    this.tmpSeatSet.clear();
    if (activeStep.kind === 'swap' || activeStep.kind === 'balloonGroup') {
      for (const mv of activeStep.moves) this.tmpSeatSet.add(mv.seat);
    } else {
      this.tmpSeatSet.add(activeStep.seat);
    }

    // Keep all non-moving pawns cleanly positioned & refresh slot restX/Y/Z
    this.syncPawnsFromDisplayTiles(this.tmpSeatSet);
    this.hideAllSpecialProps();

    let showTrail = false;

    if (activeStep.kind === 'walk') {
      // Standard walk stays in clean overview framing with no overhead callout
      this.liveCallout.active = false;
      if (this.focusCam.active) {
        this.releaseFocusCamera(now, anim.speedMultiplier);
      }

      const slot = this.pawnSlots[activeStep.seat];
      const localElapsed = Math.max(0, elapsed - activeStep.startMs);
      const hopIdx = clamp(Math.floor(localElapsed / activeStep.hopMs), 0, activeStep.toTiles.length - 1);
      const hopU = clamp((localElapsed - hopIdx * activeStep.hopMs) / activeStep.hopMs, 0, 1);

      if (hopIdx > activeStep.lastHopFired) {
        activeStep.lastHopFired = hopIdx;
        anim.onStepSfx?.('step');
      }

      if (slot && slot.visible) {
        const fromPos = this.tileWorldCenter(activeStep.fromTiles[hopIdx]);
        const toPos = this.tileWorldCenter(activeStep.toTiles[hopIdx]);
        if (!activeStep.startCaptured) {
          activeStep.startCaptured = true;
          activeStep.startX = slot.restX;
          activeStep.startZ = slot.restZ;
          activeStep.startPedestalScale = slot.pedestalScale;
          activeStep.startFigureScale = slot.figureScale;
        }

        const startX = hopIdx === 0 ? activeStep.startX : fromPos.x;
        const startZ = hopIdx === 0 ? activeStep.startZ : fromPos.z;
        const smooth = hopU * hopU * (3 - 2 * hopU);
        const px = startX + (toPos.x - startX) * smooth;
        const pz = startZ + (toPos.z - startZ) * smooth;
        const py = fromPos.y + (toPos.y - fromPos.y) * smooth;
        const hopHeight = activeStep.bounced ? 0.36 : 0.24;
        const arc = 4 * hopU * (1 - hopU) * hopHeight;

        const baseFigScale = baseFigureScaleFor(this.courseLength);
        const pedScale =
          hopIdx === 0
            ? activeStep.startPedestalScale + (1.0 - activeStep.startPedestalScale) * smooth
            : 1.0;
        const figScale =
          hopIdx === 0
            ? activeStep.startFigureScale + (baseFigScale - activeStep.startFigureScale) * smooth
            : baseFigScale;

        const dx = toPos.x - startX;
        const dz = toPos.z - startZ;
        const yaw = Math.hypot(dx, dz) > 1e-4 ? Math.atan2(dx, dz) : slot.restYaw;

        slot.root.visible = true;
        this.setActiveRingVisible(slot, false);
        slot.root.position.set(px, py, pz);
        slot.pedestalGroup.position.y = 0;
        slot.pedestalGroup.scale.setScalar(pedScale);
        slot.figureHolder.position.set(0, PEDESTAL_TOP_Y * pedScale + arc, 0);
        slot.figureHolder.rotation.set(0, yaw, Math.sin(hopU * Math.PI) * 0.06);
        this.syncShieldToFigure(slot, pedScale);
        slot.shadow.scale.setScalar(clamp(pedScale * (1 - arc * 0.35), 0.55, 1.0));

        if (slot.rigged) {
          slot.rigged.group.scale.setScalar(figScale);
          slot.walkStride += dtSec * 5.2 * anim.speedMultiplier;
          slot.rigged.pose(tSec, slot.walkStride, 1.0);
        }
      }
    } else {
      // Three-beat close-up effect step: Beat 1 camera lock -> Beat 2 overhead callout -> Beat 3 3D effect & movement!
      const localElapsed = Math.max(0, elapsed - activeStep.startMs);
      const inCue = localElapsed < activeStep.cueMs;
      const cueProgress = clamp(localElapsed / Math.max(1, activeStep.cueMs), 0, 1);
      const u = inCue ? 0 : clamp((localElapsed - activeStep.cueMs) / Math.max(1, activeStep.actionDurMs), 0, 1);
      const calloutEnv = computeCalloutEnvelope(
        localElapsed,
        activeStep.cueMs,
        activeStep.actionDurMs,
        activeStep.calloutAppearMs,
        anim.speedMultiplier,
      );

      // Surprise-event party kickoff ring erupts cleanly at start of Beat 3 (not prematurely during Beat 1/2!)
      if (!inCue && anim.context?.surpriseEvent && !anim.eventBurstFired) {
        anim.eventBurstFired = true;
        const anchorSeat =
          activeStep.kind === 'swap' || activeStep.kind === 'balloonGroup'
            ? (activeStep.moves[0]?.seat ?? this.activeSeat)
            : activeStep.seat;
        const partyPos = this.tileWorldCenter(this.displayTiles[anchorSeat] ?? 0);
        this.spawnEffectRing(partyPos.x, partyPos.y, partyPos.z, EVENT_PARTY_RING_COLOR, now, 540, 0.58, 1.65);
        this.spawnConfettiBurst(partyPos.x, partyPos.y + 0.65, partyPos.z, now, anim.speedMultiplier);
      }

      if (activeStep.kind === 'boost') {
        const isRocket = activeStep.reason === 'rocket' || anim.context?.usedItem === 'rocketDash';
        const isRainbow =
          activeStep.reason === 'event' && anim.context?.surpriseEvent === 'rainbowBridge';
        const accent = isRocket
          ? ROCKET_FLAME_COLOR
          : isRainbow
            ? EVENT_PARTY_RING_COLOR
            : 0x22c55e;
        const slot = this.pawnSlots[activeStep.seat];
        const src = this.tileWorldCenter(activeStep.fromTile);

        if (slot && slot.visible) {
          if (inCue) {
            this.requestFocusCamera(
              slot.restX,
              slot.restY + 0.85,
              slot.restZ,
              isRainbow ? 6.0 : 5.2,
              26.0,
              0.16,
              anim.speedMultiplier,
            );
            this.poseCueAnticipation(slot, cueProgress, tSec, 'cheer');
            this.setLiveCalloutForSeat(activeStep.origStepIndex, slot, calloutEnv, accent);
          } else {
            if (!activeStep.started) {
              activeStep.started = true;
              anim.onStepSfx?.('sugorokuBoost');
              this.spawnEffectRing(
                src.x,
                src.y,
                src.z,
                isRocket ? ROCKET_FLAME_COLOR : 0x22c55e,
                now,
                440,
                0.55,
                1.3,
              );
            }

            const dst = this.tileWorldCenter(activeStep.toTile);
            const su = u * u * (3 - 2 * u);
            const px = src.x + (dst.x - src.x) * su;
            const pz = src.z + (dst.z - src.z) * su;
            const py = src.y + (dst.y - src.y) * su;
            const arcH = isRocket ? 2.05 : isRainbow ? 2.15 : 1.68;
            const arc = 4 * u * (1 - u) * arcH;
            const dx = dst.x - src.x;
            const dz = dst.z - src.z;
            const chordDist = Math.hypot(dx, dz);
            const yaw = chordDist > 1e-4 ? Math.atan2(dx, dz) : 0;

            this.requestFocusCamera(
              px,
              py + Math.min(arc * 0.65, 1.25) + 0.85,
              pz,
              isRainbow ? 6.4 : 5.4,
              26.0,
              0.16,
              anim.speedMultiplier,
            );

            slot.root.visible = true;
            this.setActiveRingVisible(slot, false);
            slot.root.position.set(px, py, pz);
            slot.pedestalGroup.position.y = 0;
            slot.pedestalGroup.scale.setScalar(1.0);
            slot.figureHolder.position.set(0, PEDESTAL_TOP_Y + arc, 0);
            const airWeight = Math.sin(u * Math.PI);
            slot.figureHolder.rotation.set(
              (isRocket ? 0.42 : 0.16) * airWeight,
              yaw,
              0,
            );
            this.syncShieldToFigure(slot, 1.0);
            slot.shadow.scale.setScalar(clamp(1 - arc * 0.25, 0.36, 1.0));

            if (slot.rigged) {
              slot.rigged.group.scale.setScalar(baseFigureScaleFor(this.courseLength));
              slot.rigged.pose(tSec, 0, 0);
              const { left, right, legL, legR, head } = slot.rigged.bones;
              left.rotation.x -= (isRocket ? 2.75 : 2.45) * airWeight;
              left.rotation.z -= (isRocket ? 0.15 : 0.34) * airWeight;
              right.rotation.x -= (isRocket ? 2.75 : 2.45) * airWeight;
              right.rotation.z += (isRocket ? 0.15 : 0.34) * airWeight;
              legL.rotation.x = 0.36 * airWeight;
              legR.rotation.x = -0.30 * airWeight;
              head.rotation.x -= 0.18 * airWeight;
            }

            if (isRocket) {
              const backX = -Math.sin(yaw) * 0.24;
              const backZ = -Math.cos(yaw) * 0.24;
              this.rocketGroup.visible = true;
              this.rocketGroup.position.set(px + backX, py + PEDESTAL_TOP_Y + arc + 0.56, pz + backZ);
              this.rocketGroup.rotation.set(0.42 * airWeight, yaw, 0);
              const sonicMarks = [0.16, 0.44, 0.72];
              while (activeStep.sonicFired < sonicMarks.length && u >= sonicMarks[activeStep.sonicFired]) {
                activeStep.sonicFired += 1;
                this.spawnSonicRing(px, py + PEDESTAL_TOP_Y + arc + 0.48, pz, yaw, now);
              }
            }

            if (isRainbow && chordDist > 0.1) {
              this.rainbowBridgeGroup.visible = true;
              this.rainbowBridgeGroup.position.set(
                (src.x + dst.x) * 0.5,
                Math.max(src.y, dst.y) + 0.05,
                (src.z + dst.z) * 0.5,
              );
              this.rainbowBridgeGroup.rotation.set(0, -Math.atan2(dz, dx), 0);
              const bridgeGrow = Math.sin(clamp(u / 0.22, 0, 1) * Math.PI * 0.5);
              this.rainbowBridgeGroup.scale.set(chordDist, arcH * bridgeGrow, 1);
            }

            if (u > 0.04 && u < 0.96) {
              showTrail = true;
              this.updateBoostTrail(
                src.x,
                src.y,
                src.z,
                dst.x,
                dst.y,
                dst.z,
                arcH,
                u,
                now,
                isRocket ? ROCKET_FLAME_COLOR : BOOST_TRAIL_COLOR,
              );
            }

            this.setLiveCalloutForSeat(activeStep.origStepIndex, slot, calloutEnv, accent);
          }
        }
      } else if (activeStep.kind === 'balloonGroup') {
        const accent = BOOST_TRAIL_COLOR;
        let sumX = 0;
        let sumY = 0;
        let sumZ = 0;
        let minX = Infinity;
        let maxX = -Infinity;
        let minZ = Infinity;
        let maxZ = -Infinity;
        let visCount = 0;

        if (inCue) {
          for (let m = 0; m < activeStep.moves.length; m++) {
            const mv = activeStep.moves[m];
            const slot = this.pawnSlots[mv.seat];
            if (!slot || !slot.visible) continue;
            this.poseCueAnticipation(slot, cueProgress, tSec, 'cheer');
            sumX += slot.restX;
            sumY += slot.restY;
            sumZ += slot.restZ;
            if (slot.restX < minX) minX = slot.restX;
            if (slot.restX > maxX) maxX = slot.restX;
            if (slot.restZ < minZ) minZ = slot.restZ;
            if (slot.restZ > maxZ) maxZ = slot.restZ;
            visCount += 1;
          }
          if (visCount > 0) {
            const cx = sumX / visCount;
            const cy = sumY / visCount;
            const cz = sumZ / visCount;
            const span = Math.hypot(maxX - minX, maxZ - minZ);
            this.requestFocusCamera(
              cx,
              cy + 0.95,
              cz,
              clamp(5.6 + span * 0.72, 5.8, 12.8),
              28.0,
              0.12,
              anim.speedMultiplier,
            );
            this.setLiveCalloutWorld(activeStep.origStepIndex, cx, cy + 1.85, cz, calloutEnv, accent);
          }
        } else {
          if (!activeStep.started) {
            activeStep.started = true;
            anim.onStepSfx?.('sugorokuBoost');
            for (let m = 0; m < activeStep.moves.length; m++) {
              const src = this.tileWorldCenter(activeStep.moves[m].fromTile);
              this.spawnEffectRing(src.x, src.y, src.z, BOOST_TRAIL_COLOR, now, 460, 0.52, 1.2);
            }
          }

          const su = u * u * (3 - 2 * u);
          const arc = 4 * u * (1 - u) * 1.48;

          for (let m = 0; m < activeStep.moves.length; m++) {
            const mv = activeStep.moves[m];
            const slot = this.pawnSlots[mv.seat];
            if (!slot || !slot.visible) continue;

            const src = this.tileWorldCenter(mv.fromTile);
            const dst = this.tileWorldCenter(mv.toTile);
            const px = src.x + (dst.x - src.x) * su;
            const pz = src.z + (dst.z - src.z) * su;
            const py = src.y + (dst.y - src.y) * su;
            const sway = Math.sin(u * Math.PI * 3 + m * 1.2) * 0.14;

            sumX += px;
            sumY += py + arc * 0.5;
            sumZ += pz;
            if (px < minX) minX = px;
            if (px > maxX) maxX = px;
            if (pz < minZ) minZ = pz;
            if (pz > maxZ) maxZ = pz;
            visCount += 1;

            slot.root.visible = true;
            this.setActiveRingVisible(slot, false);
            slot.root.position.set(px, py, pz);
            slot.pedestalGroup.position.y = 0;
            slot.pedestalGroup.scale.setScalar(1.0);
            slot.figureHolder.position.set(0, PEDESTAL_TOP_Y + arc, 0);
            slot.figureHolder.rotation.set(0, 0, sway);
            this.syncShieldToFigure(slot, 1.0);
            slot.shadow.scale.setScalar(clamp(1 - arc * 0.28, 0.38, 1.0));

            if (slot.rigged) {
              slot.rigged.group.scale.setScalar(baseFigureScaleFor(this.courseLength));
              slot.rigged.pose(tSec, 0, 0);
              const air = Math.sin(u * Math.PI);
              slot.rigged.bones.right.rotation.x -= 2.55 * air;
              slot.rigged.bones.left.rotation.x -= 1.25 * air;
            }

            const balloon = this.balloonGroups[mv.seat % this.balloonGroups.length];
            if (balloon) {
              balloon.visible = true;
              balloon.position.set(px + Math.sin(u * TAU + m) * 0.08, py + PEDESTAL_TOP_Y + arc + 1.88, pz);
              balloon.rotation.set(0, 0, -sway * 0.7);
              const bScale = Math.sin(clamp(u / 0.18, 0, 1) * Math.PI * 0.5);
              balloon.scale.setScalar(bScale);
            }
          }

          if (visCount > 0) {
            const cx = sumX / visCount;
            const cy = sumY / visCount;
            const cz = sumZ / visCount;
            const span = Math.hypot(maxX - minX, maxZ - minZ);
            this.requestFocusCamera(
              cx,
              cy + 0.95,
              cz,
              clamp(5.6 + span * 0.72, 5.8, 12.8),
              28.0,
              0.12,
              anim.speedMultiplier,
            );
            this.setLiveCalloutWorld(activeStep.origStepIndex, cx, cy + 1.85, cz, calloutEnv, accent);
          }
        }
      } else if (activeStep.kind === 'slip') {
        const accent = SLIP_RING_COLOR;
        const slot = this.pawnSlots[activeStep.seat];
        const src = this.tileWorldCenter(activeStep.fromTile);

        if (slot && slot.visible) {
          if (inCue) {
            this.requestFocusCamera(slot.restX, slot.restY + 0.85, slot.restZ, 5.2, 25.5, 0, anim.speedMultiplier);
            this.poseCueAnticipation(slot, cueProgress, tSec, 'surprise');
            this.setLiveCalloutForSeat(activeStep.origStepIndex, slot, calloutEnv, accent);
          } else {
            if (!activeStep.started) {
              activeStep.started = true;
              anim.onStepSfx?.('sugorokuSlip');
              this.spawnEffectRing(src.x, src.y, src.z, SLIP_RING_COLOR, now, 460, 0.55, 1.3);
            }

            const dst = this.tileWorldCenter(activeStep.toTile);
            const su = u * u * (3 - 2 * u);
            const px = src.x + (dst.x - src.x) * su;
            const pz = src.z + (dst.z - src.z) * su;
            const py = src.y + (dst.y - src.y) * su;
            const arc = 4 * u * (1 - u) * 0.48;
            const wobble = Math.sin(u * Math.PI * 5);

            this.requestFocusCamera(px, py + 0.85, pz, 5.2, 25.5, 0, anim.speedMultiplier);
            if (!activeStep.shakeFired && u >= 0.06) {
              activeStep.shakeFired = true;
              this.triggerCameraShake(now, Math.round(320 / anim.speedMultiplier));
            }

            this.bananaGroup.visible = true;
            const bPop = Math.sin(clamp(u / 0.16, 0, 1) * Math.PI * 0.5);
            const bFade = u > 0.85 ? 1 - (u - 0.85) / 0.15 : 1;
            this.bananaGroup.position.set(src.x, src.y + 0.02, src.z);
            this.bananaGroup.rotation.y = u * 1.4;
            this.bananaGroup.scale.setScalar(1.05 * bPop * bFade);

            this.dizzyStarsGroup.visible = true;
            this.dizzyStarsGroup.position.set(px, py + PEDESTAL_TOP_Y + arc + 1.38, pz);
            this.dizzyStarsGroup.rotation.y = u * TAU * 2.5;
            this.dizzyStarsGroup.scale.setScalar(Math.sin(u * Math.PI));

            slot.root.visible = true;
            this.setActiveRingVisible(slot, false);
            slot.root.position.set(px, py, pz);
            slot.pedestalGroup.position.y = 0;
            slot.pedestalGroup.scale.setScalar(1.0);
            slot.figureHolder.position.set(0, PEDESTAL_TOP_Y + arc, 0);
            slot.figureHolder.rotation.set(-0.28 * Math.sin(u * Math.PI), slot.restYaw + wobble * 0.36, wobble * 0.25);
            this.syncShieldToFigure(slot, 1.0);
            slot.shadow.scale.setScalar(clamp(1 - arc * 0.3, 0.5, 1.0));

            if (slot.rigged) {
              slot.rigged.group.scale.setScalar(baseFigureScaleFor(this.courseLength));
              slot.rigged.pose(tSec, 0, 0);
              const air = Math.sin(u * Math.PI);
              const flail = Math.sin(u * Math.PI * 7);
              const { body, head, left, right, legL, legR } = slot.rigged.bones;
              body.rotation.x -= 0.28 * air;
              head.rotation.z = flail * 0.22 * air;
              left.rotation.x = (-1.65 + flail * 0.65) * air;
              left.rotation.z = -0.52 * air;
              right.rotation.x = (-1.65 - flail * 0.65) * air;
              right.rotation.z = 0.52 * air;
              legL.rotation.x = -0.35 * air;
              legR.rotation.x = 0.35 * air;
            }

            this.setLiveCalloutForSeat(activeStep.origStepIndex, slot, calloutEnv, accent);
          }
        }
      } else if (activeStep.kind === 'swap') {
        const accent = SWAP_RING_COLOR;
        let sumX = 0;
        let sumY = 0;
        let sumZ = 0;
        let minX = Infinity;
        let maxX = -Infinity;
        let minZ = Infinity;
        let maxZ = -Infinity;
        let visCount = 0;

        if (inCue) {
          for (let m = 0; m < activeStep.moves.length; m++) {
            const mv = activeStep.moves[m];
            const slot = this.pawnSlots[mv.seat];
            if (!slot || !slot.visible) continue;
            this.poseCueAnticipation(slot, cueProgress, tSec, 'surprise');
            sumX += slot.restX;
            sumY += slot.restY;
            sumZ += slot.restZ;
            if (slot.restX < minX) minX = slot.restX;
            if (slot.restX > maxX) maxX = slot.restX;
            if (slot.restZ < minZ) minZ = slot.restZ;
            if (slot.restZ > maxZ) maxZ = slot.restZ;
            visCount += 1;
          }
          if (visCount > 0) {
            const cx = sumX / visCount;
            const cy = sumY / visCount;
            const cz = sumZ / visCount;
            const span = Math.hypot(maxX - minX, maxZ - minZ);
            this.requestFocusCamera(
              cx,
              cy + 0.85,
              cz,
              clamp(5.6 + span * 0.72, 5.8, 13.0),
              28.0,
              0.12,
              anim.speedMultiplier,
            );
            this.setLiveCalloutWorld(activeStep.origStepIndex, cx, cy + 1.85, cz, calloutEnv, accent);
          }
        } else {
          if (!activeStep.started) {
            activeStep.started = true;
            anim.onStepSfx?.('sugorokuSwap');
            for (let m = 0; m < activeStep.moves.length; m++) {
              const src = this.tileWorldCenter(activeStep.moves[m].fromTile);
              this.spawnEffectRing(src.x, src.y, src.z, SWAP_RING_COLOR, now, 540, 0.58, 1.45);
            }
          }

          const su = u * u * (3 - 2 * u);
          const arc = 4 * u * (1 - u) * 1.98;

          for (let m = 0; m < activeStep.moves.length; m++) {
            const mv = activeStep.moves[m];
            const slot = this.pawnSlots[mv.seat];
            if (!slot || !slot.visible) continue;

            const src = this.tileWorldCenter(mv.fromTile);
            const dst = this.tileWorldCenter(mv.toTile);
            const dx = dst.x - src.x;
            const dz = dst.z - src.z;
            const dist = Math.hypot(dx, dz) || 1;
            const bowSign = m % 2 === 0 ? 1 : -1;
            const bow = Math.sin(u * Math.PI) * Math.min(0.85, dist * 0.16) * bowSign;
            const px = src.x + dx * su + (-dz / dist) * bow;
            const pz = src.z + dz * su + (dx / dist) * bow;
            const py = src.y + (dst.y - src.y) * su;

            sumX += px;
            sumY += py + arc * 0.5;
            sumZ += pz;
            if (px < minX) minX = px;
            if (px > maxX) maxX = px;
            if (pz < minZ) minZ = pz;
            if (pz > maxZ) maxZ = pz;
            visCount += 1;

            slot.root.visible = true;
            this.setActiveRingVisible(slot, false);
            slot.root.position.set(px, py, pz);
            slot.pedestalGroup.position.y = 0;
            slot.pedestalGroup.scale.setScalar(1.0);
            slot.figureHolder.position.set(0, PEDESTAL_TOP_Y + arc, 0);
            slot.figureHolder.rotation.set(0, slot.restYaw + u * TAU * 1.5 * bowSign, Math.sin(u * Math.PI) * 0.18 * bowSign);
            this.syncShieldToFigure(slot, 1.0);
            slot.shadow.scale.setScalar(clamp(1 - arc * 0.24, 0.36, 1.0));

            if (slot.rigged) {
              slot.rigged.group.scale.setScalar(baseFigureScaleFor(this.courseLength));
              slot.rigged.pose(tSec, 0, 0);
              const air = Math.sin(u * Math.PI);
              const { left, right } = slot.rigged.bones;
              left.rotation.x -= 1.85 * air;
              left.rotation.z -= 0.45 * air;
              right.rotation.x -= 1.85 * air;
              right.rotation.z += 0.45 * air;
            }

            const ring = this.swapRings[m % this.swapRings.length];
            if (ring) {
              ring.group.visible = true;
              ring.group.position.set(px, py + 0.01, pz);
              ring.outer.rotation.y = u * TAU * 2.2;
              ring.inner.rotation.y = -u * TAU * 3.0;
              const fade = Math.sin(u * Math.PI);
              ring.group.scale.setScalar(0.85 + 0.38 * fade);
              ring.outerMat.opacity = 0.92 * fade;
              ring.innerMat.opacity = 0.94 * fade;
            }
          }

          if (visCount > 0) {
            const cx = sumX / visCount;
            const cy = sumY / visCount;
            const cz = sumZ / visCount;
            const span = Math.hypot(maxX - minX, maxZ - minZ);
            this.requestFocusCamera(
              cx,
              cy + 0.85,
              cz,
              clamp(5.6 + span * 0.72, 5.8, 13.0),
              28.0,
              0.12,
              anim.speedMultiplier,
            );
            this.setLiveCalloutWorld(activeStep.origStepIndex, cx, cy + 1.85, cz, calloutEnv, accent);

            showTrail = true;
            for (let i = 0; i < TRAIL_ORB_COUNT; i++) {
              const orb = this.trailOrbs[i];
              const mat = this.trailOrbMats[i];
              const outMat = this.trailOrbOutlineMats[i];
              const phase = (u * 2.2 + i / TRAIL_ORB_COUNT) % 1;
              const ang = phase * TAU * 2.4 + i * 0.9;
              const rad = 0.45 + Math.min(span * 0.42, 1.8) * (0.4 + 0.6 * Math.sin(u * Math.PI));
              orb.visible = true;
              orb.position.set(
                cx + Math.cos(ang) * rad,
                0.3 + phase * 2.35,
                cz + Math.sin(ang) * rad,
              );
              orb.rotation.set(now * 0.008 + i, now * 0.006 + i, 0);
              orb.scale.setScalar(0.75 + 0.4 * Math.sin(phase * Math.PI));
              mat.color.setHex(CONFETTI_COLORS[i % CONFETTI_COLORS.length]);
              mat.opacity = 0.92 * Math.sin(u * Math.PI);
              outMat.opacity = 0.82 * Math.sin(u * Math.PI);
            }
          }
        }
      } else {
        // In-place joyful close-up reaction steps: shieldBlock / gainItem / restSet / bonusRoll
        const accent =
          activeStep.kind === 'shieldBlock'
            ? SHIELD_RING_COLOR
            : activeStep.kind === 'gainItem'
              ? ITEM_RING_COLOR
              : activeStep.kind === 'restSet'
                ? REST_RING_COLOR
                : BONUS_RING_COLOR;
        const slot = this.pawnSlots[activeStep.seat];

        if (slot && slot.visible) {
          const px = slot.restX;
          const py = slot.restY;
          const pz = slot.restZ;
          const pedTop = PEDESTAL_TOP_Y * slot.pedestalScale;

          this.requestFocusCamera(
            px,
            py + 0.85,
            pz,
            5.05,
            25.5,
            activeStep.kind === 'restSet' ? 0.06 : 0.17,
            anim.speedMultiplier,
          );

          if (inCue) {
            this.poseCueAnticipation(
              slot,
              cueProgress,
              tSec,
              activeStep.kind === 'restSet' ? 'cozy' : 'cheer',
            );
            this.setLiveCalloutForSeat(activeStep.origStepIndex, slot, calloutEnv, accent);
          } else {
            if (!activeStep.started) {
              activeStep.started = true;
              this.fireReactionStepStart(activeStep, now);
            }

            slot.root.visible = true;
            this.setActiveRingVisible(slot, false);
            slot.root.position.set(px, py, pz);
            slot.pedestalGroup.position.y = 0;
            slot.pedestalGroup.scale.setScalar(slot.pedestalScale);

            if (slot.rigged) {
              slot.rigged.group.scale.setScalar(slot.figureScale);
              slot.rigged.pose(tSec, 0, 0);
            }

            if (activeStep.kind === 'shieldBlock') {
              const hop = 4 * u * (1 - u) * 0.34;
              slot.figureHolder.position.set(0, pedTop + hop, 0);
              slot.figureHolder.rotation.set(0, 0, 0);
              slot.shieldGroup.visible = true;
              const pulse = 1 + 0.36 * Math.sin(u * Math.PI);
              this.syncShieldToFigure(slot, slot.pedestalScale, pulse);
              slot.shieldGroup.rotation.y += 0.28;

              const w = Math.sin(u * Math.PI);
              this.shieldDomeGroup.visible = true;
              this.shieldDomeGroup.position.set(px, py + pedTop + hop + 0.16, pz);
              this.shieldDomeGroup.rotation.y = u * TAU * 1.4;
              this.shieldDomeGroup.scale.setScalar(0.95 + 0.32 * w);
              this.shieldDomeMat.opacity = 0.38 * w;
              this.shieldDomeRimMat.opacity = 0.96 * w;

              this.parasolGroup.visible = true;
              this.parasolGroup.position.set(px + 0.10, py + pedTop + 1.18 + hop, pz);
              this.parasolGroup.rotation.set(0.06, u * TAU, -0.12);
              this.parasolGroup.scale.setScalar(w);
            } else if (activeStep.kind === 'gainItem') {
              const hop = u > 0.42 ? 4 * ((u - 0.42) / 0.58) * (1 - (u - 0.42) / 0.58) * 0.64 : 0;
              slot.figureHolder.position.set(0, pedTop + hop, 0);
              slot.figureHolder.rotation.set(0, 0, 0);
              this.syncShieldToFigure(slot, slot.pedestalScale);
              if (slot.rigged && u > 0.38) {
                const w = Math.sin(((u - 0.38) / 0.62) * Math.PI);
                slot.rigged.bones.left.rotation.x -= 2.35 * w;
                slot.rigged.bones.right.rotation.x -= 2.35 * w;
              }

              this.gachaGroup.visible = true;
              if (u < 0.40) {
                const drop = u / 0.40;
                const bounce = drop < 0.72 ? (1 - (drop / 0.72) ** 2) * 1.15 : 4 * ((drop - 0.72) / 0.28) * (1 - (drop - 0.72) / 0.28) * 0.14;
                this.gachaGroup.position.set(px, py + pedTop + 1.48 + bounce, pz);
                this.gachaGroup.rotation.y = drop * Math.PI * 1.5;
                this.gachaTop.position.set(0, 0, 0);
                this.gachaTop.rotation.set(0, 0, 0);
                this.gachaBottom.position.set(0, 0, 0);
                this.gachaBottom.rotation.set(0, 0, 0);
                this.gachaCore.visible = false;
                this.gachaGroup.scale.setScalar(1.0);
              } else {
                if (!activeStep.popBurstFired) {
                  activeStep.popBurstFired = true;
                  this.spawnConfettiBurst(px, py + pedTop + 1.48, pz, now, anim.speedMultiplier);
                }
                const pop = (u - 0.40) / 0.60;
                const easePop = 1 - (1 - pop) * (1 - pop);
                const fade = pop > 0.75 ? 1 - (pop - 0.75) / 0.25 : 1;
                this.gachaGroup.position.set(px, py + pedTop + 1.48, pz);
                this.gachaGroup.rotation.y = Math.PI * 1.5 + pop * 1.2;
                this.gachaTop.position.set(-easePop * 0.42, easePop * 0.36, 0);
                this.gachaTop.rotation.set(0, 0, easePop * 0.95);
                this.gachaBottom.position.set(easePop * 0.42, -easePop * 0.14, 0);
                this.gachaBottom.rotation.set(0, 0, -easePop * 0.85);
                this.gachaCore.visible = true;
                this.gachaCore.scale.setScalar((0.65 + 0.95 * Math.sin(pop * Math.PI)) * fade);
                this.gachaCore.rotation.set(pop * 6, pop * 8, 0);
                this.gachaGroup.scale.setScalar(fade);
              }
            } else if (activeStep.kind === 'restSet') {
              const sway = Math.sin(u * Math.PI * 3) * 0.13;
              slot.figureHolder.position.set(0, pedTop, 0);
              slot.figureHolder.rotation.set(0, 0, sway);
              this.syncShieldToFigure(slot, slot.pedestalScale);
              if (slot.rigged) {
                const droop = Math.sin(u * Math.PI);
                slot.rigged.bones.head.rotation.x += 0.34 * droop;
                slot.rigged.bones.body.rotation.x += 0.12 * droop;
              }
              // Drive brick-style voxel 'ZZZ' directly above dozing character (seamlessly continues into idle skipTurns!)
              this.updateRestSleepZ(
                slot,
                (now - this.idlePausedTotalMs) * 0.001,
                this.graphics.mahjongPulseFps > 0,
                slot.figureScale,
              );
            } else if (activeStep.kind === 'bonusRoll') {
              const hop = 4 * u * (1 - u) * 0.78;
              slot.figureHolder.position.set(0, pedTop + hop, 0);
              slot.figureHolder.rotation.set(0, u * TAU, 0);
              this.syncShieldToFigure(slot, slot.pedestalScale);
              if (slot.rigged) {
                const w = Math.sin(u * Math.PI);
                slot.rigged.bones.left.rotation.x -= 2.38 * w;
                slot.rigged.bones.left.rotation.z -= 0.3 * w;
                slot.rigged.bones.right.rotation.x -= 2.38 * w;
                slot.rigged.bones.right.rotation.z += 0.3 * w;
              }

              const w = Math.sin(u * Math.PI);
              this.crownGroup.visible = true;
              this.crownGroup.position.set(px, py + pedTop + hop + 1.38 + 0.18 * w, pz);
              this.crownGroup.rotation.y = -u * TAU * 1.5;
              this.crownGroup.scale.setScalar(0.75 + 0.45 * w);
            }

            this.setLiveCalloutForSeat(activeStep.origStepIndex, slot, calloutEnv, accent);
          }
        }
      }
    }

    if (!showTrail) {
      this.hideTrailOrbs();
    }
  }

  private fireReactionStepStart(
    st: Extract<CompiledStep, { kind: 'shieldBlock' | 'gainItem' | 'restSet' | 'bonusRoll' }>,
    now: number,
  ): void {
    const pos = this.tileWorldCenter(this.displayTiles[st.seat] ?? 0);
    if (st.kind === 'shieldBlock') {
      this.stepAnim.onStepSfx?.('sugorokuShield');
      this.spawnEffectRing(pos.x, pos.y, pos.z, SHIELD_RING_COLOR, now, 500, 0.55, 1.55);
      this.spawnConfettiBurst(pos.x, pos.y + 0.75, pos.z, now, this.stepAnim.speedMultiplier);
    } else if (st.kind === 'gainItem') {
      this.stepAnim.onStepSfx?.('sugorokuItem');
      this.spawnEffectRing(pos.x, pos.y, pos.z, ITEM_RING_COLOR, now, 500, 0.55, 1.35);
    } else if (st.kind === 'restSet') {
      this.stepAnim.onStepSfx?.('sugorokuRest');
      this.spawnEffectRing(pos.x, pos.y, pos.z, REST_RING_COLOR, now, 500, 0.52, 1.15);
    } else if (st.kind === 'bonusRoll') {
      this.stepAnim.onStepSfx?.('sugorokuEvent');
      this.spawnEffectRing(pos.x, pos.y, pos.z, BONUS_RING_COLOR, now, 520, 0.58, 1.48);
      this.spawnConfettiBurst(pos.x, pos.y + 1.05, pos.z, now, this.stepAnim.speedMultiplier);
    }
  }

  private applyOpeningFrame(elapsed: number, now: number): void {
    const anim = this.openingAnim;
    let visIndex = 0;

    for (let i = 0; i < this.pawnSlots.length; i++) {
      const slot = this.pawnSlots[i];
      if (!slot.visible) continue;
      this.setActiveRingVisible(slot, false);

      const startMs = visIndex * anim.pawnIntervalMs;
      visIndex += 1;

      if (elapsed < startMs) {
        slot.root.visible = false;
        continue;
      }

      const t = clamp((elapsed - startMs) / anim.pawnDropMs, 0, 1);
      let yOff = 0;
      if (t < 0.74) {
        const u = t / 0.74;
        yOff = 2.1 * (1 - (1 - Math.pow(1 - u, 2.3)));
      } else if (t < 1) {
        const u = (t - 0.74) / 0.26;
        yOff = 4 * u * (1 - u) * 0.22;
      }

      const scaleIn = 0.72 + 0.28 * clamp(t / 0.2, 0, 1);
      slot.root.visible = true;
      slot.root.position.set(slot.restX, slot.restY, slot.restZ);
      slot.pedestalGroup.position.y = yOff;
      slot.pedestalGroup.scale.setScalar(slot.pedestalScale * scaleIn);
      slot.figureHolder.position.set(0, PEDESTAL_TOP_Y * slot.pedestalScale * scaleIn + yOff, 0);
      slot.figureHolder.rotation.set(0, slot.restYaw, 0);
      this.syncShieldToFigure(slot, slot.pedestalScale * scaleIn);
      slot.shadow.scale.setScalar(clamp(slot.pedestalScale * (1 - yOff * 0.28), 0.32, 1.0));
      if (slot.rigged) {
        slot.rigged.group.scale.setScalar(slot.figureScale * scaleIn);
        slot.rigged.pose(elapsed * 0.001, 0, 0);
      }
    }

    // Drop dice neatly into the front tray
    if (this.diceAnim.active) return;
    this.setTrayHaloVisible(false);

    if (elapsed < anim.diceDelayMs) {
      for (const unit of this.diceUnits) {
        unit.group.visible = false;
        unit.shadow.visible = false;
      }
      return;
    }

    const dt = clamp((elapsed - anim.diceDelayMs) / anim.diceDropMs, 0, 1);
    let lift = 0;
    if (dt < 0.66) {
      const u = dt / 0.66;
      lift = 2.2 * (1 - u * u);
    } else if (dt < 1) {
      const u = (dt - 0.66) / 0.34;
      lift = 4 * u * (1 - u) * 0.38;
    }

    for (let i = 0; i < this.visibleDiceCount; i++) {
      const unit = this.diceUnits[i];
      unit.restX = this.visibleDiceCount === 1 ? 0 : i === 0 ? -DUAL_DIE_OFFSET_X : DUAL_DIE_OFFSET_X;
      const settleYaw = unit.restYaw + Math.pow(1 - dt, 2.2) * 1.1;
      setFaceUpQuaternion(unit.face, settleYaw, this.tmpQuatA, this.tmpQuatB);
      unit.body.quaternion.copy(this.tmpQuatA);
      unit.group.visible = true;
      unit.group.position.set(unit.restX, DIE_REST_Y + lift, TRAY_CENTER_Z);
      unit.shadow.visible = true;
      unit.shadow.position.set(unit.restX, TRAY_FELT_Y + 0.008, TRAY_CENTER_Z);
      unit.shadow.scale.setScalar(clamp(1 - lift * 0.25, 0.38, 1.0));
    }

    if (!anim.dicePulseFired && dt >= 0.66 && now >= 0) {
      anim.dicePulseFired = true;
      this.triggerTrayPulse(now);
    }
  }

  private stepOpeningAnim(now: number): void {
    const anim = this.openingAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);

    if (elapsed >= anim.totalMs) {
      if (!anim.dicePulseFired && !this.diceAnim.active) {
        anim.dicePulseFired = true;
        this.triggerTrayPulse(now);
      }
      this.stopOpeningAnimation();
      return;
    }

    this.applyOpeningFrame(elapsed, now);
  }

  private applyVictoryFrame(elapsed: number, animated: boolean): void {
    const anim = this.victoryAnim;
    const winnerSlot = this.pawnSlots[anim.winnerSeat];
    if (!winnerSlot || !winnerSlot.visible) return;

    const goalPos = this.tileWorldCenter(this.displayTiles[anim.winnerSeat] ?? this.tiles.length - 1);
    const cycle = anim.cycleMs;
    const phase = animated ? (elapsed % cycle) / cycle : 0.35;

    // Dual expanding victory rings centered on champion's Goal podium
    for (let i = 0; i < 2; i++) {
      const ring = this.victoryRings[i];
      if (!ring) continue;
      const p = (phase + i * 0.5) % 1;
      const eased = 1 - (1 - p) * (1 - p);
      const fade = Math.pow(1 - p, 1.15);
      ring.mesh.visible = true;
      ring.mesh.position.set(goalPos.x, goalPos.y + 0.028 + i * 0.005, goalPos.z);
      ring.mesh.scale.setScalar(0.65 + eased * 1.9);
      ring.mat.opacity = 0.94 * fade;
      ring.outlineMat.opacity = 0.86 * fade;
    }

    // Champion continuous jubilant jumping + right-arm greeting wave celebration!
    const jumpPhase = (phase * 2) % 1;
    const hop = animated ? 4 * jumpPhase * (1 - jumpPhase) * 0.48 : 0.22;

    winnerSlot.root.visible = true;
    winnerSlot.root.position.set(goalPos.x, goalPos.y, goalPos.z);
    winnerSlot.pedestalGroup.scale.setScalar(1.06);
    winnerSlot.figureHolder.position.set(0, PEDESTAL_TOP_Y * 1.06 + hop, 0);
    winnerSlot.figureHolder.rotation.set(0, 0, 0); // Face camera proudly!
    this.syncShieldToFigure(winnerSlot, 1.06);
    winnerSlot.shadow.scale.setScalar(clamp(1.06 * (1 - hop * 0.36), 0.48, 1.06));
    this.setActiveRingVisible(winnerSlot, true);
    winnerSlot.activeRingMat.color.setHex(VICTORY_GOLD_COLOR);
    winnerSlot.activeRing.scale.setScalar(1.10);
    winnerSlot.activeOutlineRing.scale.setScalar(1.10);

    if (winnerSlot.rigged) {
      winnerSlot.rigged.group.scale.setScalar(baseFigureScaleFor(this.courseLength) * 1.08);
      winnerSlot.rigged.pose(animated ? elapsed * 0.001 : 0, 0, 0);

      // Right-arm wave choreography inspired by citizens.ts wave(p) + joyful left-arm cheer
      const waveWeight = T.MathUtils.smoothstep(phase, 0, 0.14) * (1 - T.MathUtils.smoothstep(phase, 0.86, 1));
      const sway = Math.sin(clamp((phase - 0.12) / 0.76, 0, 1) * 2 * TAU);
      const { body, head, left, right } = winnerSlot.rigged.bones;
      body.rotation.z += 0.055 * waveWeight;
      head.rotation.x -= 0.08 * waveWeight;
      head.rotation.y *= 1 - 0.7 * waveWeight;
      right.rotation.x -= 2.48 * waveWeight;
      right.rotation.z += (0.34 + 0.30 * sway - right.rotation.z) * waveWeight;
      left.rotation.x -= 0.75 * (0.5 + 0.5 * Math.sin(phase * TAU));
      left.rotation.z -= 0.22 * waveWeight;
    }
  }

  private stepVictoryAnim(now: number, animated: boolean): void {
    const anim = this.victoryAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);
    this.applyVictoryFrame(elapsed, animated);
    anim.settled = !animated;
  }

  private stepIdleVisuals(idleNow: number, realNow: number, animated: boolean): void {
    const tSec = idleNow * 0.001;
    const pulse = animated ? 0.5 + 0.5 * Math.sin(idleNow * 0.0052) : 0.8;

    // 1. Gently spin miniature manor windmill sails
    if (this.windmillBlades && animated) {
      this.windmillBlades.rotation.x = (idleNow * 0.00085) % TAU;
    }

    // 2. Front dice tray golden breathing halo strictly when human can roll
    const canGlowTray =
      this.diceIdleActive &&
      this.computeCanShowDiceIdleGlow() &&
      !this.diceAnim.active &&
      !this.stepAnim.active &&
      !this.showcaseAnim.active &&
      !this.openingAnim.active;
    if (canGlowTray) {
      const s = 0.985 + 0.03 * pulse;
      this.setTrayHaloVisible(true);
      this.trayHaloOutline.scale.set(s, 1, s);
      this.trayHaloOutlineMat.opacity = 0.78 + 0.16 * pulse;
      this.trayHalo.scale.set(s, 1, s);
      this.trayHaloMat.opacity = 0.82 + 0.16 * pulse;
    } else {
      this.setTrayHaloVisible(false);
    }

    // 3. Idle breathing, active-turn golden pedestal aura, shield orbit & tea-break nodding
    for (let i = 0; i < this.pawnSlots.length; i++) {
      const slot = this.pawnSlots[i];
      if (!slot.visible) continue;
      if (this.openingAnim.active) continue;
      if (this.victoryAnim.active && slot.seatIndex === this.victoryAnim.winnerSeat) continue;

      // Check if currently controlled by showcaseAnim or stepAnim using realNow (never popup-frozen idleNow!)
      let controlledByStep = this.showcaseAnim.active && this.showcaseAnim.seat === slot.seatIndex;
      if (!controlledByStep && this.stepAnim.active && this.stepAnim.steps.length > 0) {
        const elapsed = this.stepAnim.startTime >= 0 ? Math.max(0, realNow - this.stepAnim.startTime) : 0;
        for (let k = 0; k < this.stepAnim.steps.length; k++) {
          const st = this.stepAnim.steps[k];
          if (elapsed < st.endMs) {
            if (st.kind === 'swap' || st.kind === 'balloonGroup') {
              controlledByStep = st.moves.some((m) => m.seat === slot.seatIndex);
            } else {
              controlledByStep = st.seat === slot.seatIndex;
            }
            break;
          }
        }
      }

      // Shield aura slow luminous orbit (only write Y/scale when not driven by active animation!)
      if (this.showsShield(slot)) {
        slot.shieldGroup.visible = true;
        if (!controlledByStep) {
          this.syncShieldToFigure(slot, slot.pedestalScale);
        }
        if (animated) {
          slot.shieldRingA.rotation.z = (idleNow * 0.0018 + i) % TAU;
          slot.shieldRingB.rotation.z = (-idleNow * 0.0014 + i * 0.7) % TAU;
          slot.shieldMatA.opacity = 0.56 + 0.18 * pulse;
          slot.shieldMatB.opacity = 0.50 + 0.18 * (1 - pulse);
        }
      } else if (!controlledByStep) {
        slot.shieldGroup.visible = false;
      }

      // Staggered brick-style voxel 'ZZZ' sleep effect (unified across resting idle, airborne resting pawns, and restSet Beat 3!)
      const resting = this.showsRest(slot);
      if (resting) {
        const curFigScale = slot.rigged ? slot.rigged.group.scale.x : slot.figureScale;
        this.updateRestSleepZ(slot, tSec, animated, curFigScale);
      } else {
        slot.restGroup.visible = false;
      }

      if (controlledByStep) continue;

      // Breathing pedestal halo: golden for the active turn, item-colored for a tappable target
      const ringColor = this.idleRingColorFor(slot);
      this.setActiveRingVisible(slot, ringColor !== null);
      if (ringColor !== null) {
        const rs = slot.pedestalScale * (0.96 + 0.10 * pulse);
        slot.activeOutlineRing.scale.setScalar(rs);
        slot.activeOutlineMat.opacity = 0.76 + 0.18 * pulse;
        slot.activeRing.scale.setScalar(rs);
        slot.activeRingMat.color.setHex(ringColor);
        slot.activeRingMat.opacity = 0.84 + 0.14 * pulse;
      }

      // Idle minifigure breathing or sleepy dozing head-nod
      if (slot.rigged) {
        slot.rigged.pose(animated ? tSec : 0, 0, 0);
        if (resting) {
          const nod = animated ? Math.sin(tSec * 1.9 + i * 1.3) : 0.4;
          slot.rigged.bones.head.rotation.x += 0.24 + 0.10 * nod;
          slot.rigged.bones.head.rotation.z += 0.12 * nod;
          slot.rigged.bones.body.rotation.z += 0.06 * nod;
        }
      }
    }
  }

  // ── Raycasting & Responsive Camera Solver ──────────────────────────────────

  private setRayFromCssPixel(clientX: number, clientY: number): void {
    this.tmpNdc.set(
      (clientX / this.viewport.width) * 2 - 1,
      1 - (clientY / this.viewport.height) * 2,
    );
    // Strictly raycast against baseline overview camera so picking stays rock-solid during close-ups
    this.baseCamera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.tmpNdc, this.baseCamera);
  }

  private updateCamera(): void {
    const { width, height, topReserved, bottomReserved, leftInset, rightInset } = this.viewport;
    if (width <= 0 || height <= 0) return;

    const aspect = width / height;
    const isPortrait = this.isPortraitViewport();
    const effAvailW = Math.max(1, width - leftInset - rightInset);

    let pitchDeg: number;
    let fovDeg: number;
    let safeLeft: number;
    let safeRight: number;
    let safeTop: number;
    let safeBottom: number;
    let fitPoints: readonly T.Vector3[];

    if (isPortrait) {
      pitchDeg = 56.0;
      fovDeg = 35.0;
      const effAvailH = Math.max(1, height - topReserved - bottomReserved);
      const marginX = 4;
      const marginY = 6;
      safeLeft = leftInset + marginX;
      safeRight = leftInset + effAvailW - marginX;
      safeTop = topReserved + marginY;
      safeBottom = topReserved + effAvailH - marginY;
      fitPoints = PORTRAIT_FIT_POINTS;
    } else {
      pitchDeg = 50.0;
      fovDeg = 35.0;
      const effAvailH = Math.max(1, height - topReserved - bottomReserved);
      const marginX = Math.max(10, effAvailW * 0.03);
      const marginY = Math.max(6, effAvailH * 0.02);
      safeLeft = leftInset + marginX;
      safeRight = leftInset + effAvailW - marginX;
      safeTop = topReserved + marginY;
      safeBottom = topReserved + effAvailH - marginY;
      fitPoints = LANDSCAPE_FIT_POINTS;
    }

    if (safeRight <= safeLeft) {
      safeLeft = leftInset;
      safeRight = leftInset + effAvailW;
    }
    if (safeBottom <= safeTop) {
      safeTop = 0;
      safeBottom = height;
    }

    const pitchRad = T.MathUtils.degToRad(pitchDeg);
    const targetX = (safeLeft + safeRight) * 0.5;
    const targetY = (safeTop + safeBottom) * 0.5;
    const viewOffsetX = width * 0.5 - targetX;
    const viewOffsetY = height * 0.5 - targetY;

    this.baseFov = fovDeg;
    this.baseViewOffsetX = viewOffsetX;
    this.baseViewOffsetY = viewOffsetY;
    this.baseCamera.fov = fovDeg;
    this.baseCamera.aspect = aspect;
    this.baseCamera.setViewOffset(width, height, viewOffsetX, viewOffsetY, width, height);

    const ndcMinX = (safeLeft / width) * 2 - 1;
    const ndcMaxX = (safeRight / width) * 2 - 1;
    const ndcMaxY = 1 - (safeTop / height) * 2;
    const ndcMinY = 1 - (safeBottom / height) * 2;

    const ndcCenterX = (ndcMinX + ndcMaxX) * 0.5;
    const ndcCenterY = (ndcMinY + ndcMaxY) * 0.5;
    const ndcHalfW = Math.max(0.15, (ndcMaxX - ndcMinX) * 0.5);
    const ndcHalfH = Math.max(0.15, (ndcMaxY - ndcMinY) * 0.5);

    const sinP = Math.sin(pitchRad);
    const cosP = Math.cos(pitchRad);

    let dist = 26;
    for (let iter = 0; iter < 4; iter++) {
      this.baseCamera.position.set(0, dist * sinP, CAMERA_LOOK_Z + dist * cosP);
      this.baseCamera.lookAt(0, 0, CAMERA_LOOK_Z);
      this.baseCamera.updateMatrixWorld();

      let maxRatio = 0;
      for (let i = 0; i < fitPoints.length; i++) {
        this.tmpProj.copy(fitPoints[i]).project(this.baseCamera);
        const rx = Math.abs(this.tmpProj.x - ndcCenterX) / ndcHalfW;
        const ry = Math.abs(this.tmpProj.y - ndcCenterY) / ndcHalfH;
        if (rx > maxRatio) maxRatio = rx;
        if (ry > maxRatio) maxRatio = ry;
      }

      if (maxRatio > 0.01) {
        dist = clamp(dist * maxRatio, 14, 90);
      }
    }

    this.baseCamPos.set(0, dist * sinP, CAMERA_LOOK_Z + dist * cosP);
    this.baseLookAt.set(0, 0, CAMERA_LOOK_Z);
    this.baseCamera.position.copy(this.baseCamPos);
    this.baseCamera.lookAt(this.baseLookAt);
    this.baseCamera.updateMatrixWorld();

    if (!this.focusCam.active && this.focusCam.rawBlend <= 0.0001) {
      this.applyOverviewToRenderCamera();
    }
  }

  private projectWorldPoint(point: T.Vector3): LudoBoard3DAnchor {
    // Strictly project against baseline overview camera so corner HUD avatars never jitter!
    this.tmpProj.copy(point).project(this.baseCamera);
    const x = (this.tmpProj.x * 0.5 + 0.5) * this.viewport.width;
    const y = (-this.tmpProj.y * 0.5 + 0.5) * this.viewport.height;
    const visible =
      Number.isFinite(x) &&
      Number.isFinite(y) &&
      this.tmpProj.z >= -1 &&
      this.tmpProj.z <= 1;
    return { x, y, visible };
  }
}

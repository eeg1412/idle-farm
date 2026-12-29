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
import {
  LUDO_BOARD_SPAN,
  LUDO_FINISH_STEP,
  LUDO_HANGAR_WORLD,
  LUDO_HOME_ENTRANCE_STEP,
  LUDO_HOME_WORLD,
  LUDO_LAUNCH_WORLD,
  LUDO_OUTER_TILES,
  LUDO_SHORTCUT_CROSS_STEP,
  LUDO_SHORTCUT_END_STEP,
  LUDO_SHORTCUT_LINES,
  LUDO_SHORTCUT_START_STEP,
  LUDO_STEP_HANGAR,
  LUDO_STEP_HOME_START,
  LUDO_STEP_LAUNCH,
  LUDO_STEP_OUTER_MIN,
  oppositeColorIndex,
  outerTileIndex,
  pieceBoardWorldXZ,
  type LudoPoint2D,
} from '../game/boardgame/ludo-board.ts';
import type {
  LudoColorIndex,
  LudoMatchSnapshot,
  LudoMovePreview,
  LudoPlayerCount,
} from '../game/boardgame/types.ts';

export type LudoBoard3DViewport = {
  readonly width: number;
  readonly height: number;
  readonly topReserved: number;
  readonly bottomReserved: number;
  readonly leftInset: number;
  readonly rightInset: number;
};

export type LudoBoard3DAnchor = {
  readonly x: number;
  readonly y: number;
  readonly visible: boolean;
};

export type LudoBoard3DAnchors = {
  readonly seat0: LudoBoard3DAnchor; // bottom-left (red / human)
  readonly seat1: LudoBoard3DAnchor; // top-left (yellow, or top-right blue in 2P)
  readonly seat2: LudoBoard3DAnchor | null; // top-right (blue, 4P only)
  readonly seat3: LudoBoard3DAnchor | null; // bottom-right (green, 4P only)
  readonly center: LudoBoard3DAnchor;
};

/** Fired once at the true start of each action, on impact for `bump`, on touchdown for `arrive`. */
export type LudoBoard3DSfxCallback = (
  kind: 'takeoff' | 'step' | 'jump' | 'shortcut' | 'bump' | 'arrive',
) => void;

// ── Board architectural constants (world units, ivory board deck at y = 0) ───

const BOARD_SCALE = 0.92;
const BOARD_ACTIVE_SIZE = LUDO_BOARD_SPAN * BOARD_SCALE; // 15.0 * 0.92 = 13.80
const DECK_SIZE = BOARD_ACTIVE_SIZE + 0.56; // 14.36
const DECK_HALF = DECK_SIZE * 0.5; // 7.18
const FRAME_WIDTH = 0.88;
const FRAME_OUTER_HALF = DECK_HALF + FRAME_WIDTH; // 8.06
const FRAME_TOP_Y = 0.24;
const TABLE_Y = -0.34;
const SURROUND_SIZE = 96.0;

// 3D relief heights (strict >= 0.02 separation between layered surfaces, zero Z-fighting)
const BOARD_TEX_SIZE = 2048;
const TILE_H = 0.085;
const LAUNCH_H = 0.090;
const HANGAR_H = 0.095;
const HOME_H = 0.095;
const PAD_H = 0.022;
const SHORTCUT_BAR_H = 0.032;
const SHORTCUT_HEAD_H = 0.036;

const TILE_TOP_Y = TILE_H + PAD_H; // 0.107
const LAUNCH_TOP_Y = LAUNCH_H; // 0.090
const HANGAR_TOP_Y = HANGAR_H + PAD_H; // 0.117
const HOME_TOP_Y = HOME_H + PAD_H; // 0.117

// Slim translucent / brushed-brass central dice resting ring (keeps 4-color arrowheads fully visible)
const CENTER_RING_H = 0.024;
const CENTER_RING_TOP_Y = HOME_H + CENTER_RING_H; // 0.119
const DIE_SIZE = 0.88;
const DIE_HALF = DIE_SIZE * 0.5; // 0.44
const DIE_REST_Y = CENTER_RING_TOP_Y + DIE_HALF + 0.008; // 0.567

// Standard board feature dimensions in canonical 15.0 × 15.0 board units
const OUTER_RECT_PAD_R = 0.335;
const OUTER_TRI_PAD_R = 0.295;
const HANGAR_SLOT_PAD_R = 0.62;
const HOME_STATION_PAD_R = 0.33;
const HOME_FINISH_PAD_R = 0.265;
const HOME_SHAFT_HALF_W = 0.54;
const HOME_ARROW_BASE_Z = 0.98;

// Exact dash intervals (in canonical board units along each 5.0-unit shortcut line)
// shared by both the 2048×2048 board texture halo and the 3D raised shortcut blocks.
// Intervals strictly clear the central home runway shaft [1.96, 3.04] (zero Z-fighting).
const SHORTCUT_DASH_SPANS: readonly (readonly [number, number])[] = [
  [0.16, 0.60],
  [0.80, 1.24],
  [1.44, 1.84],
  [3.16, 3.58],
  [3.78, 4.20],
];
const SHORTCUT_DASH_HALF_W = 0.11;
const SHORTCUT_HEAD_TIP_INSET = 0.04;
const SHORTCUT_HEAD_LEN = 0.58;
const SHORTCUT_HEAD_NOTCH = 0.45;
const SHORTCUT_HEAD_HALF_W = 0.34;

const PIECES_PER_COLOR = 4;
const TRAIL_ORB_COUNT = 10;
const PREVIEW_ARC_ORB_COUNT = 12;
const BUMP_RING_POOL_SIZE = 4;

// Move timeline (ms at 1x speed)
const WALK_HOP_MS = 175;
const TAKEOFF_MS = 460;
const JUMP_MS = 460;
const SHORTCUT_MS = 820;
const ARRIVAL_MS = 560;
const BUMP_FLIGHT_MS = 520;
const BUMP_FLIGHT_ARC = 2.65;
const CUE_MS = 260;
const CUE_CHAINED_MS = 120; // Lock-on when the previous action was already a close-up
const NO_TRIGGER_STEP = -99; // Pauses never match a bump step
const MOVE_START_TOLERANCE = 0.6; // Max distance from the tile center still counted as parked on it

// Close-up camera rig
const FOCUS_FOV_DEG = 38;
const FOCUS_TRACK_RATE = 11; // Exponential tracking rate per second at 1x speed
const FOCUS_TRACK_LAG_MS = 1000 / FOCUS_TRACK_RATE;
const FOCUS_PORTRAIT_MUL = 1.14;
const FOCUS_PITCH_DEG = 32;
const FOCUS_ORBIT_RAD = 0.12;
// Blue parks right behind the center die: steeper, and swung to the side it parks on
const BLUE_ARRIVAL_PITCH_DEG = 50;
const BLUE_ARRIVAL_AZIMUTH_RAD = Math.PI / 3;

// High-contrast indicator palette (normal blending + crisp black outline backing)
const INDICATOR_OUTLINE_COLOR = 0x111111;
const SELECT_RING_NORMAL_COLOR = 0xffd54a;
const SELECT_RING_HOVER_COLOR = 0xffe875;
// Selectable plane ring synchronous breathing cycle (ms)
const SELECT_RING_BREATH_PERIOD_MS = 1200;
const PREVIEW_MAIN_RING_COLOR = 0xffd038;
const PREVIEW_PILLAR_COLOR = 0xf59e0b;
const PREVIEW_BEACON_COLOR = 0xffc820;
const PREVIEW_STEP_RING_COLOR = 0x29b6f6;
const PREVIEW_BUMP_RING_COLOR = 0xef233c;
const PREVIEW_ARC_ORB_COLOR = 0xffcc22;
const DICE_PULSE_RING_COLOR = 0xf59e0b;
const TRAIL_ORB_COLOR = 0xffc820;
const IMPACT_FLASH_COLOR = 0xe11d48;
const VICTORY_GOLD_RING_COLOR = 0xffd54a;
const OPENING_WAVE_COLORS_4P: readonly LudoColorIndex[] = [0, 1, 2, 3];
const OPENING_WAVE_COLORS_2P: readonly LudoColorIndex[] = [0, 2];

type TeamPalette = {
  readonly primary: number;
  readonly light: number;
  readonly dark: number;
  readonly pastel: number;
  readonly glow: number;
  readonly fillHex: string;
  readonly lightHex: string;
  readonly darkHex: string;
  readonly pastelHex: string;
};

const TEAM_PALETTES: readonly TeamPalette[] = [
  // 0: Red (bottom-left)
  {
    primary: 0xe23d35,
    light: 0xf6726a,
    dark: 0xa22019,
    pastel: 0xfde5e3,
    glow: 0xff6258,
    fillHex: '#e23d35',
    lightHex: '#f6726a',
    darkHex: '#a22019',
    pastelHex: '#fde5e3',
  },
  // 1: Yellow (top-left)
  {
    primary: 0xf4bc1e,
    light: 0xffdc64,
    dark: 0xb68008,
    pastel: 0xfef4d2,
    glow: 0xffc820,
    fillHex: '#f4bc1e',
    lightHex: '#ffdc64',
    darkHex: '#b68008',
    pastelHex: '#fef4d2',
  },
  // 2: Blue (top-right)
  {
    primary: 0x2b82de,
    light: 0x66b2ff,
    dark: 0x19539a,
    pastel: 0xdeeeff,
    glow: 0x54a8ff,
    fillHex: '#2b82de',
    lightHex: '#66b2ff',
    darkHex: '#19539a',
    pastelHex: '#deeeff',
  },
  // 3: Green (bottom-right)
  {
    primary: 0x2aa855,
    light: 0x60dc88,
    dark: 0x197038,
    pastel: 0xdef6e6,
    glow: 0x4be07d,
    fillHex: '#2aa855',
    lightHex: '#60dc88',
    darkHex: '#197038',
    pastelHex: '#def6e6',
  },
];

// Stacking squadron local offsets (in world XZ) for 1..4 planes on the same tile
const STACK_OFFSETS: readonly (readonly (readonly [number, number])[])[] = [
  [[0, 0]],
  [[-0.19, -0.14], [0.19, 0.14]],
  [[0, -0.20], [-0.20, 0.15], [0.20, 0.15]],
  [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]],
];
const STACK_SCALES: readonly number[] = [1.0, 0.84, 0.77, 0.72];

// Arrived plane parking offsets (in world XZ, Red +Z base frame) around step 56 finish badge
// Keeps arrived planes cleanly inside each wide colored arrowhead and clear of the center dice
const FINISH_PARK_OFFSETS: readonly (readonly [number, number])[] = [
  [-0.22, 0.16],
  [0.22, 0.16],
  [-0.36, 0.30],
  [0.36, 0.30],
];

// Unified Red-base home runway + arrowhead polygons (canonical board units)
const BASE_RED_HOME_ARROW_2D: readonly LudoPoint2D[] = [
  { x: -HOME_SHAFT_HALF_W, z: 6.0 },
  { x: HOME_SHAFT_HALF_W, z: 6.0 },
  { x: HOME_SHAFT_HALF_W, z: HOME_ARROW_BASE_Z },
  { x: HOME_ARROW_BASE_Z, z: HOME_ARROW_BASE_Z },
  { x: 0.0, z: 0.0 },
  { x: -HOME_ARROW_BASE_Z, z: HOME_ARROW_BASE_Z },
  { x: -HOME_SHAFT_HALF_W, z: HOME_ARROW_BASE_Z },
];

// Slightly inset 3D extrusion footprint so adjacent 4-color arrowheads keep crisp white diagonal seams
const BASE_RED_HOME_ARROW_3D: readonly LudoPoint2D[] = [
  { x: -0.52, z: 5.96 },
  { x: 0.52, z: 5.96 },
  { x: 0.52, z: 0.99 },
  { x: 0.955, z: 0.99 },
  { x: 0.0, z: 0.035 },
  { x: -0.955, z: 0.99 },
  { x: -0.52, z: 0.99 },
];

// World-space character plate anchors (by colorIndex 0..3)
const LANDSCAPE_COLOR_ANCHORS: readonly T.Vector3[] = [
  new T.Vector3(-8.65, 0.35, 5.45),  // 0: Red (BL)
  new T.Vector3(-8.65, 0.35, -5.45), // 1: Yellow (TL)
  new T.Vector3(8.65, 0.35, -5.45),  // 2: Blue (TR)
  new T.Vector3(8.65, 0.35, 5.45),   // 3: Green (BR)
];
const PORTRAIT_COLOR_ANCHORS: readonly T.Vector3[] = [
  new T.Vector3(-5.15, 0.35, 8.20),  // 0: Red (BL)
  new T.Vector3(-5.15, 0.35, -8.20), // 1: Yellow (TL)
  new T.Vector3(5.15, 0.35, -8.20),  // 2: Blue (TR)
  new T.Vector3(5.15, 0.35, 8.20),   // 3: Green (BR)
];
const ANCHOR_CENTER = new T.Vector3(0, CENTER_RING_TOP_Y, 0);

// Bounding points for responsive camera solver
const LANDSCAPE_FIT_POINTS: readonly T.Vector3[] = [
  new T.Vector3(-FRAME_OUTER_HALF, FRAME_TOP_Y, -FRAME_OUTER_HALF),
  new T.Vector3(FRAME_OUTER_HALF, FRAME_TOP_Y, -FRAME_OUTER_HALF),
  new T.Vector3(-FRAME_OUTER_HALF, FRAME_TOP_Y, FRAME_OUTER_HALF),
  new T.Vector3(FRAME_OUTER_HALF, FRAME_TOP_Y, FRAME_OUTER_HALF),
  new T.Vector3(-7.0, 1.05, -7.0),
  new T.Vector3(7.0, 1.05, -7.0),
  new T.Vector3(-7.0, 1.05, 7.0),
  new T.Vector3(7.0, 1.05, 7.0),
  new T.Vector3(0, 2.2, 0),
];

const PORTRAIT_FIT_POINTS: readonly T.Vector3[] = [
  new T.Vector3(-FRAME_OUTER_HALF, FRAME_TOP_Y, -FRAME_OUTER_HALF),
  new T.Vector3(FRAME_OUTER_HALF, FRAME_TOP_Y, -FRAME_OUTER_HALF),
  new T.Vector3(-FRAME_OUTER_HALF, FRAME_TOP_Y, FRAME_OUTER_HALF),
  new T.Vector3(FRAME_OUTER_HALF, FRAME_TOP_Y, FRAME_OUTER_HALF),
  new T.Vector3(-6.9, 1.0, -6.9),
  new T.Vector3(6.9, 1.0, -6.9),
  new T.Vector3(-6.9, 1.0, 6.9),
  new T.Vector3(6.9, 1.0, 6.9),
  new T.Vector3(0, 2.0, 0),
];

// ── Internal types ───────────────────────────────────────────────────────────

type PlaneSlot = {
  readonly colorIndex: LudoColorIndex;
  readonly pieceId: number;
  readonly root: T.Group;
  readonly body: T.Group;
  readonly propeller: T.Group;
  readonly shadow: T.Mesh;
  readonly hitMesh: T.Mesh;
  readonly selectOutlineRing: T.Mesh;
  readonly selectOutlineMat: T.MeshBasicMaterial;
  readonly selectRing: T.Mesh;
  readonly selectRingMat: T.MeshBasicMaterial;
  restX: number;
  restY: number;
  restZ: number;
  restYaw: number;
  restScale: number;
  selectable: boolean;
  hovered: boolean;
  visible: boolean;
};

type DiceRollAnim = {
  active: boolean;
  startTime: number;
  durationMs: number;
  targetFace: number;
  colorIndex: LudoColorIndex;
  startX: number;
  startZ: number;
  startQuat: T.Quaternion;
  endQuat: T.Quaternion;
  spinAxis: T.Vector3;
  spinRadians: number;
  impactFired: boolean;
};

/** `cue` = camera lock-on before a close-up action, `hold` = wait for bumped planes to fly home. */
type MoveSegmentKind = 'cue' | 'hold' | 'walk' | 'takeoff' | 'jump' | 'shortcut' | 'arrival';

type MoveSegment = {
  readonly kind: MoveSegmentKind;
  readonly fromX: number;
  readonly fromY: number;
  readonly fromZ: number;
  readonly toX: number;
  readonly toY: number;
  readonly toZ: number;
  readonly arcHeight: number;
  readonly durationMs: number;
  readonly startMs: number;
  readonly endMs: number;
  readonly triggerStep: number;
  readonly triggerShortcutMid: boolean;
  readonly bumpsOnLanding: boolean;
  /** Travel heading; pauses keep the heading they start with. */
  readonly yaw: number;
};

type PendingBump = {
  readonly victimColorIndex: LudoColorIndex;
  readonly pieceId: number;
  readonly fromX: number;
  readonly fromY: number;
  readonly fromZ: number;
  readonly fromYaw: number;
  readonly fromScale: number;
  readonly hitX: number;
  readonly hitY: number;
  readonly hitZ: number;
  readonly toX: number;
  readonly toY: number;
  readonly toZ: number;
  readonly triggerAtMs: number;
  /** Flight segment that causes the impact. */
  readonly segIndex: number;
  readonly viaShortcut: boolean;
  triggered: boolean;
};

type ActiveBumpFlight = {
  readonly slotKey: number;
  readonly startMs: number;
  readonly durationMs: number;
  readonly fromX: number;
  readonly fromY: number;
  readonly fromZ: number;
  readonly fromYaw: number;
  readonly fromScale: number;
  readonly toX: number;
  readonly toY: number;
  readonly toZ: number;
  readonly spinDir: number;
};

type ImpactFlash = {
  readonly mesh: T.Mesh;
  readonly mat: T.MeshBasicMaterial;
  readonly outlineMat: T.MeshBasicMaterial;
  active: boolean;
  startMs: number;
  durationMs: number;
};

type VictoryRing = {
  readonly mesh: T.Mesh;
  readonly mat: T.MeshBasicMaterial;
  readonly outlineMat: T.MeshBasicMaterial;
};

type OpeningAnimState = {
  active: boolean;
  startTime: number;
  totalMs: number;
  speedMultiplier: number;
  waveColors: readonly LudoColorIndex[];
  waveIntervalMs: number;
  pieceIntervalMs: number;
  planeDropMs: number;
  diceDelayMs: number;
  diceDropMs: number;
  dicePulseFired: boolean;
};

type VictoryAnimState = {
  active: boolean;
  startTime: number;
  winnerColorIndex: LudoColorIndex;
  speedMultiplier: number;
  ring1StartMs: number;
  ring1EndMs: number;
  ring2StartMs: number;
  ring2EndMs: number;
  /** Pulse rate 0 only: the static final frame is applied, so nothing moves until a redraw is forced. */
  settled: boolean;
};

type MoveAnimState = {
  active: boolean;
  startTime: number;
  totalMs: number;
  speedMultiplier: number;
  seatIndex: number;
  colorIndex: LudoColorIndex;
  pieceId: number;
  slotKey: number;
  segments: MoveSegment[];
  pendingBumps: PendingBump[];
  activeBumps: ActiveBumpFlight[];
  finalStep: number;
  startScale: number;
  startLift: number;
  // Resting pose the last flight lands on
  endX: number;
  endZ: number;
  endYaw: number;
  endScale: number;
  onSfx: LudoBoard3DSfxCallback | null;
  sfxCursor: number;
  stepSfxFired: boolean;
  arriveSfxFired: boolean;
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
  smoothPitch: number;
  azimuthRad: number;
  smoothAzimuth: number;
  orbitAmpRad: number;
  smoothOrbitAmp: number;
  orbitPhase: number;
  shakeStartMs: number;
  shakeDurMs: number;
  lastNow: number;
  speedMultiplier: number;
};

// ── Math, coordinate & geometry helpers ──────────────────────────────────────

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smooth01(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/** Shortest signed turn from `from` to `to`. */
function angleDelta(from: number, to: number): number {
  const full = Math.PI * 2;
  let d = (to - from) % full;
  if (d > Math.PI) d -= full;
  else if (d < -Math.PI) d += full;
  return d;
}

/** Nose-up angle at the start of a flight, mirrored to nose-down at its end. */
function flightPitchAmp(kind: MoveSegmentKind): number {
  if (kind === 'jump') return 0.42;
  if (kind === 'shortcut') return 0.56;
  if (kind === 'arrival') return 0.28;
  return 0.24;
}

function flightProgress(kind: MoveSegmentKind, t: number): number {
  return kind === 'shortcut' || kind === 'jump' ? smooth01(t) : t;
}

/** Lift that keeps the tail above the board while the nose is pitched up. */
function tailClearance(pitch: number): number {
  return pitch < 0 ? Math.max(0, -0.34 * Math.sin(pitch) - 0.09 * Math.cos(pitch)) : 0;
}

/**
 * Unified canonical board-space ([-7.5, +7.5]) to Three.js world XZ mapping.
 */
function boardToWorldX(bx: number): number {
  return bx * BOARD_SCALE;
}

function boardToWorldZ(bz: number): number {
  return bz * BOARD_SCALE;
}

function boardToTexX(bx: number): number {
  return (0.5 + (bx * BOARD_SCALE) / DECK_SIZE) * BOARD_TEX_SIZE;
}

function boardToTexY(bz: number): number {
  return (0.5 + (bz * BOARD_SCALE) / DECK_SIZE) * BOARD_TEX_SIZE;
}

function boardLenToTex(len: number): number {
  return ((len * BOARD_SCALE) / DECK_SIZE) * BOARD_TEX_SIZE;
}

/**
 * Clockwise 90-degree rotation on the top-down XZ board plane (+X right, +Z down):
 * `(x, z) -> (-z, x)`.
 */
function rotateBoardCW90(p: LudoPoint2D, turns: number): LudoPoint2D {
  const k = ((turns % 4) + 4) % 4;
  if (k === 0) return { x: p.x, z: p.z };
  if (k === 1) return { x: -p.z, z: p.x };
  if (k === 2) return { x: -p.x, z: -p.z };
  return { x: p.z, z: -p.x };
}

function surfaceYForStep(step: number): number {
  if (step === LUDO_STEP_HANGAR) return HANGAR_TOP_Y;
  if (step === LUDO_STEP_LAUNCH) return LAUNCH_TOP_Y;
  if (step >= LUDO_STEP_HOME_START && step <= LUDO_FINISH_STEP) return HOME_TOP_Y;
  return TILE_TOP_Y;
}

function slotKeyOf(colorIndex: LudoColorIndex, pieceId: number): number {
  return colorIndex * PIECES_PER_COLOR + pieceId;
}

function seatColorFor(snapshot: LudoMatchSnapshot | null, seatIndex: number): LudoColorIndex {
  if (snapshot) {
    const found = snapshot.seats.find((s) => s.seat === seatIndex);
    if (found) return found.colorIndex;
    if (snapshot.playerCount === 2) return seatIndex === 0 ? 0 : 2;
  }
  return (clamp(seatIndex, 0, 3) | 0) as LudoColorIndex;
}

function stepDirectionYaw(colorIndex: LudoColorIndex, pieceId: number, step: number): number {
  if (step === LUDO_STEP_HANGAR) {
    const from = LUDO_HANGAR_WORLD[colorIndex].slots[pieceId];
    const to = LUDO_LAUNCH_WORLD[colorIndex];
    return Math.atan2(boardToWorldX(to.cx - from.x), boardToWorldZ(to.cz - from.z));
  }
  if (step === LUDO_FINISH_STEP) {
    // Face proudly toward board center (0, 0)
    const pt = LUDO_HOME_WORLD[colorIndex][LUDO_FINISH_STEP - LUDO_STEP_HOME_START];
    return Math.atan2(-boardToWorldX(pt.x), -boardToWorldZ(pt.z));
  }
  const cur = pieceBoardWorldXZ(colorIndex, pieceId, step);
  const nextStep = Math.min(LUDO_FINISH_STEP, step + 1);
  const nxt = pieceBoardWorldXZ(colorIndex, pieceId, nextStep);
  return Math.atan2(boardToWorldX(nxt.x - cur.x), boardToWorldZ(nxt.z - cur.z));
}

/** Whether the plane is currently shown parked (stack offset included) on the tile at (x, z). */
function isSlotParkedNear(slot: PlaneSlot, x: number, z: number): boolean {
  return (
    slot.root.visible &&
    Math.hypot(slot.root.position.x - x, slot.root.position.z - z) < MOVE_START_TOLERANCE
  );
}

function finishParkOffsetFor(colorIndex: LudoColorIndex, indexInFinish: number): readonly [number, number] {
  const base = FINISH_PARK_OFFSETS[indexInFinish % FINISH_PARK_OFFSETS.length];
  // Base offsets are defined for Red (+Z arrow); rotate CW90 on XZ plane for Yellow/Blue/Green
  if (colorIndex === 0) return [base[0], base[1]];
  if (colorIndex === 1) return [-base[1], base[0]];
  if (colorIndex === 2) return [-base[0], -base[1]];
  return [base[1], -base[0]];
}

/**
 * Insets a convex polygon inward uniformly by `inset` along every edge normal.
 */
function insetConvexPolygon(poly: readonly LudoPoint2D[], inset: number): LudoPoint2D[] {
  const n = poly.length;
  if (n < 3 || inset <= 0) return poly.slice();

  let area2 = 0;
  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    area2 += a.x * b.z - b.x * a.z;
  }
  const sign = area2 >= 0 ? 1 : -1;

  const px: number[] = [];
  const pz: number[] = [];
  const dx: number[] = [];
  const dz: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    const ex = b.x - a.x;
    const ez = b.z - a.z;
    const len = Math.hypot(ex, ez) || 1;
    const ux = ex / len;
    const uz = ez / len;
    // Inward unit normal in (+X right, +Z down) plane
    const nx = -uz * sign;
    const nz = ux * sign;
    px.push(a.x + nx * inset);
    pz.push(a.z + nz * inset);
    dx.push(ux);
    dz.push(uz);
  }

  const out: LudoPoint2D[] = [];
  for (let i = 0; i < n; i++) {
    const prev = (i + n - 1) % n;
    const det = dx[i] * dz[prev] - dx[prev] * dz[i];
    if (Math.abs(det) < 1e-6) {
      out.push({ x: px[i], z: pz[i] });
    } else {
      const t = ((pz[i] - pz[prev]) * dx[i] - (px[i] - px[prev]) * dz[i]) / det;
      out.push({
        x: px[prev] + t * dx[prev],
        z: pz[prev] + t * dz[prev],
      });
    }
  }
  return out;
}

/**
 * Extrudes any canonical board-space polygon to height `y ∈ [0, height]` with exact
 * world-planar UVs matching the 2048×2048 standard board CanvasTexture.
 * Material groups: 0 = top/bottom cap, 1 = vertical side walls.
 */
function createBoardExtrudedGeo(
  polyBoard: readonly LudoPoint2D[],
  height: number,
  insetBoard = 0,
): T.BufferGeometry {
  const pts = insetBoard > 0 ? insetConvexPolygon(polyBoard, insetBoard) : polyBoard;
  const shape = new T.Shape();
  for (let i = 0; i < pts.length; i++) {
    const sx = boardToWorldX(pts[i].x);
    const sy = -boardToWorldZ(pts[i].z);
    if (i === 0) shape.moveTo(sx, sy);
    else shape.lineTo(sx, sy);
  }
  shape.closePath();

  const geo = new T.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
    curveSegments: 1,
  });
  geo.rotateX(-Math.PI * 0.5);

  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vz = pos.getZ(i);
    uv.setXY(i, 0.5 + vx / DECK_SIZE, 0.5 - vz / DECK_SIZE);
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a raised circular standing pad centered at `(boardX, boardZ)` (`y ∈ [0, height]`)
 * whose top face UVs map seamlessly to the exact same region of the 2048×2048 board texture.
 * CylinderGeometry material groups: 0 = side, 1 = top cap, 2 = bottom cap.
 */
function createBoardDiscGeo(
  boardX: number,
  boardZ: number,
  boardRadius: number,
  height: number,
  segments = 28,
): T.BufferGeometry {
  const wx = boardToWorldX(boardX);
  const wz = boardToWorldZ(boardZ);
  const geo = new T.CylinderGeometry(boardRadius * BOARD_SCALE, boardRadius * BOARD_SCALE, height, segments);
  geo.translate(0, height * 0.5, 0);

  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) {
    const vx = wx + pos.getX(i);
    const vz = wz + pos.getZ(i);
    uv.setXY(i, 0.5 + vx / DECK_SIZE, 0.5 - vz / DECK_SIZE);
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Copies a vertex range (default: all) as non-indexed triangles with the offset baked in.
 * Offsets positions by hand: `BufferGeometry.translate` would also renormalize the normals.
 */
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

/**
 * Collects static opaque parts and merges them into one geometry per material.
 * Source geometries never reach the GPU, so only the merged ones need disposal.
 */
class StaticMergeBatch {
  private readonly parts = new Map<T.Material, T.BufferGeometry[]>();

  /** A material array maps geometry groups like `T.Mesh` does; `null` drops that group. */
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
      meshes.push(new T.Mesh(mergeGeometries(parts), material));
    }
    return meshes;
  }

  private push(material: T.Material, part: T.BufferGeometry): void {
    const list = this.parts.get(material);
    if (list) list.push(part);
    else this.parts.set(material, [part]);
  }
}

/**
 * Computes the exact quaternion that places face `1..6` of our 3D die pointing straight up (+Y).
 * BoxGeometry material groups: 0=+X(3), 1=-X(4), 2=+Y(1), 3=-Y(6), 4=+Z(2), 5=-Z(5).
 */
function setFaceUpQuaternion(face: number, yawRad: number, out: T.Quaternion, tmpYaw: T.Quaternion): void {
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

const AXIS_X = new T.Vector3(1, 0, 0);
const AXIS_Y = new T.Vector3(0, 1, 0);
const AXIS_Z = new T.Vector3(0, 0, 1);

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

function traceBoardPolygon(ctx: CanvasRenderingContext2D, poly: readonly LudoPoint2D[]): void {
  ctx.beginPath();
  for (let i = 0; i < poly.length; i++) {
    const px = boardToTexX(poly[i].x);
    const py = boardToTexY(poly[i].z);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

/**
 * Draws a crisp top-down classic Chinese Aeroplane Chess airplane icon centered at `(cx, cy)`,
 * pointing along `angleRad` (canvas +X right, +Y down).
 */
function drawAirplaneIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  angleRad: number,
  fillColor: string,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angleRad);
  ctx.fillStyle = fillColor;

  const r = radius;
  ctx.beginPath();
  // Smooth rounded nose pointing toward +X
  ctx.moveTo(0.92 * r, 0);
  ctx.quadraticCurveTo(0.86 * r, 0.14 * r, 0.52 * r, 0.14 * r);
  ctx.lineTo(0.24 * r, 0.14 * r);
  // Swept lower wing
  ctx.lineTo(-0.18 * r, 0.88 * r);
  ctx.lineTo(-0.34 * r, 0.82 * r);
  ctx.lineTo(-0.18 * r, 0.13 * r);
  // Rear fuselage to lower tail stabilizer
  ctx.lineTo(-0.56 * r, 0.10 * r);
  ctx.lineTo(-0.80 * r, 0.44 * r);
  ctx.lineTo(-0.90 * r, 0.38 * r);
  ctx.lineTo(-0.80 * r, 0.08 * r);
  // Tail tip
  ctx.lineTo(-0.86 * r, 0);
  // Upper tail stabilizer
  ctx.lineTo(-0.80 * r, -0.08 * r);
  ctx.lineTo(-0.90 * r, -0.38 * r);
  ctx.lineTo(-0.80 * r, -0.44 * r);
  ctx.lineTo(-0.56 * r, -0.10 * r);
  // Swept upper wing
  ctx.lineTo(-0.18 * r, -0.13 * r);
  ctx.lineTo(-0.34 * r, -0.82 * r);
  ctx.lineTo(-0.18 * r, -0.88 * r);
  ctx.lineTo(0.24 * r, -0.14 * r);
  // Nose return
  ctx.lineTo(0.52 * r, -0.14 * r);
  ctx.quadraticCurveTo(0.86 * r, -0.14 * r, 0.92 * r, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a crisp directional arrow icon centered at `(cx, cy)` pointing along `angleRad`.
 */
function drawArrowIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  angleRad: number,
  fillColor: string,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angleRad);
  ctx.fillStyle = fillColor;
  const r = radius;
  ctx.beginPath();
  ctx.moveTo(0.82 * r, 0);
  ctx.lineTo(0.02 * r, 0.62 * r);
  ctx.lineTo(0.02 * r, 0.24 * r);
  ctx.lineTo(-0.76 * r, 0.24 * r);
  ctx.lineTo(-0.76 * r, -0.24 * r);
  ctx.lineTo(0.02 * r, -0.24 * r);
  ctx.lineTo(0.02 * r, -0.62 * r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a crisp white circular station disc with subtle bevel accent ring.
 */
function drawWhiteStationDisc(
  ctx: CanvasRenderingContext2D,
  boardX: number,
  boardZ: number,
  boardRadius: number,
  rimTint?: string,
): void {
  const cx = boardToTexX(boardX);
  const cy = boardToTexY(boardZ);
  const r = boardLenToTex(boardRadius);

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.lineWidth = Math.max(1.5, boardLenToTex(0.022));
  ctx.strokeStyle = rimTint ?? 'rgba(30, 24, 18, 0.14)';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
  ctx.lineWidth = Math.max(1, boardLenToTex(0.012));
  ctx.strokeStyle = 'rgba(30, 24, 18, 0.06)';
  ctx.stroke();
}

/**
 * Generates the high-resolution 2048×2048 canonical Standard Chinese Aeroplane Chess board texture,
 * driven 100% by the exact coordinates & polygons in `src/game/boardgame/ludo-board.ts`.
 */
function createLudoBoardTexture(): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const S = BOARD_TEX_SIZE;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = persistentContext2D(canvas);

  if (ctx) {
    // 1. Clean warm ivory/light-cream board deck & spacious open atriums
    const bg = ctx.createRadialGradient(S * 0.5, S * 0.5, S * 0.06, S * 0.5, S * 0.5, S * 0.72);
    bg.addColorStop(0, '#fbf8f0');
    bg.addColorStop(0.68, '#f5efe2');
    bg.addColorStop(1, '#ede3cf');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, S, S);

    // Subtle crisp outer border around the 15.0 × 15.0 active playfield
    const bx0 = boardToTexX(-7.56);
    const by0 = boardToTexY(-7.56);
    const bSpan = boardLenToTex(15.12);
    ctx.strokeStyle = 'rgba(155, 134, 102, 0.45)';
    ctx.lineWidth = boardLenToTex(0.032);
    ctx.strokeRect(bx0, by0, bSpan, bSpan);

    // 2. Four bold dashed super-shortcut flight lines across the 4 clean open atriums
    //    Uses exact shared `SHORTCUT_DASH_SPANS` so 2D halos & 3D raised bars register 100%.
    for (let c = 0; c < LUDO_SHORTCUT_LINES.length; c++) {
      const sc = LUDO_SHORTCUT_LINES[c];
      const pal = TEAM_PALETTES[sc.colorIndex];
      const dx = sc.end.x - sc.start.x;
      const dz = sc.end.z - sc.start.z;
      const len = Math.hypot(dx, dz) || 1;
      const ux = dx / len;
      const uz = dz / len;
      const px = -uz;
      const pz = ux;

      for (let d = 0; d < SHORTCUT_DASH_SPANS.length; d++) {
        const [s0, s1] = SHORTCUT_DASH_SPANS[d];
        const barPoly: readonly LudoPoint2D[] = [
          { x: sc.start.x + ux * s0 - px * SHORTCUT_DASH_HALF_W, z: sc.start.z + uz * s0 - pz * SHORTCUT_DASH_HALF_W },
          { x: sc.start.x + ux * s1 - px * SHORTCUT_DASH_HALF_W, z: sc.start.z + uz * s1 - pz * SHORTCUT_DASH_HALF_W },
          { x: sc.start.x + ux * s1 + px * SHORTCUT_DASH_HALF_W, z: sc.start.z + uz * s1 + pz * SHORTCUT_DASH_HALF_W },
          { x: sc.start.x + ux * s0 + px * SHORTCUT_DASH_HALF_W, z: sc.start.z + uz * s0 + pz * SHORTCUT_DASH_HALF_W },
        ];
        traceBoardPolygon(ctx, barPoly);
        ctx.fillStyle = pal.fillHex;
        ctx.fill();
        ctx.lineWidth = boardLenToTex(0.055);
        ctx.strokeStyle = '#ffffff';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }

      // Sharp large colored arrowhead pointing directly into destination inner corner
      const tipS = len - SHORTCUT_HEAD_TIP_INSET;
      const baseS = tipS - SHORTCUT_HEAD_LEN;
      const notchS = tipS - SHORTCUT_HEAD_NOTCH;
      const headPoly: readonly LudoPoint2D[] = [
        { x: sc.start.x + ux * tipS, z: sc.start.z + uz * tipS },
        { x: sc.start.x + ux * baseS + px * SHORTCUT_HEAD_HALF_W, z: sc.start.z + uz * baseS + pz * SHORTCUT_HEAD_HALF_W },
        { x: sc.start.x + ux * notchS, z: sc.start.z + uz * notchS },
        { x: sc.start.x + ux * baseS - px * SHORTCUT_HEAD_HALF_W, z: sc.start.z + uz * baseS - pz * SHORTCUT_HEAD_HALF_W },
      ];
      traceBoardPolygon(ctx, headPoly);
      ctx.fillStyle = pal.fillHex;
      ctx.fill();
      ctx.lineWidth = boardLenToTex(0.055);
      ctx.strokeStyle = '#ffffff';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    // 3. Four colored private home runways + 4 bold central arrowheads meeting precisely at (0, 0)
    for (let c = 0; c < 4; c++) {
      const pal = TEAM_PALETTES[c];
      const arrowPoly = BASE_RED_HOME_ARROW_2D.map((v) => rotateBoardCW90(v, c));
      traceBoardPolygon(ctx, arrowPoly);
      ctx.fillStyle = pal.fillHex;
      ctx.fill();

      ctx.lineWidth = boardLenToTex(0.065);
      ctx.strokeStyle = '#ffffff';
      ctx.lineJoin = 'miter';
      ctx.stroke();
    }

    // Re-draw subtle opponent shortcut crossing tick indicators on the shaft edges of step 53
    for (let c = 0; c < LUDO_SHORTCUT_LINES.length; c++) {
      const sc = LUDO_SHORTCUT_LINES[c];
      const pal = TEAM_PALETTES[sc.colorIndex];
      const dx = sc.end.x - sc.start.x;
      const dz = sc.end.z - sc.start.z;
      const len = Math.hypot(dx, dz) || 1;
      const ux = dx / len;
      const uz = dz / len;
      for (const side of [-1, 1]) {
        const aX = sc.cross.x + ux * side * 0.34;
        const aZ = sc.cross.z + uz * side * 0.34;
        const bX = sc.cross.x + ux * side * HOME_SHAFT_HALF_W;
        const bZ = sc.cross.z + uz * side * HOME_SHAFT_HALF_W;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(boardToTexX(aX), boardToTexY(aZ));
        ctx.lineTo(boardToTexX(bX), boardToTexY(bZ));
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = boardLenToTex(0.28);
        ctx.stroke();
        ctx.strokeStyle = pal.fillHex;
        ctx.lineWidth = boardLenToTex(0.20);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Home runway white circular station pads (steps 51..55) & center arrow finish emblem (step 56)
    for (let c = 0; c < 4; c++) {
      const pal = TEAM_PALETTES[c];
      const homePts = LUDO_HOME_WORLD[c];
      for (let k = 0; k < 5; k++) {
        drawWhiteStationDisc(ctx, homePts[k].x, homePts[k].z, HOME_STATION_PAD_R, pal.darkHex);
      }
      // Step 56: finish white circle + matching-color airplane emblem pointing to center (0, 0)
      const fin = homePts[5];
      drawWhiteStationDisc(ctx, fin.x, fin.z, HOME_FINISH_PAD_R, pal.darkHex);
      const finAngle = Math.atan2(-fin.z, -fin.x);
      drawAirplaneIcon(
        ctx,
        boardToTexX(fin.x),
        boardToTexY(fin.z),
        boardLenToTex(HOME_FINISH_PAD_R * 0.74),
        finAngle,
        pal.fillHex,
      );
    }

    // 4. All 52 outer-ring tiles (strictly driven by `LUDO_OUTER_TILES` exact polygons & centers)
    for (let t = 0; t < LUDO_OUTER_TILES.length; t++) {
      const tile = LUDO_OUTER_TILES[t];
      const pal = TEAM_PALETTES[tile.colorIndex];

      traceBoardPolygon(ctx, tile.polygon);
      ctx.fillStyle = pal.fillHex;
      ctx.fill();

      ctx.lineWidth = boardLenToTex(0.056);
      ctx.strokeStyle = '#ffffff';
      ctx.lineJoin = 'round';
      ctx.stroke();

      const padR = tile.polygon.length === 3 ? OUTER_TRI_PAD_R : OUTER_RECT_PAD_R;
      drawWhiteStationDisc(ctx, tile.cx, tile.cz, padR, pal.darkHex);

      const cxPx = boardToTexX(tile.cx);
      const cyPx = boardToTexY(tile.cz);

      if (tile.isShortcutStartFor !== undefined) {
        const sc = LUDO_SHORTCUT_LINES[tile.isShortcutStartFor];
        const scPal = TEAM_PALETTES[tile.isShortcutStartFor];
        const angle = Math.atan2(sc.end.z - sc.start.z, sc.end.x - sc.start.x);
        drawAirplaneIcon(ctx, cxPx, cyPx, boardLenToTex(padR * 0.74), angle, scPal.fillHex);
      } else if (tile.isShortcutEndFor !== undefined) {
        const sc = LUDO_SHORTCUT_LINES[tile.isShortcutEndFor];
        const scPal = TEAM_PALETTES[tile.isShortcutEndFor];
        const angle = Math.atan2(sc.end.z - sc.start.z, sc.end.x - sc.start.x);
        drawArrowIcon(ctx, cxPx, cyPx, boardLenToTex(padR * 0.66), angle, scPal.fillHex);
      } else if (tile.isHomeEntranceFor !== undefined) {
        const target = LUDO_HOME_WORLD[tile.isHomeEntranceFor][0];
        const homePal = TEAM_PALETTES[tile.isHomeEntranceFor];
        const angle = Math.atan2(target.z - tile.cz, target.x - tile.cx);
        drawArrowIcon(ctx, cxPx, cyPx, boardLenToTex(padR * 0.58), angle, homePal.fillHex);
      }
    }

    // 5. Four 3.5 × 3.5 solid-colored corner hangars + 4 large white circular parking bays
    for (let c = 0; c < LUDO_HANGAR_WORLD.length; c++) {
      const h = LUDO_HANGAR_WORLD[c];
      const pal = TEAM_PALETTES[h.colorIndex];
      const x0 = boardToTexX(h.minX);
      const y0 = boardToTexY(h.minZ);
      const wPx = boardLenToTex(h.maxX - h.minX);
      const hPx = boardLenToTex(h.maxZ - h.minZ);

      // Solid vivid hangar fill with crisp white perimeter border
      ctx.fillStyle = pal.fillHex;
      ctx.fillRect(x0, y0, wPx, hPx);

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = boardLenToTex(0.085);
      ctx.strokeRect(x0, y0, wPx, hPx);

      // Clean subtle decorative inner white frame
      const insetPx = boardLenToTex(0.16);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = boardLenToTex(0.028);
      drawRoundedRect(ctx, x0 + insetPx, y0 + insetPx, wPx - insetPx * 2, hPx - insetPx * 2, boardLenToTex(0.22));
      ctx.stroke();

      // 4 large white circular parking slots with crisp matching-color airplane silhouettes
      const launch = LUDO_LAUNCH_WORLD[c];
      for (let i = 0; i < h.slots.length; i++) {
        const slot = h.slots[i];
        drawWhiteStationDisc(ctx, slot.x, slot.z, HANGAR_SLOT_PAD_R, pal.darkHex);
        const angle = Math.atan2(launch.cz - slot.z, launch.cx - slot.x);
        drawAirplaneIcon(
          ctx,
          boardToTexX(slot.x),
          boardToTexY(slot.z),
          boardLenToTex(HANGAR_SLOT_PAD_R * 0.66),
          angle,
          pal.fillHex,
        );
      }
    }

    // 6. Four outer-corner diagonal-cut triangular launch pads (`LUDO_LAUNCH_WORLD`)
    for (let c = 0; c < LUDO_LAUNCH_WORLD.length; c++) {
      const launch = LUDO_LAUNCH_WORLD[c];
      const pal = TEAM_PALETTES[launch.colorIndex];
      const step1Tile = LUDO_OUTER_TILES[outerTileIndex(launch.colorIndex, LUDO_STEP_OUTER_MIN)];
      const dx = step1Tile.cx - launch.cx;
      const dz = step1Tile.cz - launch.cz;
      const len = Math.hypot(dx, dz) || 1;
      const ux = dx / len;
      const uz = dz / len;
      const angle = Math.atan2(uz, ux);

      // Light pastel triangular base with crisp white outer seam
      traceBoardPolygon(ctx, launch.polygon);
      ctx.fillStyle = pal.pastelHex;
      ctx.fill();
      ctx.lineWidth = boardLenToTex(0.056);
      ctx.strokeStyle = '#ffffff';
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Thick matching-color dashed triangle border inset cleanly inside the launch triangle
      const dashedPoly = insetConvexPolygon(launch.polygon, 0.085);
      ctx.save();
      traceBoardPolygon(ctx, dashedPoly);
      ctx.strokeStyle = pal.fillHex;
      ctx.lineWidth = boardLenToTex(0.068);
      ctx.lineJoin = 'round';
      ctx.setLineDash([boardLenToTex(0.17), boardLenToTex(0.11)]);
      ctx.stroke();
      ctx.restore();

      // Matching-color small airplane silhouette + takeoff arrow pointing into step 1
      const planeX = launch.cx - ux * 0.09;
      const planeZ = launch.cz - uz * 0.09;
      drawAirplaneIcon(
        ctx,
        boardToTexX(planeX),
        boardToTexY(planeZ),
        boardLenToTex(0.23),
        angle,
        pal.fillHex,
      );

      const arrowX = launch.cx + ux * 0.22;
      const arrowZ = launch.cz + uz * 0.22;
      drawArrowIcon(
        ctx,
        boardToTexX(arrowX),
        boardToTexY(arrowZ),
        boardLenToTex(0.15),
        angle,
        pal.fillHex,
      );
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

/**
 * Builds a genuine rounded-corner cube BufferGeometry while preserving BoxGeometry's 6 material groups
 * and clean [0,1]x[0,1] per-face UVs.
 */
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

/**
 * Creates a crisp 256x256 ivory die face CanvasTexture with concave shaded pips
 * (1 & 4 crimson red; 2, 3, 5, 6 deep navy blue).
 */
function createDiceFaceTexture(pips: number): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const S = 256;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = persistentContext2D(canvas);
  if (ctx) {
    // Subtle ivory radial ceramic gradient
    const bg = ctx.createRadialGradient(S * 0.42, S * 0.38, 12, S * 0.5, S * 0.5, S * 0.75);
    bg.addColorStop(0, '#fffdf6');
    bg.addColorStop(0.68, '#f7efde');
    bg.addColorStop(1, '#e6d8be');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, S, S);

    // Subtle inset edge line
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
      // Soft recessed ivory lip shadow
      ctx.beginPath();
      ctx.arc(px + 2, py + 2.5, rad + 2.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.fill();

      // Concave pip gradient
      const pg = ctx.createRadialGradient(px - rad * 0.28, py - rad * 0.28, rad * 0.1, px, py, rad);
      pg.addColorStop(0, pipDeep);
      pg.addColorStop(0.65, pipMain);
      pg.addColorStop(1, pipMain);
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fillStyle = pg;
      ctx.fill();

      // Subtle inner specular crescent on bottom-right of divot
      ctx.beginPath();
      ctx.arc(px + rad * 0.28, py + rad * 0.28, rad * 0.24, 0, Math.PI * 2);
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

/**
 * Fallback warm walnut tabletop wood texture displayed until `art/boardgame/table-wood.webp` arrives.
 */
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

/**
 * Soft circular radial shadow texture for airplanes and dice.
 */
function createSoftShadowTexture(): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const S = 64;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = persistentContext2D(canvas);
  if (ctx) {
    const g = ctx.createRadialGradient(S * 0.5, S * 0.5, 4, S * 0.5, S * 0.5, S * 0.5);
    g.addColorStop(0, 'rgba(10, 8, 6, 0.52)');
    g.addColorStop(0.55, 'rgba(10, 8, 6, 0.24)');
    g.addColorStop(1, 'rgba(10, 8, 6, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.needsUpdate = true;
  return { canvas, texture };
}

/**
 * Swept airplane main wing (extruded vertically, centered along X, swept back toward -Z).
 */
function createSweptWingGeo(): T.BufferGeometry {
  const s = new T.Shape();
  // 2D y -> -Z after rotateX(-PI/2): leading edge at y = -0.10 (+Z), swept tips at y = +0.16 (-Z)
  s.moveTo(0, -0.10);
  s.lineTo(0.36, 0.08);
  s.lineTo(0.34, 0.16);
  s.lineTo(0.05, 0.06);
  s.lineTo(-0.05, 0.06);
  s.lineTo(-0.34, 0.16);
  s.lineTo(-0.36, 0.08);
  s.closePath();
  const geo = new T.ExtrudeGeometry(s, { depth: 0.048, bevelEnabled: false, curveSegments: 1 });
  geo.rotateX(-Math.PI * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Horizontal tail stabilizer wing (extruded vertically, swept slightly back toward -Z).
 */
function createTailWingGeo(): T.BufferGeometry {
  const s = new T.Shape();
  s.moveTo(0, -0.05);
  s.lineTo(0.17, 0.04);
  s.lineTo(0.15, 0.09);
  s.lineTo(-0.15, 0.09);
  s.lineTo(-0.17, 0.04);
  s.closePath();
  const geo = new T.ExtrudeGeometry(s, { depth: 0.036, bevelEnabled: false, curveSegments: 1 });
  geo.rotateX(-Math.PI * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Vertical tail fin (extruded in X, swept cleanly upward and backward).
 */
function createTailFinGeo(): T.BufferGeometry {
  const s = new T.Shape();
  // In XY plane (will sit along Z after rotateY(-PI/2)): x -> +Z, y -> +Y
  s.moveTo(-0.16, 0);
  s.lineTo(0.04, 0);
  s.lineTo(-0.08, 0.18);
  s.lineTo(-0.17, 0.18);
  s.closePath();
  const geo = new T.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false, curveSegments: 1 });
  geo.translate(0, 0, -0.02);
  geo.rotateY(-Math.PI * 0.5);
  geo.computeVertexNormals();
  return geo;
}

// ── Main 3D Scene Class ──────────────────────────────────────────────────────

export class LudoBoard3DScene {
  private readonly host: SharedThreeHost;
  private readonly uiCanvas: HTMLCanvasElement;
  private renderer: T.WebGLRenderer;
  private contextLost: boolean;
  private unsubscribeHost: (() => void) | null = null;
  private graphics: GraphicsProfile = graphicsProfile();
  private unsubscribeGraphics: (() => void) | null = null;

  private readonly scene = new T.Scene();
  // `camera` draws; `baseCamera` keeps the overview solution for HUD anchors
  private readonly camera = new T.PerspectiveCamera(35, 16 / 9, 0.5, 220);
  private readonly baseCamera = new T.PerspectiveCamera(35, 16 / 9, 0.5, 220);
  private readonly baseCamPos = new T.Vector3();
  private readonly baseLookAt = new T.Vector3();
  private baseFov = 35;
  private baseViewOffsetX = 0;
  private baseViewOffsetY = 0;
  private readonly clearColor = new T.Color(0x22150d);

  // Owned GPU resources for deterministic zero-leak disposal
  private readonly ownedGeometries: T.BufferGeometry[] = [];
  private readonly ownedMaterials: T.Material[] = [];
  private readonly ownedTextures: T.Texture[] = [];
  private readonly ownedCanvases: HTMLCanvasElement[] = [];

  // Tabletop & board textures / materials
  private tableWoodTexture: T.Texture | null = null;
  private readonly surroundMaterial: T.MeshStandardMaterial;
  private readonly boardTopMaterial: T.MeshStandardMaterial;
  private readonly softShadowTexture: T.CanvasTexture;

  // Shared team materials
  private readonly teamPrimaryMats: T.MeshStandardMaterial[] = [];
  private readonly teamLightMats: T.MeshStandardMaterial[] = [];
  private readonly teamDarkMats: T.MeshStandardMaterial[] = [];
  private readonly teamPastelMats: T.MeshStandardMaterial[] = [];

  // 16 pre-allocated 3D airplanes (indexed by colorIndex * 4 + pieceId)
  private readonly planeSlots: PlaneSlot[] = [];
  private readonly selectableHitTargets: T.Object3D[] = [];

  // 3D Dice & center resting ring aura
  private readonly diceGroup = new T.Group();
  private readonly diceBody = new T.Group();
  private readonly diceShadow: T.Mesh;
  private readonly diceHitMesh: T.Mesh;
  private readonly diceHaloOutlineRing: T.Mesh;
  private readonly diceHaloOutlineMat: T.MeshBasicMaterial;
  private readonly diceHaloRing: T.Mesh;
  private readonly diceHaloMat: T.MeshBasicMaterial;
  private readonly dicePulseOutlineRing: T.Mesh;
  private readonly dicePulseOutlineMat: T.MeshBasicMaterial;
  private readonly dicePulseRing: T.Mesh;
  private readonly dicePulseMat: T.MeshBasicMaterial;
  private dicePulseStartMs = -1;
  private diceIdleActive = false;
  private diceIdleColor: LudoColorIndex = 0;

  // 3D Landing preview markers (pre-allocated pool, zero runtime allocation)
  private readonly previewGroup = new T.Group();
  private readonly previewMainOutlineRing: T.Mesh;
  private readonly previewMainOutlineMat: T.MeshBasicMaterial;
  private readonly previewMainRing: T.Mesh;
  private readonly previewMainRingMat: T.MeshBasicMaterial;
  private readonly previewPillar: T.Mesh;
  private readonly previewPillarMat: T.MeshBasicMaterial;
  private readonly previewBeacon: T.Mesh;
  private readonly previewBeaconMat: T.MeshBasicMaterial;
  private readonly previewStepRings: T.Mesh[] = [];
  private readonly previewBumpRings: T.Mesh[] = [];
  private readonly previewBumpRingMats: T.MeshBasicMaterial[] = [];
  private readonly previewBumpOutlineMats: T.MeshBasicMaterial[] = [];
  private readonly previewArcOrbs: T.Mesh[] = [];
  private readonly previewArcOrbMat: T.MeshBasicMaterial;
  private previewVisible = false;
  private previewTargetY = TILE_TOP_Y;

  // Shortcut flight light-trail orbs, bump impact flashes & victory celebration rings (pre-allocated pools)
  private readonly trailOrbs: T.Mesh[] = [];
  private readonly trailOrbMats: T.MeshBasicMaterial[] = [];
  private readonly trailOrbOutlineMats: T.MeshBasicMaterial[] = [];
  private readonly impactFlashes: ImpactFlash[] = [];
  private readonly victoryRings: VictoryRing[] = [];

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
  // Idle glow clock = real time minus every paused span
  private idlePauseStartMs = -1;
  private idlePausedTotalMs = 0;

  // Logical state mirror
  private snapshot: LudoMatchSnapshot | null = null;
  private playerCount: LudoPlayerCount = 4;
  private activeSeat = 0;
  private legalMoves: readonly LudoMovePreview[] = [];
  private hoveredPieceId: number | null = null;
  private lastDiceFace = 6;
  private diceRestYaw = 0.22;

  // Animation states
  private readonly diceAnim: DiceRollAnim = {
    active: false,
    startTime: -1,
    durationMs: 720,
    targetFace: 6,
    colorIndex: 0,
    startX: 0,
    startZ: 0,
    startQuat: new T.Quaternion(),
    endQuat: new T.Quaternion(),
    spinAxis: new T.Vector3(1, 0.4, 0.7).normalize(),
    spinRadians: Math.PI * 6,
    impactFired: false,
  };

  private readonly moveAnim: MoveAnimState = {
    active: false,
    startTime: -1,
    totalMs: 0,
    speedMultiplier: 1,
    seatIndex: 0,
    colorIndex: 0,
    pieceId: 0,
    slotKey: -1,
    segments: [],
    pendingBumps: [],
    activeBumps: [],
    finalStep: 0,
    startScale: 1,
    startLift: 0,
    endX: 0,
    endZ: 0,
    endYaw: 0,
    endScale: 1,
    onSfx: null,
    sfxCursor: 0,
    stepSfxFired: false,
    arriveSfxFired: false,
  };

  private readonly focusCam: FocusCameraState = {
    active: false,
    rawBlend: 0,
    holdUntilMs: 0,
    targetX: 0,
    targetY: 0.45,
    targetZ: 0,
    smoothX: 0,
    smoothY: 0.45,
    smoothZ: 0,
    distance: 5.2,
    smoothDist: 5.2,
    pitchDeg: FOCUS_PITCH_DEG,
    smoothPitch: FOCUS_PITCH_DEG,
    azimuthRad: 0,
    smoothAzimuth: 0,
    orbitAmpRad: 0,
    smoothOrbitAmp: 0,
    orbitPhase: 0,
    shakeStartMs: -1,
    shakeDurMs: 300,
    lastNow: -1,
    speedMultiplier: 1,
  };

  private readonly openingAnim: OpeningAnimState = {
    active: false,
    startTime: -1,
    totalMs: 820,
    speedMultiplier: 1,
    waveColors: OPENING_WAVE_COLORS_4P,
    waveIntervalMs: 85,
    pieceIntervalMs: 36,
    planeDropMs: 340,
    diceDelayMs: 240,
    diceDropMs: 380,
    dicePulseFired: false,
  };

  private readonly victoryAnim: VictoryAnimState = {
    active: false,
    startTime: -1,
    winnerColorIndex: 0,
    speedMultiplier: 1,
    ring1StartMs: 0,
    ring1EndMs: 680,
    ring2StartMs: 220,
    ring2EndMs: 940,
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

  constructor(host: SharedThreeHost, uiCanvas: HTMLCanvasElement) {
    this.host = host;
    this.uiCanvas = uiCanvas;
    this.renderer = host.renderer;
    this.contextLost = host.contextLost;

    this.host.mountCanvas(uiCanvas);
    this.scene.background = this.clearColor;

    // 1. Warm bright tabletop lighting
    const hemiLight = new T.HemisphereLight(0xfffaf0, 0x3b2618, 1.18);
    const keyLight = new T.DirectionalLight(0xfff5e4, 0.96);
    keyLight.position.set(6, 22, 11);
    const fillLight = new T.DirectionalLight(0xd8e8ff, 0.34);
    fillLight.position.set(-10, 14, -9);
    const rimLight = new T.DirectionalLight(0xffe7c2, 0.22);
    rimLight.position.set(0, 10, -14);
    this.scene.add(hemiLight, keyLight, fillLight, rimLight);

    // 2. Shared team materials
    for (let c = 0; c < 4; c++) {
      const pal = TEAM_PALETTES[c];
      this.teamPrimaryMats.push(
        this.trackMat(
          new T.MeshStandardMaterial({
            color: pal.primary,
            roughness: 0.34,
            metalness: 0.04,
          }),
        ),
      );
      this.teamLightMats.push(
        this.trackMat(
          new T.MeshStandardMaterial({
            color: pal.light,
            roughness: 0.30,
            metalness: 0.04,
          }),
        ),
      );
      this.teamDarkMats.push(
        this.trackMat(
          new T.MeshStandardMaterial({
            color: pal.dark,
            roughness: 0.42,
            metalness: 0.06,
          }),
        ),
      );
      this.teamPastelMats.push(
        this.trackMat(
          new T.MeshStandardMaterial({
            color: pal.pastel,
            roughness: 0.52,
            metalness: 0.02,
          }),
        ),
      );
    }

    // 3. Textures (fallback wood + high-res 2048×2048 standard Ludo board + soft shadow)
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

    const boardArt = createLudoBoardTexture();
    this.ownedCanvases.push(boardArt.canvas);
    this.ownedTextures.push(boardArt.texture);
    boardArt.texture.anisotropy = this.maxAnisotropy();

    this.boardTopMaterial = this.trackMat(
      new T.MeshStandardMaterial({
        map: boardArt.texture,
        color: 0xffffff,
        roughness: 0.54,
        metalness: 0.02,
      }),
    );

    const shadowTex = createSoftShadowTexture();
    this.ownedCanvases.push(shadowTex.canvas);
    this.ownedTextures.push(shadowTex.texture);
    this.softShadowTexture = shadowTex.texture;

    // 4. Build tabletop surround, walnut frame, and canonical 15×15 Standard Chinese Aeroplane Chess 3D relief
    const relief = new StaticMergeBatch();
    this.buildTableAndFrame(relief);
    this.buildLudoBoard(relief);
    for (const mesh of relief.buildMeshes()) {
      this.trackGeo(mesh.geometry);
      this.scene.add(mesh);
    }

    // 5. Build 16 pre-allocated brick-style 3D airplanes
    this.buildAllAirplanes();

    // 6. Build 3D rounded ivory dice + slim center resting ring aura
    const diceParts = this.buildDice();
    this.diceShadow = diceParts.shadow;
    this.diceHitMesh = diceParts.hitMesh;
    this.diceHaloOutlineRing = diceParts.haloOutlineRing;
    this.diceHaloOutlineMat = diceParts.haloOutlineMat;
    this.diceHaloRing = diceParts.haloRing;
    this.diceHaloMat = diceParts.haloMat;
    this.dicePulseOutlineRing = diceParts.pulseOutlineRing;
    this.dicePulseOutlineMat = diceParts.pulseOutlineMat;
    this.dicePulseRing = diceParts.pulseRing;
    this.dicePulseMat = diceParts.pulseMat;

    // 7. Build 3D landing preview markers, trail orbs & impact flashes
    const previewParts = this.buildPreviewMarkers();
    this.previewMainOutlineRing = previewParts.mainOutlineRing;
    this.previewMainOutlineMat = previewParts.mainOutlineMat;
    this.previewMainRing = previewParts.mainRing;
    this.previewMainRingMat = previewParts.mainRingMat;
    this.previewPillar = previewParts.pillar;
    this.previewPillarMat = previewParts.pillarMat;
    this.previewBeacon = previewParts.beacon;
    this.previewBeaconMat = previewParts.beaconMat;
    this.previewArcOrbMat = previewParts.arcOrbMat;
    this.buildEffectPools();

    // 8. Async load warm walnut table wood texture
    this.loadTableWoodTexture();

    // 9. Subscribe to shared renderer & graphics tier updates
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
        if (this.visible) {
          this.fitBuffer();
        }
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
        if (this.visible) {
          this.fitBuffer();
        }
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

    this.applyDiceRestTransform(this.lastDiceFace);
    this.updateCamera();
  }

  // ── Frozen public API ──────────────────────────────────────────────────────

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
      if (this.openingAnim.active) {
        this.stopOpeningAnimation();
      }
      if (this.victoryAnim.active) {
        this.stopVictoryCelebration();
      }
      if (this.visible) {
        this.visible = false;
        this.host.hideCanvas();
      }
      this.resetFocusCamera();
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
    snapshot: LudoMatchSnapshot | null,
    legalMoves: readonly LudoMovePreview[],
    hoveredPieceId: number | null,
    activeSeat: number,
  ): void {
    if (this.disposed) return;

    this.snapshot = snapshot;
    this.legalMoves = legalMoves;
    this.hoveredPieceId = hoveredPieceId;
    this.activeSeat = activeSeat;

    if (!snapshot) {
      this.diceAnim.active = false;
      this.moveAnim.active = false;
      this.moveAnim.activeBumps.length = 0;
      this.moveAnim.pendingBumps.length = 0;
      this.moveAnim.onSfx = null;
      this.resetFocusCamera();
      this.openingAnim.active = false;
      this.openingAnim.startTime = -1;
      this.openingAnim.dicePulseFired = false;
      this.diceGroup.visible = true;
      this.diceShadow.visible = true;
      this.victoryAnim.active = false;
      this.victoryAnim.startTime = -1;
      this.hideVictoryRings();
      this.hideTrailOrbs();
      for (const slot of this.planeSlots) {
        slot.visible = false;
        slot.selectable = false;
        slot.hovered = false;
        slot.root.visible = false;
        this.setSlotSelectionVisible(slot, false);
      }
      this.selectableHitTargets.length = 0;
      this.previewGroup.visible = false;
      this.previewVisible = false;
      this.diceIdleActive = false;
      this.diceHaloOutlineRing.visible = false;
      this.diceHaloRing.visible = false;
      this.needsRender = true;
      return;
    }

    this.playerCount = snapshot.playerCount;
    const activeColor = seatColorFor(snapshot, activeSeat);

    // Dice idle state when awaiting roll
    this.diceIdleColor = activeColor;
    this.diceIdleActive = snapshot.phase === 'awaiting_roll' && !this.diceAnim.active;
    if (!this.diceAnim.active) {
      if (snapshot.currentDice !== null && snapshot.currentDice >= 1 && snapshot.currentDice <= 6) {
        this.lastDiceFace = snapshot.currentDice;
      }
      if (!this.openingAnim.active) {
        this.applyDiceRestTransform(this.lastDiceFace);
        if (this.diceIdleActive) {
          this.diceHaloMat.color.setHex(TEAM_PALETTES[activeColor].glow);
          this.diceHaloOutlineRing.visible = true;
          this.diceHaloRing.visible = true;
        } else {
          this.diceHaloOutlineRing.visible = false;
          this.diceHaloRing.visible = false;
        }
      }
    }

    this.syncAirplanesFromSnapshot();
    this.syncLandingPreview();
    this.needsRender = true;
  }

  startDiceRoll(targetFace: number, colorIndex: LudoColorIndex, speedMultiplier: number): void {
    if (this.disposed) return;

    const face = clamp(Math.round(targetFace), 1, 6);
    const speed = clamp(Number.isFinite(speedMultiplier) ? speedMultiplier : 1, 0.5, 4);
    this.lastDiceFace = face;

    // Launch from slightly toward the rolling team's corner hangar into board center
    const hangar = LUDO_HANGAR_WORLD[colorIndex];
    const cornerX = boardToWorldX(hangar.cx);
    const cornerZ = boardToWorldZ(hangar.cz);
    const len = Math.hypot(cornerX, cornerZ) || 1;
    const launchDist = 1.95;

    this.diceAnim.active = true;
    this.diceAnim.startTime = -1;
    this.diceAnim.durationMs = Math.round(740 / speed);
    this.diceAnim.targetFace = face;
    this.diceAnim.colorIndex = colorIndex;
    this.diceAnim.startX = (cornerX / len) * launchDist;
    this.diceAnim.startZ = (cornerZ / len) * launchDist;
    this.diceAnim.startQuat.copy(this.diceBody.quaternion);

    // Deterministic pleasing resting yaw angle
    this.diceRestYaw = ((face * 1.17 + colorIndex * 0.73) % (Math.PI * 0.5)) - Math.PI * 0.25;
    setFaceUpQuaternion(face, this.diceRestYaw, this.diceAnim.endQuat, this.tmpQuatA);

    // Tumble axis perpendicular to travel with brisk vertical spin
    const dirX = -cornerX / len;
    const dirZ = -cornerZ / len;
    this.diceAnim.spinAxis.set(-dirZ, 0.45, dirX).normalize();
    this.diceAnim.spinRadians = Math.PI * (5.2 + (face % 3) * 0.65);
    this.diceAnim.impactFired = false;

    this.diceIdleActive = false;
    this.diceHaloOutlineRing.visible = false;
    this.diceHaloRing.visible = false;
    this.dicePulseOutlineRing.visible = false;
    this.dicePulseRing.visible = false;
    this.dicePulseStartMs = -1;

    // Set initial launch frame immediately
    this.diceGroup.position.set(this.diceAnim.startX, DIE_REST_Y + 0.45, this.diceAnim.startZ);
    this.diceShadow.position.set(this.diceAnim.startX, CENTER_RING_TOP_Y + 0.008, this.diceAnim.startZ);
    this.diceShadow.scale.setScalar(0.85);
    // Pull straight back to the overview if a close-up is still lingering
    this.pullBackFocusCamera(speed);
    this.needsRender = true;
  }

  startMoveAnimation(
    seatIndex: number,
    colorIndex: LudoColorIndex,
    move: LudoMovePreview,
    speedMultiplier: number,
    onSfx?: LudoBoard3DSfxCallback,
  ): void {
    if (this.disposed) return;

    const anim = this.moveAnim;
    anim.onSfx = null;

    const speed = clamp(Number.isFinite(speedMultiplier) ? speedMultiplier : 1, 0.5, 4);
    const slotKey = slotKeyOf(colorIndex, move.pieceId);
    const slot = this.planeSlots[slotKey];
    if (!slot) return;

    // An interrupted previous move must not leave its close-up locked on
    if (this.focusCam.active) this.pullBackFocusCamera(speed);

    const stepWorld = (cIdx: LudoColorIndex, pId: number, step: number): readonly [number, number, number] => {
      const pt = pieceBoardWorldXZ(cIdx, pId, step);
      let wx = boardToWorldX(pt.x);
      let wz = boardToWorldZ(pt.z);
      const wy = surfaceYForStep(step);
      if (step === LUDO_FINISH_STEP) {
        const off = finishParkOffsetFor(cIdx, pId);
        wx += off[0];
        wz += off[1];
      }
      return [wx, wy, wz];
    };

    // Depart from the pose on screen (stack offset, scale, selection lift), not the tile center
    const [cellX, cellY, cellZ] = stepWorld(colorIndex, move.pieceId, move.fromStep);
    const parked = isSlotParkedNear(slot, cellX, cellZ);
    const startYaw = parked ? slot.body.rotation.y : slot.restYaw;
    const startScale = parked ? slot.body.scale.x : 1;
    const startLift = parked ? slot.body.position.y : 0;

    // Build sequential animation segments
    const segments: MoveSegment[] = [];
    let cursorMs = 0;
    let curStep = move.fromStep;
    let curX = parked ? slot.root.position.x : cellX;
    let curY = cellY;
    let curZ = parked ? slot.root.position.z : cellZ;
    let curYaw = startYaw;
    let closeUp = false;

    const bumpsAt = (step: number): boolean =>
      move.bumpedTargets.some((b) => !b.viaShortcut && b.atStep === step);

    const pushPause = (kind: 'cue' | 'hold', baseDurationMs: number): void => {
      const dur = Math.round(baseDurationMs / speed);
      segments.push({
        kind,
        fromX: curX,
        fromY: curY,
        fromZ: curZ,
        toX: curX,
        toY: curY,
        toZ: curZ,
        arcHeight: 0,
        durationMs: dur,
        startMs: cursorMs,
        endMs: cursorMs + dur,
        triggerStep: NO_TRIGGER_STEP,
        triggerShortcutMid: false,
        bumpsOnLanding: false,
        yaw: curYaw,
      });
      cursorMs += dur;
    };

    const pushFlight = (
      kind: MoveSegmentKind,
      toStep: number,
      arcHeight: number,
      baseDurationMs: number,
    ): void => {
      const bumpsOnLanding = bumpsAt(toStep);
      if (kind !== 'walk' || bumpsOnLanding) {
        pushPause('cue', closeUp ? CUE_CHAINED_MS : CUE_MS);
        closeUp = true;
      }
      // Heading follows tile centers so stack offsets never tilt it
      const [fx, , fz] = stepWorld(colorIndex, move.pieceId, curStep);
      const [tx, ty, tz] = stepWorld(colorIndex, move.pieceId, toStep);
      const yaw = Math.hypot(tx - fx, tz - fz) > 1e-4 ? Math.atan2(tx - fx, tz - fz) : curYaw;
      const dur = Math.max(60, Math.round(baseDurationMs / speed));
      segments.push({
        kind,
        fromX: curX,
        fromY: curY,
        fromZ: curZ,
        toX: tx,
        toY: ty,
        toZ: tz,
        arcHeight,
        durationMs: dur,
        startMs: cursorMs,
        endMs: cursorMs + dur,
        triggerStep: toStep,
        triggerShortcutMid: kind === 'shortcut',
        bumpsOnLanding,
        yaw,
      });
      cursorMs += dur;
      curStep = toStep;
      curX = tx;
      curY = ty;
      curZ = tz;
      curYaw = yaw;
      // Any follow-up action waits until the bumped planes are home
      if (bumpsOnLanding && toStep !== move.finalStep) pushPause('hold', BUMP_FLIGHT_MS);
    };

    if (move.isTakeoff) {
      pushFlight('takeoff', LUDO_STEP_LAUNCH, 1.35, TAKEOFF_MS);
    } else {
      for (let i = 0; i < move.walkPath.length; i++) {
        const nextStep = move.walkPath[i];
        if (move.isArrival && i === move.walkPath.length - 1 && nextStep === LUDO_FINISH_STEP) {
          pushFlight('arrival', nextStep, 1.55, ARRIVAL_MS);
        } else {
          pushFlight('walk', nextStep, 0.68, WALK_HOP_MS);
        }
      }
    }

    if (move.jumpToStep !== undefined) {
      pushFlight('jump', move.jumpToStep, 1.75, JUMP_MS);
    }
    if (move.shortcutToStep !== undefined) {
      pushFlight('shortcut', move.shortcutToStep, 3.05, SHORTCUT_MS);
    }

    if (segments.length === 0) {
      anim.active = false;
      return;
    }

    // Schedule knocked-back enemy flights at exact impact timestamps
    const pendingBumps: PendingBump[] = [];
    for (let i = 0; i < move.bumpedTargets.length; i++) {
      const b = move.bumpedTargets[i];
      const victimColor = b.viaShortcut
        ? oppositeColorIndex(colorIndex)
        : seatColorFor(this.snapshot, b.seat);

      const hitStep = b.viaShortcut ? LUDO_SHORTCUT_CROSS_STEP : b.atStep;
      const hitPt = b.viaShortcut
        ? pieceBoardWorldXZ(victimColor, b.pieceId, hitStep)
        : pieceBoardWorldXZ(colorIndex, 0, hitStep);
      const hitX = boardToWorldX(hitPt.x);
      const hitY = surfaceYForStep(hitStep);
      const hitZ = boardToWorldZ(hitPt.z);

      const foundIndex = segments.findIndex((s) =>
        b.viaShortcut ? s.triggerShortcutMid : s.triggerStep === b.atStep,
      );
      const segIndex = foundIndex >= 0 ? foundIndex : segments.length - 1;
      const hitSeg = segments[segIndex];
      const triggerAtMs = b.viaShortcut
        ? hitSeg.startMs + hitSeg.durationMs * 0.5
        : hitSeg.endMs;

      // Victims stay in their own stack spot until impact; setState rewrites rest* right after this call
      const victimSlot = this.planeSlots[slotKeyOf(victimColor, b.pieceId)];
      const victimParked = victimSlot !== undefined && isSlotParkedNear(victimSlot, hitX, hitZ);
      const fromX = victimParked ? victimSlot.root.position.x : hitX;
      const fromZ = victimParked ? victimSlot.root.position.z : hitZ;
      const fromYaw = victimSlot ? (victimParked ? victimSlot.body.rotation.y : victimSlot.restYaw) : 0;
      const fromScale = victimParked ? victimSlot.body.scale.x : 1;

      const hangarPt = LUDO_HANGAR_WORLD[victimColor].slots[b.pieceId];
      pendingBumps.push({
        victimColorIndex: victimColor,
        pieceId: b.pieceId,
        fromX,
        fromY: hitY,
        fromZ,
        fromYaw,
        fromScale,
        hitX,
        hitY,
        hitZ,
        toX: boardToWorldX(hangarPt.x),
        toY: surfaceYForStep(LUDO_STEP_HANGAR),
        toZ: boardToWorldZ(hangarPt.z),
        triggerAtMs,
        segIndex,
        viaShortcut: b.viaShortcut,
        triggered: false,
      });

      if (victimSlot) {
        victimSlot.root.visible = true;
        victimSlot.root.position.set(fromX, hitY, fromZ);
        victimSlot.body.position.y = 0;
        victimSlot.body.rotation.set(0, fromYaw, 0);
        victimSlot.body.scale.setScalar(fromScale);
        victimSlot.shadow.scale.setScalar(fromScale);
      }
    }

    const bumpFlyMs = Math.round(BUMP_FLIGHT_MS / speed);
    let maxTotalMs = cursorMs;
    for (const pb of pendingBumps) {
      maxTotalMs = Math.max(maxTotalMs, pb.triggerAtMs + bumpFlyMs);
    }

    anim.active = true;
    anim.startTime = -1;
    anim.totalMs = maxTotalMs;
    anim.speedMultiplier = speed;
    anim.seatIndex = seatIndex;
    anim.colorIndex = colorIndex;
    anim.pieceId = move.pieceId;
    anim.slotKey = slotKey;
    anim.segments = segments;
    anim.pendingBumps = pendingBumps;
    anim.activeBumps = [];
    anim.finalStep = move.finalStep;
    anim.startScale = startScale;
    anim.startLift = startLift;
    anim.onSfx = onSfx ?? null;
    anim.sfxCursor = 0;
    anim.stepSfxFired = false;
    anim.arriveSfxFired = false;

    // Hide landing preview and all selection indicators while flying
    this.previewGroup.visible = false;
    this.previewVisible = false;
    this.hideTrailOrbs();
    for (let k = 0; k < this.planeSlots.length; k++) {
      this.setSlotSelectionVisible(this.planeSlots[k], false);
    }

    // Immediately position plane at segment 0 start
    const first = segments[0];
    slot.root.visible = true;
    slot.root.position.set(first.fromX, first.fromY, first.fromZ);
    slot.body.position.y = startLift;
    slot.body.scale.setScalar(startScale);
    slot.body.rotation.set(0, first.yaw, 0);
    this.needsRender = true;
  }

  startOpeningAnimation(speedMultiplier: 1 | 2 = 1): void {
    if (this.disposed) return;

    if (this.victoryAnim.active) {
      this.stopVictoryCelebration();
    }
    if (this.openingAnim.active) {
      this.stopOpeningAnimation();
    }
    this.resetFocusCamera();

    const speed = speedMultiplier === 2 ? 2 : 1;
    // Ensure rest positions & visibility flags reflect the latest snapshot before starting drop-in
    if (this.snapshot) {
      this.syncAirplanesFromSnapshot();
    }

    this.openingAnim.active = true;
    this.openingAnim.startTime = -1;
    this.openingAnim.totalMs = Math.round(820 / speed);
    this.openingAnim.speedMultiplier = speed;
    this.openingAnim.waveColors =
      this.playerCount === 2 ? OPENING_WAVE_COLORS_2P : OPENING_WAVE_COLORS_4P;
    this.openingAnim.waveIntervalMs = 85 / speed;
    this.openingAnim.pieceIntervalMs = 36 / speed;
    this.openingAnim.planeDropMs = 340 / speed;
    this.openingAnim.diceDelayMs = 240 / speed;
    this.openingAnim.diceDropMs = 380 / speed;
    this.openingAnim.dicePulseFired = false;

    this.applyOpeningFrame(0, -1, this.graphics.mahjongPulseFps > 0);
    this.needsRender = true;
  }

  stopOpeningAnimation(): void {
    if (this.disposed) return;

    this.openingAnim.active = false;
    this.openingAnim.startTime = -1;
    this.openingAnim.dicePulseFired = false;
    this.diceGroup.visible = true;
    this.diceShadow.visible = true;

    if (!this.diceAnim.active) {
      this.applyDiceRestTransform(this.lastDiceFace);
      if (this.diceIdleActive) {
        this.diceHaloMat.color.setHex(TEAM_PALETTES[this.diceIdleColor].glow);
        this.diceHaloOutlineRing.visible = true;
        this.diceHaloRing.visible = true;
      } else {
        this.diceHaloOutlineRing.visible = false;
        this.diceHaloRing.visible = false;
      }
    }

    this.syncAirplanesFromSnapshot();
    this.syncLandingPreview();
    this.needsRender = true;
  }

  startVictoryCelebration(
    winnerColorIndex: LudoColorIndex,
    speedMultiplier: 1 | 2 = 1,
  ): void {
    if (this.disposed) return;

    if (this.openingAnim.active) {
      this.stopOpeningAnimation();
    }
    if (this.victoryAnim.active) {
      this.stopVictoryCelebration();
    }

    const speed = speedMultiplier === 2 ? 2 : 1;
    if (this.snapshot) {
      this.syncAirplanesFromSnapshot();
    }

    this.victoryAnim.active = true;
    this.victoryAnim.startTime = -1;
    this.victoryAnim.winnerColorIndex = winnerColorIndex;
    this.victoryAnim.speedMultiplier = speed;
    this.victoryAnim.ring1StartMs = 0;
    this.victoryAnim.ring1EndMs = Math.round(680 / speed);
    this.victoryAnim.ring2StartMs = Math.round(220 / speed);
    this.victoryAnim.ring2EndMs = Math.round(940 / speed);
    this.victoryAnim.settled = false;

    if (this.victoryRings[0]) {
      this.victoryRings[0].mat.color.setHex(TEAM_PALETTES[winnerColorIndex].glow);
    }
    if (this.victoryRings[1]) {
      this.victoryRings[1].mat.color.setHex(VICTORY_GOLD_RING_COLOR);
    }

    this.applyVictoryFrame(0, this.graphics.mahjongPulseFps > 0);
    this.needsRender = true;
  }

  stopVictoryCelebration(): void {
    if (this.disposed) return;

    this.victoryAnim.active = false;
    this.victoryAnim.startTime = -1;
    this.hideVictoryRings();
    this.syncAirplanesFromSnapshot();
    this.needsRender = true;
  }

  isAnimating(): boolean {
    return this.diceAnim.active || this.moveAnim.active;
  }

  /** `idlePaused` freezes only the breathing glows; dice, flight, opening & victory keep running. */
  update(now: number, idlePaused = false): boolean {
    if (this.disposed) return false;

    // Runs before the hidden early return so pauses toggled while hidden are still counted
    if (idlePaused) {
      if (this.idlePauseStartMs < 0) this.idlePauseStartMs = now;
    } else if (this.idlePauseStartMs >= 0) {
      this.idlePausedTotalMs += now - this.idlePauseStartMs;
      this.idlePauseStartMs = -1;
    }
    const idleNow = (idlePaused ? this.idlePauseStartMs : now) - this.idlePausedTotalMs;

    const animActive = this.isAnimating();
    const pulseFps = this.graphics.mahjongPulseFps;
    let changed = false;

    // 1. Advance 3D dice roll physics animation
    if (this.diceAnim.active) {
      this.stepDiceRollAnim(now);
      changed = true;
    }

    // 2. Advance 3D dice touchdown pulse ring
    if (this.dicePulseStartMs >= 0) {
      const elapsed = Math.max(0, now - this.dicePulseStartMs);
      const dur = 480;
      if (elapsed >= dur) {
        this.dicePulseOutlineRing.visible = false;
        this.dicePulseRing.visible = false;
        this.dicePulseStartMs = -1;
      } else {
        const t = elapsed / dur;
        const eased = 1 - (1 - t) * (1 - t);
        const pulseScale = 0.85 + eased * 1.45;
        this.dicePulseOutlineRing.visible = true;
        this.dicePulseOutlineRing.scale.setScalar(pulseScale);
        this.dicePulseOutlineMat.opacity = 0.88 * (1 - t);
        this.dicePulseRing.visible = true;
        this.dicePulseRing.scale.setScalar(pulseScale);
        this.dicePulseMat.opacity = 0.94 * (1 - t);
      }
      changed = true;
    }

    // 3. Advance 3D airplane multi-stage flight & knockback animations
    if (this.moveAnim.active) {
      this.stepMoveAnim(now);
      changed = true;
    }

    // 4. Advance crimson bump impact flash rings
    for (let i = 0; i < this.impactFlashes.length; i++) {
      const f = this.impactFlashes[i];
      if (!f.active) continue;
      const elapsed = Math.max(0, now - f.startMs);
      if (elapsed >= f.durationMs) {
        f.active = false;
        f.mesh.visible = false;
      } else {
        const t = elapsed / f.durationMs;
        const eased = 1 - (1 - t) * (1 - t);
        f.mesh.scale.setScalar(0.6 + eased * 1.35);
        f.mat.opacity = 0.96 * (1 - t);
        f.outlineMat.opacity = 0.90 * (1 - t);
      }
      changed = true;
    }

    // 5. Advance opening drop-in & victory celebration choreography
    if (this.openingAnim.active) {
      this.stepOpeningAnim(now, pulseFps > 0);
      changed = true;
    }
    if (this.victoryAnim.active) {
      const moving = pulseFps > 0 || !this.victoryAnim.settled;
      // A settled pose is only re-applied when the frame is redrawn anyway
      if (moving || changed || this.needsRender) this.stepVictoryAnim(now, pulseFps > 0);
      if (moving) changed = true;
    }

    // 6. Advance the close-up camera (keeps pulling back after the move has ended)
    if (this.isFocusCameraMoving()) {
      this.stepFocusCamera(now);
      changed = true;
    }

    if (!this.visible) {
      return false;
    }

    // 7. Idle breathing glows, selectable plane hover bob & preview beacon pulse
    const hasIdlePulse =
      this.diceIdleActive ||
      this.previewVisible ||
      this.selectableHitTargets.length > 0;
    const pulseDue = hasIdlePulse && this.idlePulse.due(idleNow, pulseFps);

    if (pulseDue || changed || this.needsRender) {
      this.idlePulse.commit(idleNow, pulseFps);
      this.stepIdleVisuals(idleNow, pulseFps > 0);
      if (pulseDue) changed = true;
    }

    if (changed) {
      this.needsRender = true;
    }

    return (
      this.needsRender ||
      animActive ||
      this.openingAnim.active ||
      (this.victoryAnim.active && !this.victoryAnim.settled) ||
      this.isFocusCameraMoving() ||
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
      // Hidden hint and effect materials would otherwise compile mid-animation. Runs after the
      // first draw and before the state below is restored: tone mapping and output color space
      // are part of the program key.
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

  pickSelectablePiece(clientX: number, clientY: number): number | null {
    if (this.disposed || !this.visible || this.selectableHitTargets.length === 0) return null;
    if (this.viewport.width <= 0 || this.viewport.height <= 0) return null;

    this.setRayFromCssPixel(clientX, clientY);
    const hits = this.raycaster.intersectObjects(this.selectableHitTargets, false);
    if (hits.length > 0) {
      const pieceId = hits[0].object.userData.pieceId;
      if (typeof pieceId === 'number') {
        return pieceId;
      }
    }
    return null;
  }

  pickDice(clientX: number, clientY: number): boolean {
    if (this.disposed || !this.visible) return false;
    if (this.viewport.width <= 0 || this.viewport.height <= 0) return false;

    this.setRayFromCssPixel(clientX, clientY);
    const hits = this.raycaster.intersectObject(this.diceHitMesh, false);
    return hits.length > 0;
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

  releaseBackgroundResources(): void {
    if (this.disposed) return;
    this.needsRender = true;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.openingAnim.active = false;
    this.openingAnim.startTime = -1;
    this.openingAnim.dicePulseFired = false;
    this.victoryAnim.active = false;
    this.victoryAnim.startTime = -1;
    this.hideVictoryRings();
    this.moveAnim.active = false;
    this.moveAnim.onSfx = null;
    this.resetFocusCamera();

    if (this.visible) {
      this.visible = false;
      this.host.hideCanvas();
    }

    this.unsubscribeHost?.();
    this.unsubscribeHost = null;
    this.unsubscribeGraphics?.();
    this.unsubscribeGraphics = null;

    for (const geo of this.ownedGeometries) {
      geo.dispose();
    }
    this.ownedGeometries.length = 0;

    for (const mat of this.ownedMaterials) {
      mat.dispose();
    }
    this.ownedMaterials.length = 0;

    for (const tex of this.ownedTextures) {
      tex.dispose();
    }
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

    this.planeSlots.length = 0;
    this.selectableHitTargets.length = 0;
    this.previewStepRings.length = 0;
    this.previewBumpRings.length = 0;
    this.previewBumpRingMats.length = 0;
    this.previewBumpOutlineMats.length = 0;
    this.previewArcOrbs.length = 0;
    this.trailOrbs.length = 0;
    this.trailOrbMats.length = 0;
    this.trailOrbOutlineMats.length = 0;
    this.impactFlashes.length = 0;
    this.victoryRings.length = 0;
    this.scene.clear();
  }

  // ── Internal builders ──────────────────────────────────────────────────────

  private trackGeo<G extends T.BufferGeometry>(geo: G): G {
    this.ownedGeometries.push(geo);
    return geo;
  }

  private trackMat<M extends T.Material>(mat: M): M {
    this.ownedMaterials.push(mat);
    return mat;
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
    // Crop cleanly inside the inlaid brass border of table-wood.webp so warm planks fill the table without repeating seams
    tex.repeat.set(0.84, 0.78);
    tex.offset.set(0.08, 0.11);
    tex.anisotropy = this.maxAnisotropy();
    this.tableWoodTexture = tex;
  }

  private buildTableAndFrame(relief: StaticMergeBatch): void {
    // 1a. Deep warm walnut fallback floor below the primary tabletop for extreme aspect ratios
    const farFloorGeo = this.trackGeo(new T.PlaneGeometry(SURROUND_SIZE * 1.4, SURROUND_SIZE * 1.4));
    farFloorGeo.rotateX(-Math.PI * 0.5);
    const farFloorMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0x4b2a16, roughness: 0.72, metalness: 0.04 }),
    );
    const farFloorMesh = new T.Mesh(farFloorGeo, farFloorMat);
    farFloorMesh.position.y = TABLE_Y - 0.03;
    this.scene.add(farFloorMesh);

    // 1b. Rich honey-walnut wood tabletop surround (covers full tall portrait & wide landscape with zero seams)
    const surroundGeo = this.trackGeo(new T.PlaneGeometry(56, 72));
    surroundGeo.rotateX(-Math.PI * 0.5);
    const surroundMesh = new T.Mesh(surroundGeo, this.surroundMaterial);
    surroundMesh.position.y = TABLE_Y;
    this.scene.add(surroundMesh);

    // 2. Soft drop shadow beneath the raised wooden board box
    const shadowGeo = this.trackGeo(
      new T.PlaneGeometry(FRAME_OUTER_HALF * 2 + 1.15, FRAME_OUTER_HALF * 2 + 1.15),
    );
    shadowGeo.rotateX(-Math.PI * 0.5);
    const shadowMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0x0b0502,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
      }),
    );
    const shadowMesh = new T.Mesh(shadowGeo, shadowMat);
    shadowMesh.position.set(0.12, TABLE_Y + 0.008, 0.16);
    this.scene.add(shadowMesh);

    // 3. Stepped walnut wooden plinth & bevel rails
    const walnutMainMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.44, metalness: 0.08 }),
    );
    const walnutDarkMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0x3b1f10, roughness: 0.50, metalness: 0.08 }),
    );
    const brassMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0xdca94c, roughness: 0.28, metalness: 0.72 }),
    );

    // Lower beveled walnut base skirt
    const skirtH = 0.22;
    const skirtGeo = new T.BoxGeometry(FRAME_OUTER_HALF * 2 + 0.28, skirtH, FRAME_OUTER_HALF * 2 + 0.28);
    relief.add(skirtGeo, walnutDarkMat, 0, TABLE_Y + skirtH * 0.5, 0);

    // Main wooden board body strictly beneath ivory deck (-0.04 clearance prevents Z-fighting)
    const coreH = Math.max(0.12, Math.abs(TABLE_Y) - skirtH - 0.03);
    const coreGeo = new T.BoxGeometry(DECK_SIZE + 0.2, coreH, DECK_SIZE + 0.2);
    relief.add(coreGeo, walnutDarkMat, 0, -0.04 - coreH * 0.5, 0);

    // 4 raised walnut outer rails framing the board deck. Rails and lips stay separate meshes:
    // their inner faces are coplanar, so baked vertex rounding could change which one wins depth.
    const railH = FRAME_TOP_Y - (TABLE_Y + skirtH);
    const railY = TABLE_Y + skirtH + railH * 0.5;
    const railMid = DECK_HALF + FRAME_WIDTH * 0.5;
    const nsRailGeo = this.trackGeo(new T.BoxGeometry(FRAME_OUTER_HALF * 2, railH, FRAME_WIDTH));
    const ewRailGeo = this.trackGeo(new T.BoxGeometry(FRAME_WIDTH, railH, DECK_SIZE));

    for (const sz of [-1, 1]) {
      const m = new T.Mesh(nsRailGeo, walnutMainMat);
      m.position.set(0, railY, sz * railMid);
      this.scene.add(m);
    }
    for (const sx of [-1, 1]) {
      const m = new T.Mesh(ewRailGeo, walnutMainMat);
      m.position.set(sx * railMid, railY, 0);
      this.scene.add(m);
    }

    // Dark inner bevel lip separating rails from ivory board
    const lipW = 0.14;
    const lipH = FRAME_TOP_Y + 0.02;
    const nsLipGeo = this.trackGeo(new T.BoxGeometry(DECK_SIZE + lipW * 2, lipH, lipW));
    const ewLipGeo = this.trackGeo(new T.BoxGeometry(lipW, lipH, DECK_SIZE));
    for (const sz of [-1, 1]) {
      const m = new T.Mesh(nsLipGeo, walnutDarkMat);
      m.position.set(0, lipH * 0.5 - 0.01, sz * (DECK_HALF + lipW * 0.5));
      this.scene.add(m);
    }
    for (const sx of [-1, 1]) {
      const m = new T.Mesh(ewLipGeo, walnutDarkMat);
      m.position.set(sx * (DECK_HALF + lipW * 0.5), lipH * 0.5 - 0.01, 0);
      this.scene.add(m);
    }

    // Recessed brushed-brass inlay line along the frame crest
    const stripW = 0.068;
    const stripH = 0.022;
    const stripOff = DECK_HALF + 0.32;
    const nsStripGeo = new T.BoxGeometry(stripOff * 2 + stripW, stripH, stripW);
    const ewStripGeo = new T.BoxGeometry(stripW, stripH, stripOff * 2 - stripW);
    const stripY = FRAME_TOP_Y + 0.008;
    for (const sz of [-1, 1]) {
      relief.add(nsStripGeo, brassMat, 0, stripY, sz * stripOff);
    }
    for (const sx of [-1, 1]) {
      relief.add(ewStripGeo, brassMat, sx * stripOff, stripY, 0);
    }

    // 4 sculpted brushed-brass L corner brackets wrapping the outer corners
    const capLongGeo = new T.BoxGeometry(1.02, 0.055, 0.24);
    const capSideGeo = new T.BoxGeometry(0.24, 0.055, 0.78);
    const rivetGeo = new T.CylinderGeometry(0.042, 0.042, 0.03, 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const outerX = sx * (FRAME_OUTER_HALF - 0.11);
        const outerZ = sz * (FRAME_OUTER_HALF - 0.11);
        relief.add(capLongGeo, brassMat, sx * (FRAME_OUTER_HALF - 0.50), FRAME_TOP_Y + 0.012, outerZ);
        relief.add(capSideGeo, brassMat, outerX, FRAME_TOP_Y + 0.012, sz * (FRAME_OUTER_HALF - 0.62));
        relief.add(rivetGeo, brassMat, outerX, FRAME_TOP_Y + 0.042, outerZ);
      }
    }

    // 4. Flat high-res standard Chinese Aeroplane Chess deck at y = 0
    const deckGeo = new T.PlaneGeometry(DECK_SIZE, DECK_SIZE);
    deckGeo.rotateX(-Math.PI * 0.5);
    relief.add(deckGeo, this.boardTopMaterial);
  }

  private buildLudoBoard(relief: StaticMergeBatch): void {
    const whitePadSideMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0xeae2d2, roughness: 0.40, metalness: 0.02 }),
    );
    const brassRingMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0xdfb056, roughness: 0.26, metalness: 0.74 }),
    );
    const glassRestMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0xfff8ea,
        roughness: 0.16,
        metalness: 0.05,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      }),
    );

    // Pad bottom caps rest on the surface below and are never visible, so they are dropped
    const padMats = [whitePadSideMat, this.boardTopMaterial, null];

    // 1. 52 Outer-ring raised 3D polygonal tiles + raised circular standing pads
    //    All top caps carry exact planar UVs to the 2048×2048 board CanvasTexture.
    for (let t = 0; t < LUDO_OUTER_TILES.length; t++) {
      const tile = LUDO_OUTER_TILES[t];
      const tileGeo = createBoardExtrudedGeo(tile.polygon, TILE_H, 0.028);
      relief.add(tileGeo, [this.boardTopMaterial, this.teamDarkMats[tile.colorIndex]]);

      const padR = tile.polygon.length === 3 ? OUTER_TRI_PAD_R : OUTER_RECT_PAD_R;
      const padGeo = createBoardDiscGeo(tile.cx, tile.cz, padR, PAD_H, 26);
      relief.add(padGeo, padMats, boardToWorldX(tile.cx), TILE_H, boardToWorldZ(tile.cz));
    }

    // 2. Four 3.5 × 3.5 raised 3D corner hangars + 16 raised circular parking pads
    for (let c = 0; c < LUDO_HANGAR_WORLD.length; c++) {
      const h = LUDO_HANGAR_WORLD[c];
      const hangarPoly: readonly LudoPoint2D[] = [
        { x: h.minX, z: h.minZ },
        { x: h.maxX, z: h.minZ },
        { x: h.maxX, z: h.maxZ },
        { x: h.minX, z: h.maxZ },
      ];
      const hangarGeo = createBoardExtrudedGeo(hangarPoly, HANGAR_H, 0.032);
      relief.add(hangarGeo, [this.boardTopMaterial, this.teamDarkMats[c]]);

      for (let i = 0; i < h.slots.length; i++) {
        const slot = h.slots[i];
        const padGeo = createBoardDiscGeo(slot.x, slot.z, HANGAR_SLOT_PAD_R, PAD_H, 32);
        relief.add(padGeo, padMats, boardToWorldX(slot.x), HANGAR_H, boardToWorldZ(slot.z));
      }
    }

    // 3. Four raised 3D outer-corner diagonal-cut launch pad triangles
    for (let c = 0; c < LUDO_LAUNCH_WORLD.length; c++) {
      const launch = LUDO_LAUNCH_WORLD[c];
      const launchGeo = createBoardExtrudedGeo(launch.polygon, LAUNCH_H, 0.028);
      relief.add(launchGeo, [this.boardTopMaterial, this.teamPrimaryMats[c]]);
    }

    // 4. Four raised 3D colored home runways + converging arrowheads + 24 circular pads
    for (let c = 0; c < 4; c++) {
      const runwayPoly = BASE_RED_HOME_ARROW_3D.map((v) => rotateBoardCW90(v, c));
      const runwayGeo = createBoardExtrudedGeo(runwayPoly, HOME_H, 0);
      relief.add(runwayGeo, [this.boardTopMaterial, this.teamDarkMats[c]]);

      const homePts = LUDO_HOME_WORLD[c];
      for (let k = 0; k < homePts.length; k++) {
        const pt = homePts[k];
        const padR = k === 5 ? HOME_FINISH_PAD_R : HOME_STATION_PAD_R;
        const padGeo = createBoardDiscGeo(pt.x, pt.z, padR, PAD_H, 26);
        relief.add(padGeo, padMats, boardToWorldX(pt.x), HOME_H, boardToWorldZ(pt.z));
      }
    }

    // 5. Four raised 3D super-shortcut dashed lanes + 3D arrowheads in the clean open atriums
    //    Bars strictly occupy the open atrium gaps outside the home runway shaft (zero Z-fighting).
    for (let c = 0; c < LUDO_SHORTCUT_LINES.length; c++) {
      const sc = LUDO_SHORTCUT_LINES[c];
      const dx = sc.end.x - sc.start.x;
      const dz = sc.end.z - sc.start.z;
      const len = Math.hypot(dx, dz) || 1;
      const ux = dx / len;
      const uz = dz / len;
      const px = -uz;
      const pz = ux;

      for (let d = 0; d < SHORTCUT_DASH_SPANS.length; d++) {
        const [s0, s1] = SHORTCUT_DASH_SPANS[d];
        const barPoly: readonly LudoPoint2D[] = [
          { x: sc.start.x + ux * s0 - px * SHORTCUT_DASH_HALF_W, z: sc.start.z + uz * s0 - pz * SHORTCUT_DASH_HALF_W },
          { x: sc.start.x + ux * s1 - px * SHORTCUT_DASH_HALF_W, z: sc.start.z + uz * s1 - pz * SHORTCUT_DASH_HALF_W },
          { x: sc.start.x + ux * s1 + px * SHORTCUT_DASH_HALF_W, z: sc.start.z + uz * s1 + pz * SHORTCUT_DASH_HALF_W },
          { x: sc.start.x + ux * s0 + px * SHORTCUT_DASH_HALF_W, z: sc.start.z + uz * s0 + pz * SHORTCUT_DASH_HALF_W },
        ];
        const barGeo = createBoardExtrudedGeo(barPoly, SHORTCUT_BAR_H, 0);
        relief.add(barGeo, [this.teamLightMats[c], this.teamDarkMats[c]]);
      }

      // Bold 3D arrowhead right at the destination edge
      const tipS = len - SHORTCUT_HEAD_TIP_INSET;
      const baseS = tipS - SHORTCUT_HEAD_LEN;
      const notchS = tipS - SHORTCUT_HEAD_NOTCH;
      const headPoly: readonly LudoPoint2D[] = [
        { x: sc.start.x + ux * tipS, z: sc.start.z + uz * tipS },
        { x: sc.start.x + ux * baseS + px * SHORTCUT_HEAD_HALF_W, z: sc.start.z + uz * baseS + pz * SHORTCUT_HEAD_HALF_W },
        { x: sc.start.x + ux * notchS, z: sc.start.z + uz * notchS },
        { x: sc.start.x + ux * baseS - px * SHORTCUT_HEAD_HALF_W, z: sc.start.z + uz * baseS - pz * SHORTCUT_HEAD_HALF_W },
      ];
      const headGeo = createBoardExtrudedGeo(headPoly, SHORTCUT_HEAD_H, 0);
      relief.add(headGeo, [this.teamLightMats[c], this.teamDarkMats[c]]);
    }

    // 6. Slim low-profile open brushed-brass & translucent glass dice resting ring at (0, 0)
    //    Leaves all 4 colored converging arrowheads and finish badges unobstructed!
    const ringOuter = 0.37;
    const ringInner = 0.31;
    const ringShape = new T.Shape();
    ringShape.absarc(0, 0, ringOuter, 0, Math.PI * 2, false);
    const ringHole = new T.Path();
    ringHole.absarc(0, 0, ringInner, 0, Math.PI * 2, true);
    ringShape.holes.push(ringHole);

    const restRingGeo = this.trackGeo(
      new T.ExtrudeGeometry(ringShape, { depth: CENTER_RING_H, bevelEnabled: false, curveSegments: 36 }),
    );
    restRingGeo.rotateX(-Math.PI * 0.5);
    restRingGeo.computeVertexNormals();
    const restRing = new T.Mesh(restRingGeo, brassRingMat);
    restRing.position.y = HOME_H;

    const glassDiscGeo = this.trackGeo(new T.CircleGeometry(ringInner, 32));
    glassDiscGeo.rotateX(-Math.PI * 0.5);
    const glassDisc = new T.Mesh(glassDiscGeo, glassRestMat);
    glassDisc.position.y = CENTER_RING_TOP_Y - 0.004;

    this.scene.add(restRing, glassDisc);
  }

  private buildAllAirplanes(): void {
    // Shared brick-style miniature airplane geometries (local forward = +Z), one per body material.
    // The fuselage sits cleanly above the board standing pads.
    const baseH = 0.14;
    const wingTipGeo = new T.BoxGeometry(0.06, 0.056, 0.11);
    const bodyPrimaryGeo = this.trackGeo(
      mergeGeometries([
        // Fuselage, nose, tail, swept main wings, vertical tail fin
        bakeGeometryPart(new T.BoxGeometry(0.19, 0.16, 0.44), 0, baseH, 0),
        bakeGeometryPart(new T.BoxGeometry(0.14, 0.12, 0.13), 0, baseH - 0.01, 0.27),
        bakeGeometryPart(new T.BoxGeometry(0.13, 0.11, 0.14), 0, baseH + 0.005, -0.27),
        bakeGeometryPart(createSweptWingGeo(), 0, baseH - 0.04, 0.02),
        bakeGeometryPart(createTailFinGeo(), 0, baseH + 0.055, -0.22),
      ]),
    );
    const bodyDarkGeo = this.trackGeo(
      mergeGeometries([
        // Left & right wingtips, tailplane
        bakeGeometryPart(wingTipGeo, -0.33, baseH - 0.014, -0.09),
        bakeGeometryPart(wingTipGeo, 0.33, baseH - 0.014, -0.09),
        bakeGeometryPart(createTailWingGeo(), 0, baseH + 0.02, -0.26),
      ]),
    );
    const bodyStripeGeo = this.trackGeo(
      mergeGeometries([
        // Fuselage stripe, tail fin stripe
        bakeGeometryPart(new T.BoxGeometry(0.204, 0.042, 0.36), 0, baseH + 0.01, 0.02),
        bakeGeometryPart(new T.BoxGeometry(0.048, 0.045, 0.095), 0, baseH + 0.15, -0.31),
      ]),
    );
    const canopyGeo = this.trackGeo(
      bakeGeometryPart(new T.BoxGeometry(0.135, 0.088, 0.17), 0, baseH + 0.115, 0.08),
    );
    const spinnerGeo = this.trackGeo(new T.CylinderGeometry(0.036, 0.046, 0.06, 12));
    spinnerGeo.rotateX(Math.PI * 0.5);
    const propBladesGeo = this.trackGeo(
      mergeGeometries([
        bakeGeometryPart(new T.BoxGeometry(0.22, 0.028, 0.014), 0, 0, 0.016),
        bakeGeometryPart(new T.BoxGeometry(0.028, 0.22, 0.014), 0, 0, 0.016),
      ]),
    );
    const shadowGeo = this.trackGeo(new T.PlaneGeometry(0.68, 0.68));
    shadowGeo.rotateX(-Math.PI * 0.5);
    const hitGeo = this.trackGeo(new T.CylinderGeometry(0.50, 0.50, 0.86, 14));
    const selectOutlineGeo = this.trackGeo(new T.RingGeometry(0.29, 0.475, 32));
    selectOutlineGeo.rotateX(-Math.PI * 0.5);
    const selectRingGeo = this.trackGeo(new T.RingGeometry(0.32, 0.445, 32));
    selectRingGeo.rotateX(-Math.PI * 0.5);

    const whiteStripeMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0xfbf8f1, roughness: 0.28, metalness: 0.04 }),
    );
    const canopyMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0xe6f6ff,
        roughness: 0.12,
        metalness: 0.18,
        emissive: 0x2b5a7a,
        emissiveIntensity: 0.18,
      }),
    );
    const spinnerMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0xe8bc5a, roughness: 0.25, metalness: 0.72 }),
    );
    const propMat = this.trackMat(
      new T.MeshStandardMaterial({ color: 0x2a2f38, roughness: 0.35, metalness: 0.45 }),
    );
    const shadowMat = this.trackMat(
      new T.MeshBasicMaterial({
        map: this.softShadowTexture,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      }),
    );
    const hitMat = this.trackMat(
      new T.MeshBasicMaterial({ visible: false }),
    );

    for (let c = 0; c < 4; c++) {
      const colorIndex = c as LudoColorIndex;
      const primaryMat = this.teamPrimaryMats[c];
      const darkMat = this.teamDarkMats[c];

      for (let p = 0; p < PIECES_PER_COLOR; p++) {
        const root = new T.Group();
        root.visible = false;

        const shadow = new T.Mesh(shadowGeo, shadowMat);
        shadow.position.y = 0.008;
        root.add(shadow);

        const selectOutlineMat = this.trackMat(
          new T.MeshBasicMaterial({
            color: INDICATOR_OUTLINE_COLOR,
            transparent: true,
            opacity: 0.88,
            blending: T.NormalBlending,
            depthWrite: false,
          }),
        );
        const selectOutlineRing = new T.Mesh(selectOutlineGeo, selectOutlineMat);
        selectOutlineRing.position.y = 0.015;
        selectOutlineRing.visible = false;
        selectOutlineRing.renderOrder = 3;
        root.add(selectOutlineRing);

        const selectRingMat = this.trackMat(
          new T.MeshBasicMaterial({
            color: SELECT_RING_NORMAL_COLOR,
            transparent: true,
            opacity: 0.92,
            blending: T.NormalBlending,
            depthWrite: false,
            toneMapped: false,
          }),
        );
        const selectRing = new T.Mesh(selectRingGeo, selectRingMat);
        selectRing.position.y = 0.018;
        selectRing.visible = false;
        selectRing.renderOrder = 4;
        root.add(selectRing);

        const body = new T.Group();
        body.rotation.order = 'YXZ';

        // Nose propeller assembly (spins on its own axis)
        const propeller = new T.Group();
        propeller.position.set(0, baseH - 0.01, 0.355);
        propeller.add(new T.Mesh(spinnerGeo, spinnerMat), new T.Mesh(propBladesGeo, propMat));

        body.add(
          new T.Mesh(bodyPrimaryGeo, primaryMat),
          new T.Mesh(bodyDarkGeo, darkMat),
          new T.Mesh(bodyStripeGeo, whiteStripeMat),
          new T.Mesh(canopyGeo, canopyMat),
          propeller,
        );
        root.add(body);

        // Invisible generous raycast target for crisp mouse/touch picking
        const hitMesh = new T.Mesh(hitGeo, hitMat);
        hitMesh.position.y = 0.43;
        hitMesh.userData.pieceId = p;
        hitMesh.userData.colorIndex = colorIndex;
        root.add(hitMesh);

        this.scene.add(root);

        const hangarPt = LUDO_HANGAR_WORLD[c].slots[p];
        this.planeSlots.push({
          colorIndex,
          pieceId: p,
          root,
          body,
          propeller,
          shadow,
          hitMesh,
          selectOutlineRing,
          selectOutlineMat,
          selectRing,
          selectRingMat,
          restX: boardToWorldX(hangarPt.x),
          restY: surfaceYForStep(LUDO_STEP_HANGAR),
          restZ: boardToWorldZ(hangarPt.z),
          restYaw: stepDirectionYaw(colorIndex, p, LUDO_STEP_HANGAR),
          restScale: 1,
          selectable: false,
          hovered: false,
          visible: false,
        });
      }
    }
  }

  private buildDice(): {
    shadow: T.Mesh;
    hitMesh: T.Mesh;
    haloOutlineRing: T.Mesh;
    haloOutlineMat: T.MeshBasicMaterial;
    haloRing: T.Mesh;
    haloMat: T.MeshBasicMaterial;
    pulseOutlineRing: T.Mesh;
    pulseOutlineMat: T.MeshBasicMaterial;
    pulseRing: T.Mesh;
    pulseMat: T.MeshBasicMaterial;
  } {
    // BoxGeometry material groups: 0=+X(3), 1=-X(4), 2=+Y(1), 3=-Y(6), 4=+Z(2), 5=-Z(5)
    const faceOrder = [3, 4, 1, 6, 2, 5];
    const diceMaterials: T.MeshStandardMaterial[] = [];
    for (let i = 0; i < faceOrder.length; i++) {
      const { canvas, texture } = createDiceFaceTexture(faceOrder[i]);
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

    const diceGeo = this.trackGeo(createRoundedDiceGeometry(DIE_SIZE, 0.12, 6));
    const diceMesh = new T.Mesh(diceGeo, diceMaterials);
    this.diceBody.add(diceMesh);
    this.diceGroup.add(this.diceBody);

    const hitGeo = this.trackGeo(new T.SphereGeometry(0.95, 14, 10));
    const hitMat = this.trackMat(new T.MeshBasicMaterial({ visible: false }));
    const hitMesh = new T.Mesh(hitGeo, hitMat);
    this.diceGroup.add(hitMesh);

    this.diceGroup.position.set(0, DIE_REST_Y, 0);
    this.scene.add(this.diceGroup);

    const shadowGeo = this.trackGeo(new T.PlaneGeometry(1.04, 1.04));
    shadowGeo.rotateX(-Math.PI * 0.5);
    const shadowMat = this.trackMat(
      new T.MeshBasicMaterial({
        map: this.softShadowTexture,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      }),
    );
    const shadow = new T.Mesh(shadowGeo, shadowMat);
    shadow.position.set(0, CENTER_RING_TOP_Y + 0.008, 0);
    this.scene.add(shadow);

    // Idle clickable dice halo with crisp black outline backing
    const haloOutlineGeo = this.trackGeo(new T.RingGeometry(0.385, 0.615, 36));
    haloOutlineGeo.rotateX(-Math.PI * 0.5);
    const haloOutlineMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: INDICATOR_OUTLINE_COLOR,
        transparent: true,
        opacity: 0.88,
        blending: T.NormalBlending,
        depthWrite: false,
      }),
    );
    const haloOutlineRing = new T.Mesh(haloOutlineGeo, haloOutlineMat);
    haloOutlineRing.position.set(0, CENTER_RING_TOP_Y + 0.012, 0);
    haloOutlineRing.visible = false;
    haloOutlineRing.renderOrder = 2;
    this.scene.add(haloOutlineRing);

    const haloGeo = this.trackGeo(new T.RingGeometry(0.42, 0.58, 36));
    haloGeo.rotateX(-Math.PI * 0.5);
    const haloMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: TEAM_PALETTES[0].glow,
        transparent: true,
        opacity: 0.92,
        blending: T.NormalBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    const haloRing = new T.Mesh(haloGeo, haloMat);
    haloRing.position.set(0, CENTER_RING_TOP_Y + 0.015, 0);
    haloRing.visible = false;
    haloRing.renderOrder = 3;
    this.scene.add(haloRing);

    // Touchdown expanding pulse ring with black outline backing
    const pulseOutlineGeo = this.trackGeo(new T.RingGeometry(0.365, 0.575, 36));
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
    const pulseOutlineRing = new T.Mesh(pulseOutlineGeo, pulseOutlineMat);
    pulseOutlineRing.position.set(0, CENTER_RING_TOP_Y + 0.017, 0);
    pulseOutlineRing.visible = false;
    pulseOutlineRing.renderOrder = 3;
    this.scene.add(pulseOutlineRing);

    const pulseGeo = this.trackGeo(new T.RingGeometry(0.40, 0.54, 36));
    pulseGeo.rotateX(-Math.PI * 0.5);
    const pulseMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: DICE_PULSE_RING_COLOR,
        transparent: true,
        opacity: 0,
        blending: T.NormalBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    const pulseRing = new T.Mesh(pulseGeo, pulseMat);
    pulseRing.position.set(0, CENTER_RING_TOP_Y + 0.020, 0);
    pulseRing.visible = false;
    pulseRing.renderOrder = 4;
    this.scene.add(pulseRing);

    return {
      shadow,
      hitMesh,
      haloOutlineRing,
      haloOutlineMat,
      haloRing,
      haloMat,
      pulseOutlineRing,
      pulseOutlineMat,
      pulseRing,
      pulseMat,
    };
  }

  private buildPreviewMarkers(): {
    mainOutlineRing: T.Mesh;
    mainOutlineMat: T.MeshBasicMaterial;
    mainRing: T.Mesh;
    mainRingMat: T.MeshBasicMaterial;
    pillar: T.Mesh;
    pillarMat: T.MeshBasicMaterial;
    beacon: T.Mesh;
    beaconMat: T.MeshBasicMaterial;
    arcOrbMat: T.MeshBasicMaterial;
  } {
    this.previewGroup.visible = false;
    this.scene.add(this.previewGroup);

    const mainOutlineGeo = this.trackGeo(new T.RingGeometry(0.24, 0.48, 32));
    mainOutlineGeo.rotateX(-Math.PI * 0.5);
    const mainOutlineMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: INDICATOR_OUTLINE_COLOR,
        transparent: true,
        opacity: 0.92,
        blending: T.NormalBlending,
        depthWrite: false,
      }),
    );
    const mainOutlineRing = new T.Mesh(mainOutlineGeo, mainOutlineMat);
    mainOutlineRing.renderOrder = 4;

    const mainRingGeo = this.trackGeo(new T.RingGeometry(0.28, 0.44, 32));
    mainRingGeo.rotateX(-Math.PI * 0.5);
    const mainRingMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: PREVIEW_MAIN_RING_COLOR,
        transparent: true,
        opacity: 0.96,
        blending: T.NormalBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    const mainRing = new T.Mesh(mainRingGeo, mainRingMat);
    mainRing.renderOrder = 5;

    const pillarGeo = this.trackGeo(new T.CylinderGeometry(0.22, 0.34, 1.35, 24, 1, true));
    const pillarMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: PREVIEW_PILLAR_COLOR,
        transparent: true,
        opacity: 0.30,
        side: T.DoubleSide,
        blending: T.NormalBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    const pillar = new T.Mesh(pillarGeo, pillarMat);
    pillar.renderOrder = 6;

    const beaconGeo = this.trackGeo(new T.OctahedronGeometry(0.16, 0));
    const beaconMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: PREVIEW_BEACON_COLOR,
        opacity: 1.0,
        blending: T.NormalBlending,
        toneMapped: false,
      }),
    );
    const beacon = new T.Mesh(beaconGeo, beaconMat);
    beacon.renderOrder = 6;

    const beaconOutlineMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: INDICATOR_OUTLINE_COLOR,
        side: T.BackSide,
        blending: T.NormalBlending,
      }),
    );
    const previewBeaconOutline = new T.Mesh(beaconGeo, beaconOutlineMat);
    previewBeaconOutline.scale.setScalar(1.16);
    previewBeaconOutline.renderOrder = 6;
    beacon.add(previewBeaconOutline);

    this.previewGroup.add(mainOutlineRing, mainRing, pillar, beacon);

    // 2 intermediate step rings (e.g. jump source / shortcut takeoff) with black outline backing
    const stepOutlineGeo = this.trackGeo(new T.RingGeometry(0.20, 0.40, 28));
    stepOutlineGeo.rotateX(-Math.PI * 0.5);
    const stepOutlineMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: INDICATOR_OUTLINE_COLOR,
        transparent: true,
        opacity: 0.90,
        blending: T.NormalBlending,
        depthWrite: false,
      }),
    );
    const stepRingGeo = this.trackGeo(new T.RingGeometry(0.24, 0.36, 28));
    stepRingGeo.rotateX(-Math.PI * 0.5);
    const stepRingMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: PREVIEW_STEP_RING_COLOR,
        transparent: true,
        opacity: 0.95,
        blending: T.NormalBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    for (let i = 0; i < 2; i++) {
      const mesh = new T.Mesh(stepRingGeo, stepRingMat);
      mesh.visible = false;
      mesh.renderOrder = 4;
      const outline = new T.Mesh(stepOutlineGeo, stepOutlineMat);
      outline.position.y = -0.003;
      outline.renderOrder = 3;
      mesh.add(outline);
      this.previewStepRings.push(mesh);
      this.previewGroup.add(mesh);
    }

    // 4 high-contrast crimson bump-target warning rings with black outline backing
    const bumpOutlineGeo = this.trackGeo(new T.RingGeometry(0.26, 0.50, 32));
    bumpOutlineGeo.rotateX(-Math.PI * 0.5);
    const bumpRingGeo = this.trackGeo(new T.RingGeometry(0.30, 0.46, 32));
    bumpRingGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < BUMP_RING_POOL_SIZE; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: PREVIEW_BUMP_RING_COLOR,
          transparent: true,
          opacity: 0.96,
          blending: T.NormalBlending,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const mesh = new T.Mesh(bumpRingGeo, mat);
      mesh.visible = false;
      mesh.renderOrder = 6;

      const outlineMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: INDICATOR_OUTLINE_COLOR,
          transparent: true,
          opacity: 0.92,
          blending: T.NormalBlending,
          depthWrite: false,
        }),
      );
      const outline = new T.Mesh(bumpOutlineGeo, outlineMat);
      outline.position.y = -0.003;
      outline.renderOrder = 5;
      mesh.add(outline);

      this.previewBumpRings.push(mesh);
      this.previewBumpRingMats.push(mat);
      this.previewBumpOutlineMats.push(outlineMat);
      this.previewGroup.add(mesh);
    }

    // 12 preview arc orbs tracing jump/shortcut trajectory with BackSide black outline shell
    const orbGeo = this.trackGeo(new T.SphereGeometry(0.085, 10, 8));
    const arcOrbMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: PREVIEW_ARC_ORB_COLOR,
        transparent: true,
        opacity: 0.98,
        blending: T.NormalBlending,
        depthWrite: true,
        toneMapped: false,
      }),
    );
    const arcOrbOutlineMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: INDICATOR_OUTLINE_COLOR,
        side: T.BackSide,
        transparent: true,
        opacity: 0.95,
        blending: T.NormalBlending,
        depthWrite: false,
      }),
    );
    for (let i = 0; i < PREVIEW_ARC_ORB_COUNT; i++) {
      const orb = new T.Mesh(orbGeo, arcOrbMat);
      orb.visible = false;
      orb.renderOrder = 5;
      const orbOutline = new T.Mesh(orbGeo, arcOrbOutlineMat);
      orbOutline.scale.setScalar(1.28);
      orbOutline.renderOrder = 6;
      orb.add(orbOutline);
      this.previewArcOrbs.push(orb);
      this.previewGroup.add(orb);
    }

    return {
      mainOutlineRing,
      mainOutlineMat,
      mainRing,
      mainRingMat,
      pillar,
      pillarMat,
      beacon,
      beaconMat,
      arcOrbMat,
    };
  }

  private buildEffectPools(): void {
    // Shortcut light-trail orbs with crisp black BackSide outline shell
    const orbGeo = this.trackGeo(new T.SphereGeometry(0.11, 10, 8));
    for (let i = 0; i < TRAIL_ORB_COUNT; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: TRAIL_ORB_COLOR,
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

    // Bump impact crimson flash rings with black outline backing
    const flashOutlineGeo = this.trackGeo(new T.RingGeometry(0.20, 0.48, 28));
    flashOutlineGeo.rotateX(-Math.PI * 0.5);
    const flashGeo = this.trackGeo(new T.RingGeometry(0.24, 0.44, 28));
    flashGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < BUMP_RING_POOL_SIZE; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: IMPACT_FLASH_COLOR,
          transparent: true,
          opacity: 0,
          blending: T.NormalBlending,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const mesh = new T.Mesh(flashGeo, mat);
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
      const outline = new T.Mesh(flashOutlineGeo, outlineMat);
      outline.position.y = -0.003;
      outline.renderOrder = 6;
      mesh.add(outline);

      this.scene.add(mesh);
      this.impactFlashes.push({
        mesh,
        mat,
        outlineMat,
        active: false,
        startMs: 0,
        durationMs: 420,
      });
    }

    // Dual expanding center victory celebration rings (NormalBlending + black outline backing)
    const victoryOutlineGeo = this.trackGeo(new T.RingGeometry(0.42, 0.66, 44));
    victoryOutlineGeo.rotateX(-Math.PI * 0.5);
    const victoryMainGeo = this.trackGeo(new T.RingGeometry(0.46, 0.62, 44));
    victoryMainGeo.rotateX(-Math.PI * 0.5);
    const victoryRingHeights = [CENTER_RING_TOP_Y + 0.025, CENTER_RING_TOP_Y + 0.031];
    const victoryRingOrders = [6, 8];

    for (let i = 0; i < 2; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: i === 0 ? TEAM_PALETTES[0].glow : VICTORY_GOLD_RING_COLOR,
          transparent: true,
          opacity: 0,
          blending: T.NormalBlending,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const mesh = new T.Mesh(victoryMainGeo, mat);
      mesh.position.set(0, victoryRingHeights[i], 0);
      mesh.visible = false;
      mesh.renderOrder = victoryRingOrders[i];

      const outlineMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: INDICATOR_OUTLINE_COLOR,
          transparent: true,
          opacity: 0,
          blending: T.NormalBlending,
          depthWrite: false,
        }),
      );
      const outline = new T.Mesh(victoryOutlineGeo, outlineMat);
      outline.position.y = -0.003;
      outline.renderOrder = victoryRingOrders[i] - 1;
      mesh.add(outline);

      this.scene.add(mesh);
      this.victoryRings.push({
        mesh,
        mat,
        outlineMat,
      });
    }
  }

  // ── Snapshot synchronization ───────────────────────────────────────────────

  private setSlotSelectionVisible(slot: PlaneSlot, visible: boolean): void {
    slot.selectOutlineRing.visible = visible;
    slot.selectRing.visible = visible;
  }

  private applySlotSelectionColors(slot: PlaneSlot): void {
    slot.selectRingMat.color.setHex(
      slot.hovered ? SELECT_RING_HOVER_COLOR : SELECT_RING_NORMAL_COLOR,
    );
  }

  private isSlotControlledByMoveAnim(slotKey: number): boolean {
    if (!this.moveAnim.active) return false;
    if (this.moveAnim.slotKey === slotKey) return true;
    for (let i = 0; i < this.moveAnim.pendingBumps.length; i++) {
      const pb = this.moveAnim.pendingBumps[i];
      if (slotKeyOf(pb.victimColorIndex, pb.pieceId) === slotKey) return true;
    }
    for (let i = 0; i < this.moveAnim.activeBumps.length; i++) {
      if (this.moveAnim.activeBumps[i].slotKey === slotKey) return true;
    }
    return false;
  }

  private syncAirplanesFromSnapshot(): void {
    const snap = this.snapshot;
    this.selectableHitTargets.length = 0;

    // Mark all slots hidden first; active seats will reveal theirs
    for (const slot of this.planeSlots) {
      slot.visible = false;
      slot.selectable = false;
      slot.hovered = false;
    }
    if (!snap) return;

    const activeColor = seatColorFor(snap, this.activeSeat);
    const legalPieceIds = new Set<number>();
    if (!this.moveAnim.active && !this.diceAnim.active) {
      for (let i = 0; i < this.legalMoves.length; i++) {
        legalPieceIds.add(this.legalMoves[i].pieceId);
      }
    }

    // Group non-hangar, non-finish pieces by exact board coordinate for clean squadron stacking
    const cellGroups = new Map<string, PlaneSlot[]>();
    const finishGroups: PlaneSlot[][] = [[], [], [], []];

    for (let s = 0; s < snap.seats.length; s++) {
      const seat = snap.seats[s];
      const cIdx = seat.colorIndex;
      for (let i = 0; i < seat.pieces.length; i++) {
        const piece = seat.pieces[i];
        const key = slotKeyOf(cIdx, piece.id);
        const slot = this.planeSlots[key];
        if (!slot) continue;

        slot.visible = true;
        slot.selectable = cIdx === activeColor && legalPieceIds.has(piece.id);
        slot.hovered = slot.selectable && this.hoveredPieceId === piece.id;

        if (slot.selectable) {
          this.selectableHitTargets.push(slot.hitMesh);
        }

        const pt = pieceBoardWorldXZ(cIdx, piece.id, piece.step);
        slot.restX = boardToWorldX(pt.x);
        slot.restY = surfaceYForStep(piece.step);
        slot.restZ = boardToWorldZ(pt.z);
        slot.restYaw = stepDirectionYaw(cIdx, piece.id, piece.step);
        slot.restScale = 1;

        if (piece.step === LUDO_FINISH_STEP) {
          finishGroups[cIdx].push(slot);
        } else if (piece.step !== LUDO_STEP_HANGAR) {
          const cellKey = `${Math.round(pt.x * 100)},${Math.round(pt.z * 100)}`;
          let list = cellGroups.get(cellKey);
          if (!list) {
            list = [];
            cellGroups.set(cellKey, list);
          }
          list.push(slot);
        }
      }
    }

    // Apply compact non-overlapping squadron offsets for stacked tiles
    for (const list of cellGroups.values()) {
      const n = Math.min(4, list.length);
      if (n <= 1) continue;
      const offsets = STACK_OFFSETS[n - 1];
      const sc = STACK_SCALES[n - 1];
      for (let i = 0; i < list.length; i++) {
        const off = offsets[i % offsets.length];
        list[i].restX += off[0];
        list[i].restZ += off[1];
        list[i].restScale = sc;
      }
    }

    // Apply tidy arrived formation inside each color's wide center finish arrowhead
    for (let c = 0; c < 4; c++) {
      const list = finishGroups[c];
      for (let i = 0; i < list.length; i++) {
        const off = finishParkOffsetFor(c as LudoColorIndex, i);
        list[i].restX += off[0];
        list[i].restZ += off[1];
        list[i].restScale = 0.68;
      }
    }

    // Commit transforms for all slots not currently driven by moveAnim / openingAnim / victoryAnim
    for (let k = 0; k < this.planeSlots.length; k++) {
      const slot = this.planeSlots[k];
      if (this.isSlotControlledByMoveAnim(k)) {
        this.setSlotSelectionVisible(slot, false);
        continue;
      }

      if (!slot.visible) {
        slot.root.visible = false;
        this.setSlotSelectionVisible(slot, false);
        continue;
      }

      if (this.openingAnim.active) {
        this.setSlotSelectionVisible(slot, false);
        continue;
      }

      if (this.victoryAnim.active && slot.colorIndex === this.victoryAnim.winnerColorIndex) {
        this.setSlotSelectionVisible(slot, false);
        continue;
      }

      slot.root.visible = true;
      slot.root.position.set(slot.restX, slot.restY, slot.restZ);
      slot.body.position.y = slot.hovered ? 0.24 : slot.selectable ? 0.12 : 0;
      slot.body.rotation.set(0, slot.restYaw, 0);
      const scale = slot.hovered ? Math.max(1.12, slot.restScale * 1.18) : slot.restScale;
      slot.body.scale.setScalar(scale);
      slot.shadow.scale.setScalar(slot.hovered ? 0.84 : slot.restScale);
      this.setSlotSelectionVisible(slot, slot.selectable);
      if (slot.selectable) {
        this.applySlotSelectionColors(slot);
      }
    }
  }

  private syncLandingPreview(): void {
    if (
      !this.snapshot ||
      this.hoveredPieceId === null ||
      this.moveAnim.active ||
      this.diceAnim.active
    ) {
      this.previewGroup.visible = false;
      this.previewVisible = false;
      return;
    }

    const move = this.legalMoves.find((m) => m.pieceId === this.hoveredPieceId);
    if (!move) {
      this.previewGroup.visible = false;
      this.previewVisible = false;
      return;
    }

    const activeColor = seatColorFor(this.snapshot, this.activeSeat);
    const finalPt = pieceBoardWorldXZ(activeColor, move.pieceId, move.finalStep);
    const fx = boardToWorldX(finalPt.x);
    const fy = surfaceYForStep(move.finalStep);
    const fz = boardToWorldZ(finalPt.z);

    this.previewTargetY = fy;
    this.previewMainOutlineRing.position.set(fx, fy + 0.021, fz);
    this.previewMainRing.position.set(fx, fy + 0.024, fz);
    this.previewMainRingMat.color.setHex(PREVIEW_MAIN_RING_COLOR);
    this.previewPillar.position.set(fx, fy + 0.68, fz);
    this.previewPillarMat.color.setHex(PREVIEW_PILLAR_COLOR);
    this.previewBeacon.position.set(fx, fy + 1.18, fz);
    this.previewBeaconMat.color.setHex(PREVIEW_BEACON_COLOR);

    // Hide optional intermediate rings & arc orbs first
    for (const r of this.previewStepRings) r.visible = false;
    for (const r of this.previewBumpRings) r.visible = false;
    for (const o of this.previewArcOrbs) o.visible = false;

    // Show intermediate waypoint rings & dashed arc if jump or shortcut occurs
    const landStep = move.walkPath.length > 0 ? move.walkPath[move.walkPath.length - 1] : move.fromStep;
    let stepRingIdx = 0;
    let arcFromStep: number | null = null;
    let arcToStep: number | null = null;

    if (move.jumpToStep !== undefined) {
      const p1 = pieceBoardWorldXZ(activeColor, move.pieceId, landStep);
      const r1 = this.previewStepRings[stepRingIdx++];
      if (r1) {
        r1.visible = true;
        r1.position.set(boardToWorldX(p1.x), surfaceYForStep(landStep) + 0.022, boardToWorldZ(p1.z));
      }
      arcFromStep = landStep;
      arcToStep = move.jumpToStep;
    }
    if (move.shortcutToStep !== undefined) {
      const scStart = move.jumpToStep !== undefined ? move.jumpToStep : landStep;
      const p2 = pieceBoardWorldXZ(activeColor, move.pieceId, scStart);
      const r2 = this.previewStepRings[stepRingIdx++];
      if (r2) {
        r2.visible = true;
        r2.position.set(boardToWorldX(p2.x), surfaceYForStep(scStart) + 0.022, boardToWorldZ(p2.z));
      }
      arcFromStep = scStart;
      arcToStep = move.shortcutToStep;
    }

    if (arcFromStep !== null && arcToStep !== null) {
      const pa = pieceBoardWorldXZ(activeColor, move.pieceId, arcFromStep);
      const pb = pieceBoardWorldXZ(activeColor, move.pieceId, arcToStep);
      const ax = boardToWorldX(pa.x);
      const az = boardToWorldZ(pa.z);
      const bx = boardToWorldX(pb.x);
      const bz = boardToWorldZ(pb.z);
      const isShortcut =
        move.shortcutToStep !== undefined &&
        arcFromStep === LUDO_SHORTCUT_START_STEP &&
        arcToStep === LUDO_SHORTCUT_END_STEP;
      const peak = isShortcut || move.shortcutToStep !== undefined ? 2.15 : 1.25;
      this.previewArcOrbMat.color.setHex(PREVIEW_ARC_ORB_COLOR);

      for (let i = 0; i < PREVIEW_ARC_ORB_COUNT; i++) {
        const u = (i + 1) / (PREVIEW_ARC_ORB_COUNT + 1);
        const orb = this.previewArcOrbs[i];
        orb.visible = true;
        orb.position.set(
          ax + (bx - ax) * u,
          TILE_TOP_Y + 0.14 + 4 * u * (1 - u) * peak,
          az + (bz - az) * u,
        );
      }
    }

    // Crimson target rings for bumped enemies
    for (let i = 0; i < Math.min(move.bumpedTargets.length, this.previewBumpRings.length); i++) {
      const b = move.bumpedTargets[i];
      const victimColor = b.viaShortcut
        ? oppositeColorIndex(activeColor)
        : seatColorFor(this.snapshot, b.seat);
      const bPt = b.viaShortcut
        ? pieceBoardWorldXZ(victimColor, b.pieceId, LUDO_SHORTCUT_CROSS_STEP)
        : pieceBoardWorldXZ(activeColor, 0, Math.min(LUDO_HOME_ENTRANCE_STEP, b.atStep));
      const bY = b.viaShortcut
        ? surfaceYForStep(LUDO_SHORTCUT_CROSS_STEP)
        : surfaceYForStep(b.atStep);
      const ring = this.previewBumpRings[i];
      ring.visible = true;
      ring.position.set(boardToWorldX(bPt.x), bY + 0.032, boardToWorldZ(bPt.z));
    }

    this.previewGroup.visible = true;
    this.previewVisible = true;
  }

  // ── Animation steppers ─────────────────────────────────────────────────────

  private applyDiceRestTransform(face: number): void {
    setFaceUpQuaternion(face, this.diceRestYaw, this.tmpQuatA, this.tmpQuatB);
    this.diceBody.quaternion.copy(this.tmpQuatA);
    this.diceGroup.position.set(0, DIE_REST_Y, 0);
    this.diceShadow.position.set(0, CENTER_RING_TOP_Y + 0.008, 0);
    this.diceShadow.scale.setScalar(1.0);
  }

  private stepDiceRollAnim(now: number): void {
    const anim = this.diceAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);
    const t = clamp(elapsed / anim.durationMs, 0, 1);

    // Horizontal glide from launch offset into center resting ring
    const moveT = clamp(t / 0.84, 0, 1);
    const easeMove = 1 - (1 - moveT) * (1 - moveT);
    const x = anim.startX * (1 - easeMove);
    const z = anim.startZ * (1 - easeMove);

    // 3-bounce vertical parabola profile
    let lift = 0;
    if (t < 0.56) {
      const u = t / 0.56;
      lift = 4 * u * (1 - u) * 3.85;
    } else if (t < 0.80) {
      const u = (t - 0.56) / 0.24;
      lift = 4 * u * (1 - u) * 1.25;
    } else if (t < 0.93) {
      const u = (t - 0.80) / 0.13;
      lift = 4 * u * (1 - u) * 0.28;
    } else {
      lift = 0;
    }

    this.diceGroup.position.set(x, DIE_REST_Y + lift, z);
    this.diceShadow.position.set(x, CENTER_RING_TOP_Y + 0.008, z);
    this.diceShadow.scale.setScalar(clamp(1 - lift * 0.11, 0.45, 1.0));

    // Rapid tumbling early, smoothly locking onto exact target face quaternion on final bounce
    const spinEase = 1 - Math.pow(1 - t, 2.2);
    this.tmpQuatA.setFromAxisAngle(anim.spinAxis, anim.spinRadians * spinEase);
    this.tmpQuatB.multiplyQuaternions(this.tmpQuatA, anim.startQuat);

    if (t < 0.62) {
      this.diceBody.quaternion.copy(this.tmpQuatB);
    } else {
      const settleT = clamp((t - 0.62) / 0.34, 0, 1);
      const smooth = settleT * settleT * (3 - 2 * settleT);
      this.diceBody.quaternion.copy(this.tmpQuatB).slerp(anim.endQuat, smooth);
    }

    // Trigger touchdown halo pulse on second bounce contact
    if (!anim.impactFired && t >= 0.80) {
      anim.impactFired = true;
      this.dicePulseStartMs = now;
      this.dicePulseMat.color.setHex(DICE_PULSE_RING_COLOR);
      this.dicePulseOutlineRing.position.set(0, CENTER_RING_TOP_Y + 0.017, 0);
      this.dicePulseOutlineRing.visible = true;
      this.dicePulseRing.position.set(0, CENTER_RING_TOP_Y + 0.020, 0);
      this.dicePulseRing.visible = true;
    }

    if (t >= 1) {
      anim.active = false;
      this.applyDiceRestTransform(anim.targetFace);
      this.syncAirplanesFromSnapshot();
      this.syncLandingPreview();
    }
  }

  private stepMoveAnim(now: number): void {
    const anim = this.moveAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);

    const slot = this.planeSlots[anim.slotKey];
    const segs = anim.segments;

    // 1. Trigger sounds & bump knockbacks whose timestamp has arrived (late frames catch up)
    this.fireMoveStartSfx(elapsed);
    let lastImpactMs = -1;
    for (let i = 0; i < anim.pendingBumps.length; i++) {
      const pb = anim.pendingBumps[i];
      if (!pb.triggered && elapsed >= pb.triggerAtMs) {
        pb.triggered = true;
        const vKey = slotKeyOf(pb.victimColorIndex, pb.pieceId);
        anim.activeBumps.push({
          slotKey: vKey,
          startMs: pb.triggerAtMs,
          durationMs: Math.round(BUMP_FLIGHT_MS / anim.speedMultiplier),
          fromX: pb.fromX,
          fromY: pb.fromY,
          fromZ: pb.fromZ,
          fromYaw: pb.fromYaw,
          fromScale: pb.fromScale,
          toX: pb.toX,
          toY: pb.toY,
          toZ: pb.toZ,
          spinDir: (pb.pieceId % 2 === 0 ? 1 : -1),
        });
        this.spawnImpactFlash(pb.hitX, pb.hitY + 0.04, pb.hitZ, now);
        // Planes hit at the same instant share one shake & one sound
        if (pb.triggerAtMs !== lastImpactMs) {
          lastImpactMs = pb.triggerAtMs;
          this.triggerCameraShake(now, Math.round(320 / anim.speedMultiplier));
          anim.onSfx?.('bump');
        }
      }
    }
    const lastSeg = segs[segs.length - 1];
    if (!anim.arriveSfxFired && lastSeg?.kind === 'arrival' && elapsed >= lastSeg.endMs) {
      anim.arriveSfxFired = true;
      anim.onSfx?.('arrive');
    }
    // A sound callback may have cleared the match
    if (!anim.active) return;

    // 2. Update moving airplane along its active segment
    let segIndex = segs.length - 1;
    for (let i = 0; i < segs.length; i++) {
      if (elapsed <= segs[i].endMs) {
        segIndex = i;
        break;
      }
    }
    let showShortcutTrail = false;
    if (slot && segs.length > 0) {
      this.resolveMoveEndPose(slot);
      const seg = segs[segIndex];
      const segT = clamp((elapsed - seg.startMs) / seg.durationMs, 0, 1);

      slot.root.visible = true;
      this.setSlotSelectionVisible(slot, false);
      if (seg.kind === 'cue') {
        this.applyMoveCuePose(slot, segIndex, segT);
      } else if (seg.kind === 'hold') {
        slot.root.position.set(seg.fromX, seg.fromY, seg.fromZ);
        slot.body.position.y = 0;
        slot.body.rotation.set(0, seg.yaw, 0);
        slot.body.scale.setScalar(1);
        slot.shadow.scale.setScalar(1);
        slot.propeller.rotation.z += 0.16;
      } else {
        showShortcutTrail = this.applyMoveFlightPose(slot, segIndex, segT);
      }
    }

    if (!showShortcutTrail) {
      this.hideTrailOrbs();
    }

    // 3. Update knocked-back enemy knockback flights
    for (let i = 0; i < anim.activeBumps.length; i++) {
      const bf = anim.activeBumps[i];
      const vSlot = this.planeSlots[bf.slotKey];
      if (!vSlot) continue;
      const bt = clamp((elapsed - bf.startMs) / bf.durationMs, 0, 1);
      const bArc = 4 * bt * (1 - bt) * BUMP_FLIGHT_ARC;
      const bScale = lerp(bf.fromScale, vSlot.restScale, bt);

      vSlot.root.visible = true;
      this.setSlotSelectionVisible(vSlot, false);
      vSlot.root.position.set(
        lerp(bf.fromX, bf.toX, bt),
        lerp(bf.fromY, bf.toY, bt),
        lerp(bf.fromZ, bf.toZ, bt),
      );
      vSlot.body.position.y = bArc;
      vSlot.body.rotation.set(
        Math.sin(bt * Math.PI * 3) * 0.45,
        bf.fromYaw + angleDelta(bf.fromYaw, vSlot.restYaw) * bt + bf.spinDir * bt * Math.PI * 6,
        Math.sin(bt * Math.PI * 4) * 0.55,
      );
      vSlot.body.scale.setScalar(bScale);
      vSlot.shadow.scale.setScalar(clamp(1 - bArc * 0.18, 0.32, 1.0) * bScale);
    }

    // 4. Aim the close-up camera at this frame's action
    this.updateMoveFocus(elapsed, segIndex);

    // 5. Finish animation and settle cleanly onto current snapshot layout
    if (elapsed >= anim.totalMs) {
      anim.active = false;
      anim.segments = [];
      anim.pendingBumps = [];
      anim.activeBumps = [];
      anim.onSfx = null;
      this.releaseFocusCamera(now, anim.speedMultiplier);
      this.hideTrailOrbs();
      this.syncAirplanesFromSnapshot();
      this.syncLandingPreview();
    }
  }

  private fireMoveStartSfx(elapsed: number): void {
    const anim = this.moveAnim;
    const segs = anim.segments;
    while (anim.sfxCursor < segs.length && elapsed >= segs[anim.sfxCursor].startMs) {
      const kind = segs[anim.sfxCursor].kind;
      anim.sfxCursor++;
      if (kind === 'walk') {
        // One sound for the whole walk
        if (!anim.stepSfxFired) {
          anim.stepSfxFired = true;
          anim.onSfx?.('step');
        }
      } else if (kind === 'takeoff' || kind === 'jump' || kind === 'shortcut') {
        anim.onSfx?.(kind);
      }
    }
  }

  /** Lands the last flight on the plane's final parking pose once the post-move snapshot is in. */
  private resolveMoveEndPose(slot: PlaneSlot): void {
    const anim = this.moveAnim;
    const last = anim.segments[anim.segments.length - 1];
    anim.endX = last.toX;
    anim.endZ = last.toZ;
    anim.endYaw = last.yaw;
    anim.endScale = 1;
    const snap = this.snapshot;
    if (!snap) return;
    for (let s = 0; s < snap.seats.length; s++) {
      const seat = snap.seats[s];
      if (seat.colorIndex !== anim.colorIndex) continue;
      for (let i = 0; i < seat.pieces.length; i++) {
        const piece = seat.pieces[i];
        if (piece.id !== anim.pieceId || piece.step !== anim.finalStep) continue;
        anim.endX = slot.restX;
        anim.endZ = slot.restZ;
        anim.endYaw = slot.restYaw;
        anim.endScale = slot.restScale;
        return;
      }
    }
  }

  /** Wind-up before a close-up action: press down, spring back, nose up into the flight's first pose. */
  private applyMoveCuePose(slot: PlaneSlot, segIndex: number, segT: number): void {
    const anim = this.moveAnim;
    const seg = anim.segments[segIndex];
    const flight = anim.segments[segIndex + 1];
    const scale = segIndex === 0 ? anim.startScale : 1;
    const lift = segIndex === 0 ? anim.startLift * (1 - smooth01(segT / 0.5)) : 0;
    const pitch = -flightPitchAmp(flight.kind) * smooth01(segT);
    const yaw = seg.yaw + angleDelta(seg.yaw, flight.yaw) * smooth01(segT / 0.7);
    const press =
      segT < 0.6
        ? Math.sin((segT / 0.6) * Math.PI)
        : -0.45 * Math.sin(((segT - 0.6) / 0.4) * Math.PI);
    const wide = scale * (1 + press * 0.05);

    slot.root.position.set(seg.fromX, seg.fromY, seg.fromZ);
    slot.body.position.y = Math.max(lift, tailClearance(pitch) * scale);
    slot.body.rotation.set(pitch, yaw, 0);
    slot.body.scale.set(wide, scale * (1 - press * 0.13), wide);
    slot.shadow.scale.setScalar(scale);
    slot.propeller.rotation.z += 0.52 + segT * 0.7;
  }

  /** Poses the plane along a flight segment; returns whether the shortcut light trail is showing. */
  private applyMoveFlightPose(slot: PlaneSlot, segIndex: number, segT: number): boolean {
    const anim = this.moveAnim;
    const segs = anim.segments;
    const seg = segs[segIndex];
    const isLast = segIndex === segs.length - 1;
    const isFirst = segIndex === 0 || (segIndex === 1 && segs[0].kind === 'cue');
    const toX = isLast ? anim.endX : seg.toX;
    const toZ = isLast ? anim.endZ : seg.toZ;

    const u = flightProgress(seg.kind, segT);
    let px = lerp(seg.fromX, toX, u);
    let pz = lerp(seg.fromZ, toZ, u);
    const baseY = lerp(seg.fromY, seg.toY, u);
    const arc = 4 * segT * (1 - segT) * seg.arcHeight;
    const scale = lerp(isFirst ? anim.startScale : 1, isLast ? anim.endScale : 1, u);

    let yaw = seg.yaw;
    let pitch = -(1 - 2 * segT) * flightPitchAmp(seg.kind);
    let roll = 0;
    let trail = false;

    if (seg.kind === 'jump') {
      roll = Math.sin(segT * Math.PI) * 0.22;
    } else if (seg.kind === 'shortcut') {
      roll = Math.sin(segT * Math.PI * 2) * 0.34;
      trail = segT > 0.03 && segT < 0.97;
      if (trail) {
        this.updateShortcutTrail(seg, segT, toX, toZ);
      }
    } else if (seg.kind === 'arrival') {
      const spiralRadius = (1 - segT) * 0.44 * Math.sin(segT * Math.PI);
      const spiralAngle = segT * Math.PI * 2;
      px += Math.cos(spiralAngle) * spiralRadius;
      pz += Math.sin(spiralAngle) * spiralRadius;
      yaw += spiralAngle;
      roll = Math.sin(segT * Math.PI) * 0.38;
    }

    // Level out on touchdown unless another walking hop follows immediately
    if (isLast || segs[segIndex + 1].kind !== 'walk') {
      pitch *= 1 - smooth01((segT - 0.7) / 0.3);
    }
    if (isLast) {
      yaw += angleDelta(seg.yaw, anim.endYaw) * smooth01((segT - 0.5) / 0.5);
    }
    const lift = segIndex === 0 ? anim.startLift * (1 - segT) * (1 - segT) : 0;

    slot.root.position.set(px, baseY, pz);
    slot.body.position.y = Math.max(arc + lift, tailClearance(pitch) * scale);
    slot.body.rotation.set(pitch, yaw, roll);
    slot.body.scale.setScalar(scale * (1 + Math.min(0.18, arc * 0.06)));
    slot.shadow.scale.setScalar(clamp(1 - arc * 0.16, 0.35, 1.0) * scale);
    slot.propeller.rotation.z += segT < 1 ? 0.52 : 0.16;
    return trail;
  }

  /** Chooses the close-up framing for the current moment; plain walking hops stay on the overview. */
  private updateMoveFocus(elapsed: number, segIndex: number): void {
    const anim = this.moveAnim;
    const segs = anim.segments;
    const seg = segs[segIndex];
    if (!seg) return;

    if (seg.kind === 'hold') {
      this.focusOnBumpedPlanes(elapsed, segIndex - 1);
      return;
    }
    const lastIndex = segs.length - 1;
    if (segIndex === lastIndex && seg.bumpsOnLanding && elapsed >= seg.endMs) {
      this.focusOnBumpedPlanes(elapsed, segIndex);
      return;
    }

    const flightIndex = seg.kind === 'cue' ? segIndex + 1 : segIndex;
    const flight = segs[flightIndex];
    if (flight.kind === 'walk' && !flight.bumpsOnLanding) return;

    // Aim half the tracking lag ahead so fast flights stay near the frame center
    const aheadMs = (FOCUS_TRACK_LAG_MS * 0.5) / anim.speedMultiplier;
    const t = clamp((elapsed + aheadMs - flight.startMs) / flight.durationMs, 0, 1);
    const u = flightProgress(flight.kind, t);
    let tx = lerp(flight.fromX, flightIndex === lastIndex ? anim.endX : flight.toX, u);
    let tz = lerp(flight.fromZ, flightIndex === lastIndex ? anim.endZ : flight.toZ, u);
    const arc = 4 * t * (1 - t) * flight.arcHeight;
    const ty = lerp(flight.fromY, flight.toY, u) + 0.35 + Math.min(arc * 0.6, 1.9);

    let distance = 4.8;
    let pitchDeg = FOCUS_PITCH_DEG;
    let azimuthRad = 0;
    let orbitAmpRad = FOCUS_ORBIT_RAD;
    if (flight.kind === 'walk') {
      // Frame attacker & victims together
      let count = 0;
      let vx = 0;
      let vz = 0;
      for (let i = 0; i < anim.pendingBumps.length; i++) {
        const pb = anim.pendingBumps[i];
        if (pb.viaShortcut || pb.segIndex !== flightIndex) continue;
        vx += pb.fromX;
        vz += pb.fromZ;
        count++;
      }
      if (count > 0) {
        tx = (tx + vx / count) * 0.5;
        tz = (tz + vz / count) * 0.5;
      }
      distance = 5.0;
      orbitAmpRad = 0;
    } else if (flight.kind === 'jump') {
      distance = 5.2;
    } else if (flight.kind === 'shortcut') {
      distance = lerp(5.4, 7.0, t);
    } else if (flight.kind === 'arrival' && anim.colorIndex === 2) {
      pitchDeg = BLUE_ARRIVAL_PITCH_DEG;
      azimuthRad = anim.endX >= 0 ? BLUE_ARRIVAL_AZIMUTH_RAD : -BLUE_ARRIVAL_AZIMUTH_RAD;
    }

    this.requestFocusCamera(
      tx,
      ty,
      tz,
      distance,
      pitchDeg,
      azimuthRad,
      orbitAmpRad,
      anim.speedMultiplier,
    );
  }

  /** Frames the impact tile and the planes knocked back from it, widening as they fly home. */
  private focusOnBumpedPlanes(elapsed: number, flightIndex: number): void {
    const anim = this.moveAnim;
    const speed = anim.speedMultiplier;
    const durMs = Math.round(BUMP_FLIGHT_MS / speed);
    // The flight is linear, so leading by the full tracking lag cancels it
    const aheadMs = FOCUS_TRACK_LAG_MS / speed;
    let count = 0;
    let vx = 0;
    let vy = 0;
    let vz = 0;
    let hitX = 0;
    let hitZ = 0;
    let arc = 0;
    for (let i = 0; i < anim.pendingBumps.length; i++) {
      const pb = anim.pendingBumps[i];
      if (pb.viaShortcut || pb.segIndex !== flightIndex) continue;
      const t = clamp((elapsed + aheadMs - pb.triggerAtMs) / durMs, 0, 1);
      vx += lerp(pb.fromX, pb.toX, t);
      vy += lerp(pb.fromY, pb.toY, t);
      vz += lerp(pb.fromZ, pb.toZ, t);
      arc = 4 * t * (1 - t) * BUMP_FLIGHT_ARC;
      hitX = pb.hitX;
      hitZ = pb.hitZ;
      count++;
    }
    if (count === 0) return;
    vx /= count;
    vy /= count;
    vz /= count;

    const distance = clamp(5.4 + Math.hypot(vx - hitX, vz - hitZ) * 0.72, 5.8, 12.8);
    // Aim midway to the impact tile, but never so far that the flying planes leave the frame
    const viewDist = distance * (this.isPortraitViewport() ? FOCUS_PORTRAIT_MUL : 1);
    const halfWidth =
      Math.tan(T.MathUtils.degToRad(FOCUS_FOV_DEG * 0.5)) * this.baseCamera.aspect * viewDist;
    const maxX = halfWidth * 0.45;
    const maxNear = viewDist * 0.14;
    const maxFar = viewDist * 0.35;
    this.requestFocusCamera(
      vx + clamp((hitX - vx) * 0.5, -maxX, maxX),
      vy + 0.35 + Math.min(arc * 0.6, 1.9),
      vz + clamp((hitZ - vz) * 0.5, -maxNear, maxFar),
      distance,
      FOCUS_PITCH_DEG,
      0,
      0,
      speed,
    );
  }

  private updateShortcutTrail(seg: MoveSegment, segT: number, toX: number, toZ: number): void {
    const dx = toX - seg.fromX;
    const dz = toZ - seg.fromZ;
    for (let i = 0; i < TRAIL_ORB_COUNT; i++) {
      const lagT = segT - (i + 1) * 0.042;
      const orb = this.trailOrbs[i];
      const mat = this.trailOrbMats[i];
      const outlineMat = this.trailOrbOutlineMats[i];
      if (lagT <= 0.01) {
        orb.visible = false;
        continue;
      }
      const smoothU = lagT * lagT * (3 - 2 * lagT);
      const lx = seg.fromX + dx * smoothU;
      const lz = seg.fromZ + dz * smoothU;
      const ly = seg.fromY + (seg.toY - seg.fromY) * smoothU + 4 * lagT * (1 - lagT) * seg.arcHeight + 0.14;
      const fade = 1 - i / TRAIL_ORB_COUNT;
      orb.visible = true;
      orb.position.set(lx, ly, lz);
      orb.scale.setScalar(0.55 + fade * 0.75);
      mat.color.setHex(TRAIL_ORB_COLOR);
      mat.opacity = 0.94 * fade;
      outlineMat.opacity = 0.90 * fade;
    }
  }

  private hideTrailOrbs(): void {
    for (let i = 0; i < this.trailOrbs.length; i++) {
      this.trailOrbs[i].visible = false;
    }
  }

  private spawnImpactFlash(x: number, y: number, z: number, now: number): void {
    for (let i = 0; i < this.impactFlashes.length; i++) {
      const f = this.impactFlashes[i];
      if (!f.active) {
        f.active = true;
        f.startMs = now;
        f.mesh.visible = true;
        f.mesh.position.set(x, y, z);
        f.mesh.scale.setScalar(0.6);
        f.mat.opacity = 0.96;
        f.outlineMat.opacity = 0.90;
        return;
      }
    }
  }

  private hideVictoryRings(): void {
    for (let i = 0; i < this.victoryRings.length; i++) {
      const ring = this.victoryRings[i];
      ring.mesh.visible = false;
      ring.mat.opacity = 0;
      ring.outlineMat.opacity = 0;
    }
  }

  private updateVictoryRing(
    index: number,
    elapsed: number,
    startMs: number,
    endMs: number,
  ): void {
    const ring = this.victoryRings[index];
    if (!ring) return;
    if (elapsed < startMs || elapsed >= endMs) {
      ring.mesh.visible = false;
      return;
    }
    const dur = Math.max(1, endMs - startMs);
    const t = clamp((elapsed - startMs) / dur, 0, 1);
    const eased = 1 - (1 - t) * (1 - t);
    const scale = 0.65 + eased * 2.0;
    const fade = Math.pow(1 - t, 1.15);
    ring.mesh.visible = true;
    ring.mesh.scale.setScalar(scale);
    ring.mat.opacity = 0.94 * fade;
    ring.outlineMat.opacity = 0.88 * fade;
  }

  private triggerOpeningDicePulse(now: number): void {
    this.dicePulseStartMs = now;
    this.dicePulseMat.color.setHex(DICE_PULSE_RING_COLOR);
    this.dicePulseOutlineRing.position.set(0, CENTER_RING_TOP_Y + 0.017, 0);
    this.dicePulseOutlineRing.scale.setScalar(0.85);
    this.dicePulseOutlineMat.opacity = 0.88;
    this.dicePulseOutlineRing.visible = true;
    this.dicePulseRing.position.set(0, CENTER_RING_TOP_Y + 0.020, 0);
    this.dicePulseRing.scale.setScalar(0.85);
    this.dicePulseMat.opacity = 0.94;
    this.dicePulseRing.visible = true;
  }

  private applyOpeningFrame(elapsed: number, now: number, animated: boolean): void {
    const anim = this.openingAnim;
    const waves = anim.waveColors;

    // 1. Staggered wave drop-in for each visible airplane onto its hangar pad
    for (let w = 0; w < waves.length; w++) {
      const cIdx = waves[w];
      for (let p = 0; p < PIECES_PER_COLOR; p++) {
        const key = slotKeyOf(cIdx, p);
        const slot = this.planeSlots[key];
        if (!slot || !slot.visible || this.isSlotControlledByMoveAnim(key)) continue;

        this.setSlotSelectionVisible(slot, false);
        const planeStartMs = w * anim.waveIntervalMs + p * anim.pieceIntervalMs;
        if (elapsed < planeStartMs) {
          slot.root.visible = false;
          continue;
        }

        const t = clamp((elapsed - planeStartMs) / anim.planeDropMs, 0, 1);
        let yOff = 0;
        let pitch = 0;
        if (t < 0.78) {
          const u = t / 0.78;
          const ease = 1 - Math.pow(1 - u, 2.3);
          yOff = 1.95 * (1 - ease);
          pitch = (1 - u) * 0.16;
        } else if (t < 1) {
          const u = (t - 0.78) / 0.22;
          yOff = 4 * u * (1 - u) * 0.14;
        }

        const heightNorm = clamp(yOff / 1.95, 0, 1);
        const shadowScale = 0.38 + (slot.restScale - 0.38) * (1 - heightNorm);
        const scaleIn = 0.76 + 0.24 * clamp(t / 0.16, 0, 1);

        slot.root.visible = true;
        slot.root.position.set(slot.restX, slot.restY, slot.restZ);
        slot.body.position.y = yOff;
        slot.body.rotation.set(pitch, slot.restYaw, 0);
        slot.body.scale.setScalar(slot.restScale * scaleIn);
        slot.shadow.scale.setScalar(shadowScale);

        if (animated) {
          const spinProgress = 1 - Math.pow(1 - t, 3);
          slot.propeller.rotation.z = (p * 0.8 + spinProgress * Math.PI * 5) % (Math.PI * 2);
        }
      }
    }

    // 2. Center wood dice drop-in with single crisp bounce & touchdown golden ring pulse
    if (this.diceAnim.active) {
      this.diceGroup.visible = true;
      this.diceShadow.visible = true;
      return;
    }

    this.diceHaloOutlineRing.visible = false;
    this.diceHaloRing.visible = false;

    if (elapsed < anim.diceDelayMs) {
      this.diceGroup.visible = false;
      this.diceShadow.visible = false;
      return;
    }

    const dt = clamp((elapsed - anim.diceDelayMs) / anim.diceDropMs, 0, 1);
    let lift = 0;
    if (dt < 0.66) {
      const u = dt / 0.66;
      lift = 2.3 * (1 - u * u);
    } else if (dt < 1) {
      const u = (dt - 0.66) / 0.34;
      lift = 4 * u * (1 - u) * 0.42;
    }

    const settleYaw = this.diceRestYaw + Math.pow(1 - dt, 2.2) * 1.15;
    setFaceUpQuaternion(this.lastDiceFace, settleYaw, this.tmpQuatA, this.tmpQuatB);
    this.diceBody.quaternion.copy(this.tmpQuatA);
    this.diceGroup.visible = true;
    this.diceGroup.position.set(0, DIE_REST_Y + lift, 0);
    this.diceShadow.visible = true;
    this.diceShadow.position.set(0, CENTER_RING_TOP_Y + 0.008, 0);
    this.diceShadow.scale.setScalar(clamp(1 - lift * 0.26, 0.38, 1.0));

    if (!anim.dicePulseFired && dt >= 0.66 && now >= 0) {
      anim.dicePulseFired = true;
      this.triggerOpeningDicePulse(now);
    }
  }

  private stepOpeningAnim(now: number, animated: boolean): void {
    const anim = this.openingAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);

    if (elapsed >= anim.totalMs) {
      if (!anim.dicePulseFired && !this.diceAnim.active) {
        anim.dicePulseFired = true;
        this.triggerOpeningDicePulse(now);
      }
      this.stopOpeningAnimation();
      return;
    }

    this.applyOpeningFrame(elapsed, now, animated);
  }

  private applyVictoryFrame(elapsed: number, animated: boolean): void {
    const anim = this.victoryAnim;

    // 1. Dual expanding high-contrast victory ripples from center brass dice ring
    this.updateVictoryRing(0, elapsed, anim.ring1StartMs, anim.ring1EndMs);
    this.updateVictoryRing(1, elapsed, anim.ring2StartMs, anim.ring2EndMs);

    // 2. Champion squadron cheerful celebratory bob & propeller spin inside finish arrowhead
    const burstWindowMs = 1100;
    const clampedBurst = Math.min(elapsed, burstWindowMs);
    const burstIntegral = clampedBurst - (clampedBurst * clampedBurst) / (2 * burstWindowMs);
    const burstEnergy = clamp(1 - elapsed / burstWindowMs, 0, 1);

    const bobIntegral = 0.0058 * elapsed + 0.0036 * burstIntegral;
    const propIntegral = 0.022 * elapsed + 0.020 * burstIntegral;

    for (let p = 0; p < PIECES_PER_COLOR; p++) {
      const key = slotKeyOf(anim.winnerColorIndex, p);
      const slot = this.planeSlots[key];
      if (!slot || !slot.visible || this.isSlotControlledByMoveAnim(key)) continue;

      slot.root.visible = true;
      this.setSlotSelectionVisible(slot, false);
      slot.root.position.set(slot.restX, slot.restY, slot.restZ);

      if (animated) {
        const phase = bobIntegral + p * 1.15;
        const wave = 0.5 + 0.5 * Math.sin(phase);
        const yOff = 0.14 + (0.14 + 0.04 * burstEnergy) * wave;
        const roll = Math.sin(phase * 0.85 + p * 0.6) * (0.09 + 0.05 * burstEnergy);
        const pitch = -0.05 - 0.04 * wave;
        slot.body.position.y = yOff;
        slot.body.rotation.set(pitch, slot.restYaw, roll);
        slot.body.scale.setScalar(slot.restScale * (1.06 + 0.04 * wave));
        slot.shadow.scale.setScalar(
          clamp(slot.restScale * (1 - yOff * 0.45), 0.38, slot.restScale),
        );
        slot.propeller.rotation.z = (p * 0.7 + propIntegral) % (Math.PI * 2);
      } else {
        slot.body.position.y = 0.16;
        slot.body.rotation.set(-0.04, slot.restYaw, 0);
        slot.body.scale.setScalar(slot.restScale * 1.06);
        slot.shadow.scale.setScalar(clamp(slot.restScale * 0.90, 0.38, slot.restScale));
      }
    }
  }

  private stepVictoryAnim(now: number, animated: boolean): void {
    const anim = this.victoryAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);
    this.applyVictoryFrame(elapsed, animated);
    // Pulse rate 0 still plays both rings; the frame at ring2EndMs hides the last one
    anim.settled = !animated && elapsed >= anim.ring2EndMs;
  }

  private stepIdleVisuals(now: number, animated: boolean): void {
    const pulse = animated ? 0.5 + 0.5 * Math.sin(now * 0.0052) : 0.8;
    const fastPulse = animated ? 0.5 + 0.5 * Math.sin(now * 0.0085) : 0.8;

    // 1. Clickable center die breathing halo with black outline backing
    if (this.diceIdleActive && !this.diceAnim.active && !this.openingAnim.active) {
      const s = 0.96 + 0.08 * pulse;
      this.diceHaloOutlineRing.visible = true;
      this.diceHaloOutlineRing.scale.setScalar(s);
      this.diceHaloOutlineMat.opacity = 0.80 + 0.14 * pulse;
      this.diceHaloRing.visible = true;
      this.diceHaloMat.color.setHex(TEAM_PALETTES[this.diceIdleColor].glow);
      this.diceHaloMat.opacity = 0.84 + 0.14 * pulse;
      this.diceHaloRing.scale.setScalar(s);
    }

    // 2. Selectable planes cheerful hover bob & synchronous breathing warm-gold ring with black outline
    let breath = 1;
    if (animated) {
      const breathPhase =
        (((now % SELECT_RING_BREATH_PERIOD_MS) + SELECT_RING_BREATH_PERIOD_MS) %
          SELECT_RING_BREATH_PERIOD_MS) /
        SELECT_RING_BREATH_PERIOD_MS;
      breath = 0.5 - 0.5 * Math.cos(breathPhase * Math.PI * 2);
    }

    for (let k = 0; k < this.planeSlots.length; k++) {
      const slot = this.planeSlots[k];
      if (
        !slot.visible ||
        !slot.selectable ||
        this.isSlotControlledByMoveAnim(k) ||
        this.openingAnim.active ||
        (this.victoryAnim.active && slot.colorIndex === this.victoryAnim.winnerColorIndex)
      ) {
        this.setSlotSelectionVisible(slot, false);
        continue;
      }

      const phase = now * 0.0055 + slot.pieceId * 1.1;
      const bob = animated ? 0.5 + 0.5 * Math.sin(phase) : 0.6;
      const liftBase = slot.hovered ? 0.24 : 0.11;
      const liftAmp = slot.hovered ? 0.11 : 0.08;
      slot.body.position.y = liftBase + bob * liftAmp;

      const rock = animated ? Math.sin(phase * 0.8) * (slot.hovered ? 0.08 : 0.045) : 0;
      slot.body.rotation.set(0, slot.restYaw, rock);

      if (animated) {
        slot.propeller.rotation.z = (now * 0.018 + slot.pieceId) % (Math.PI * 2);
      }

      const baseRingScale = Math.max(0.82, slot.restScale);
      this.setSlotSelectionVisible(slot, true);
      this.applySlotSelectionColors(slot);
      if (slot.hovered) {
        const hoverScale = baseRingScale * 1.08;
        slot.selectOutlineRing.scale.setScalar(hoverScale);
        slot.selectOutlineMat.opacity = 0.98;
        slot.selectRing.scale.setScalar(hoverScale);
        slot.selectRingMat.opacity = 1.0;
      } else if (!animated) {
        const staticScale = baseRingScale * 1.02;
        slot.selectOutlineRing.scale.setScalar(staticScale);
        slot.selectOutlineMat.opacity = 0.90;
        slot.selectRing.scale.setScalar(staticScale);
        slot.selectRingMat.opacity = 0.96;
      } else {
        const breathScale = baseRingScale * (0.96 + 0.08 * breath);
        slot.selectOutlineRing.scale.setScalar(breathScale);
        slot.selectOutlineMat.opacity = 0.06 + 0.88 * breath;
        slot.selectRing.scale.setScalar(breathScale);
        slot.selectRingMat.opacity = 0.08 + 0.92 * breath;
      }
    }

    // 3. Landing preview beacon & bump rings pulse
    if (this.previewVisible) {
      const mainScale = 0.92 + 0.14 * pulse;
      this.previewMainOutlineRing.scale.setScalar(mainScale);
      this.previewMainOutlineMat.opacity = 0.88 + 0.08 * fastPulse;
      this.previewMainRing.scale.setScalar(mainScale);
      this.previewMainRingMat.opacity = 0.92 + 0.08 * fastPulse;
      this.previewPillarMat.opacity = 0.24 + 0.14 * pulse;
      this.previewBeacon.position.y = this.previewTargetY + 1.10 + 0.18 * pulse;
      if (animated) {
        this.previewBeacon.rotation.y = (now * 0.003) % (Math.PI * 2);
      }
      for (let i = 0; i < this.previewBumpRings.length; i++) {
        if (!this.previewBumpRings[i].visible) continue;
        this.previewBumpRingMats[i].opacity = 0.90 + 0.08 * fastPulse;
        this.previewBumpOutlineMats[i].opacity = 0.86 + 0.08 * fastPulse;
        this.previewBumpRings[i].scale.setScalar(0.95 + 0.14 * fastPulse);
      }
    }
  }

  // ── Close-up camera rig ────────────────────────────────────────────────────

  private isFocusCameraMoving(): boolean {
    return this.focusCam.active || this.focusCam.rawBlend > 0.0001;
  }

  private requestFocusCamera(
    tx: number,
    ty: number,
    tz: number,
    distance: number,
    pitchDeg: number,
    azimuthRad: number,
    orbitAmpRad: number,
    speedMultiplier: number,
  ): void {
    if (!this.visible) return;
    const fc = this.focusCam;
    if (!fc.active && fc.rawBlend <= 0.01) {
      fc.smoothX = tx;
      fc.smoothY = ty;
      fc.smoothZ = tz;
      fc.smoothDist = distance;
      fc.smoothPitch = pitchDeg;
      fc.smoothAzimuth = azimuthRad;
      fc.smoothOrbitAmp = orbitAmpRad;
      fc.orbitPhase = 0;
    }
    fc.active = true;
    fc.holdUntilMs = 0;
    fc.targetX = tx;
    fc.targetY = ty;
    fc.targetZ = tz;
    fc.distance = distance;
    fc.pitchDeg = pitchDeg;
    fc.azimuthRad = azimuthRad;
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

  /** Starts returning to the overview at once, skipping the release hold. */
  private pullBackFocusCamera(speedMultiplier: number): void {
    if (!this.isFocusCameraMoving()) return;
    this.focusCam.active = false;
    this.focusCam.holdUntilMs = 0;
    this.focusCam.speedMultiplier = speedMultiplier;
  }

  private triggerCameraShake(now: number, durationMs: number): void {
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
    this.camera.setViewOffset(width, height, this.baseViewOffsetX, this.baseViewOffsetY, width, height);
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

    // Exponentially damp every framing parameter so consecutive actions blend without a cut
    const trackRate = 1 - Math.exp(-dtSec * FOCUS_TRACK_RATE * fc.speedMultiplier);
    fc.smoothX += (fc.targetX - fc.smoothX) * trackRate;
    fc.smoothY += (fc.targetY - fc.smoothY) * trackRate;
    fc.smoothZ += (fc.targetZ - fc.smoothZ) * trackRate;
    fc.smoothDist += (fc.distance - fc.smoothDist) * trackRate;
    fc.smoothPitch += (fc.pitchDeg - fc.smoothPitch) * trackRate;
    fc.smoothAzimuth += (fc.azimuthRad - fc.smoothAzimuth) * trackRate;
    fc.smoothOrbitAmp += (fc.orbitAmpRad - fc.smoothOrbitAmp) * trackRate;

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
      this.resetFocusCamera();
      return;
    }

    const eased = smooth01(fc.rawBlend);
    const dist = fc.smoothDist * (this.isPortraitViewport() ? FOCUS_PORTRAIT_MUL : 1);
    const pitchRad = T.MathUtils.degToRad(fc.smoothPitch);
    const azimuth = fc.smoothAzimuth + Math.sin(fc.orbitPhase) * fc.smoothOrbitAmp;
    const horiz = dist * Math.cos(pitchRad);

    const fx = fc.smoothX + horiz * Math.sin(azimuth);
    const fy = Math.max(1.85, fc.smoothY + dist * Math.sin(pitchRad));
    const fz = fc.smoothZ + horiz * Math.cos(azimuth);

    this.tmpCamPos.set(
      lerp(this.baseCamPos.x, fx, eased),
      lerp(this.baseCamPos.y, fy, eased),
      lerp(this.baseCamPos.z, fz, eased),
    );
    this.tmpLookAt.set(
      lerp(this.baseLookAt.x, fc.smoothX, eased),
      lerp(this.baseLookAt.y, fc.smoothY, eased),
      lerp(this.baseLookAt.z, fc.smoothZ, eased),
    );

    // Decaying micro-shake on impact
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
    const offsetWeight = 1 - eased * 0.55;
    this.camera.fov = lerp(this.baseFov, FOCUS_FOV_DEG, eased);
    this.camera.aspect = this.baseCamera.aspect;
    this.camera.setViewOffset(
      width,
      height,
      this.baseViewOffsetX * offsetWeight,
      this.baseViewOffsetY * offsetWeight,
      width,
      height,
    );
    this.camera.position.copy(this.tmpCamPos);
    this.camera.lookAt(this.tmpLookAt);
    this.camera.updateMatrixWorld();
  }

  // ── Raycasting & responsive camera solver ──────────────────────────────────

  /** Picks through the drawn camera, so clicks match the picture even while it pulls back. */
  private setRayFromCssPixel(clientX: number, clientY: number): void {
    this.tmpNdc.set(
      (clientX / this.viewport.width) * 2 - 1,
      1 - (clientY / this.viewport.height) * 2,
    );
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.tmpNdc, this.camera);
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
      pitchDeg = 60.0;
      fovDeg = 34.0;
      const effAvailH = Math.max(1, height - topReserved - bottomReserved);
      const marginX = 4;
      const marginY = 6;
      safeLeft = leftInset + marginX;
      safeRight = leftInset + effAvailW - marginX;
      safeTop = topReserved + marginY;
      safeBottom = topReserved + effAvailH - marginY;
      fitPoints = PORTRAIT_FIT_POINTS;
    } else {
      pitchDeg = 53.0;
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

    let dist = 28;
    for (let iter = 0; iter < 4; iter++) {
      this.baseCamera.position.set(0, dist * sinP, dist * cosP);
      this.baseCamera.lookAt(0, 0, 0);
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
        dist = clamp(dist * maxRatio, 15, 92);
      }
    }

    this.baseCamPos.set(0, dist * sinP, dist * cosP);
    this.baseLookAt.set(0, 0, 0);
    this.baseCamera.position.copy(this.baseCamPos);
    this.baseCamera.lookAt(this.baseLookAt);
    this.baseCamera.updateMatrixWorld();

    // A running close-up keeps going and picks up the new overview on its next step
    if (!this.isFocusCameraMoving()) {
      this.applyOverviewToRenderCamera();
    }
  }

  private projectWorldPoint(point: T.Vector3): LudoBoard3DAnchor {
    // Overview camera only, so HUD avatars never follow a close-up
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

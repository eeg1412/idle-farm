import * as T from 'three';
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
import type {
  LudoBoard3DAnchor,
  LudoBoard3DAnchors,
  LudoBoard3DViewport,
} from './ludo-board-3d.ts';
import type {
  LudoColorIndex,
  OldMaidCard,
  OldMaidCardKind,
  OldMaidEvent,
  OldMaidMatchSnapshot,
} from '../game/boardgame/types.ts';

export type OldMaidTable3DSfxCallback = (
  kind:
    | 'oldMaidDeal'
    | 'oldMaidDraw'
    | 'oldMaidPair'
    | 'oldMaidGhost'
    | 'oldMaidShuffle'
    | 'oldMaidRaise'
    | 'oldMaidOut',
) => void;

export type OldMaidTableMode = 'idle' | 'offer' | 'draw';

/** Resting place of the selected card in CSS pixels: horizontal center, top edge, and size. */
export type OldMaidSelectedCardAnchor = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** Center of the `CONFIRM_BAND` high band under that hand, which no card enters. */
  readonly confirmY: number;
  /** Sides of that hand; beside it other cards may lie. */
  readonly handLeft: number;
  readonly handRight: number;
};

// ── Cards (local units: width 1, height 1.5, front toward +z) ────────────────

const CARD_ASPECT = 1.5;
const CARD_T = 0.022;
const CARD_CORNER_R = 0.09;
const MAX_CARDS = 53;

const FACE_KINDS: readonly OldMaidCardKind[] = [
  'wheat',
  'tomato',
  'carrot',
  'grape',
  'sunflower',
  'watermelon',
  'cow',
  'hen',
  'pig',
  'fish',
  'honey',
  'windmill',
  'tractor',
  'ghost',
];
const BACK_CELL = FACE_KINDS.length;

const TABLE_ART = 'art/boardgame/old-maid/table.webp';
const BACK_ART = 'art/boardgame/old-maid/card-back.webp';
const cardArt = (kind: OldMaidCardKind): string => `art/boardgame/old-maid/card-${kind}.webp`;

/** Every picture the table loads, for fetching them before it is built. */
export const OLD_MAID_TABLE_ART: readonly string[] = [TABLE_ART, BACK_ART, ...FACE_KINDS.map(cardArt)];

const FACE_ACCENTS: Record<OldMaidCardKind, string> = {
  wheat: '#d39a25',
  tomato: '#d5423a',
  carrot: '#ea7c22',
  grape: '#7d4bb0',
  sunflower: '#efb30c',
  watermelon: '#2c9a63',
  cow: '#5b4a42',
  hen: '#b9482c',
  pig: '#ec7d9f',
  fish: '#2d84c8',
  honey: '#b86c10',
  windmill: '#4b8ea6',
  tractor: '#4f7f2e',
  ghost: '#f3c64a',
};

const FACE_PAPER = '#fff8ea';
const GHOST_PAPER = '#34184f';
const BACK_PLUM = '#4a2148';

// Card atlas. Each cell keeps a gutter in the card's own color, so smaller mip levels never mix neighbors.
const CELL_W = 320;
const CELL_H = 480;
const CELL_GUTTER = 16;
const CELL_STEP_X = CELL_W + CELL_GUTTER * 2;
const CELL_STEP_Y = CELL_H + CELL_GUTTER * 2;
const ATLAS_COLS = 5;
const ATLAS_ROWS = 3;
const ATLAS_W = CELL_STEP_X * ATLAS_COLS; // 1760
const ATLAS_H = CELL_STEP_Y * ATLAS_ROWS; // 1536
const ART_SIZE = Math.round(CELL_W * 0.78);
/** Images that arrive close together share one atlas upload. */
const ATLAS_FLUSH_MS = 300;

// Sprite atlas (white, only the alpha is sampled)
const SPRITE_CELL = 256;
const SPRITE_COLS = 4;
const SPRITE_ROWS = 2;
const SPRITE_GLOW = 0;
const SPRITE_STAR = 1;
const SPRITE_PUFF = 2;
const SPRITE_RING = 3;
const SPRITE_CARD_SHADOW = 4;
const SPRITE_CARD_HALO = 5;
const HALO_PAD = 0.24;
const MAX_SPRITES = 128;

// Shadows, in card widths. Shift and blur together stay within 0.15 around the card.
const SHADOW_SHIFT_X = 0.045;
const SHADOW_SHIFT_Z = 0.06;
const SHADOW_BLUR = 0.09;
const SHADOW_PAD = 0.12;
const SHADOW_COLOR = 0x120306;
const SHADOW_ALPHA = 0.5;
const AIR_SHADOW_ALPHA = 0.32;
const MAX_SHADOW_CARDS = 24;

// ── Table & camera ───────────────────────────────────────────────────────────

const CAMERA_FOV = 35;
const CAMERA_PITCH_DEG = 62;
const CAMERA_DISTANCE = 20;
const TABLE_ART_ASPECT = 1440 / 810;
const TABLE_FALLBACK = '#4d1220';

// View depths of the cards that face the camera; the table is 17 or more away everywhere on screen
const HAND_DEPTH = 15.6;
const ENLARGED_DEPTH = 14.3;
const SHOW_DEPTH = 13.0;

const POOL_Y = 0.004;
const SHADOW_Y = 0.01;
const FLAT_CARD_Y = 0.03;
const RING_Y = 0.05;

const MIN_PITCH_PX = 42;
const RAISE = 0.27;
const SELECT_RAISE = 0.19;
/** How far the player's whole hand comes up while it is offered, in card heights. */
const OFFER_LIFT = 0.08;
const SEAT_LABEL_H = 24;
/** Free strip under the enlarged hand, in CSS pixels: a 44 px button with 6 px around it. */
const CONFIRM_BAND = 56;
const MIN_ENLARGED_W = 26;
/** Below this width the enlarged hand takes the room of the fan across the table instead of shrinking on. */
const COMFORT_ENLARGED_W = 34;
/** Smallest raise and selection together that a tight screen leaves, in card heights. */
const MIN_ENLARGED_LIFT = 0.2;
const ENLARGED_ROW_GAP = 0.04;
/** How far a selected card outgrows its place at the top, in card heights. */
const SELECTED_GROW = 0.03;
/** Least pitch of the enlarged hand that still leaves the sides of a landscape table to other cards. */
const SIDE_ROOM_PITCH_PX = 38;
/** Between the enlarged hand and any other cards. */
const CLEAR_GAP = 8;
/** Kept free at both ends of the player's hand in landscape, for the speed and auto-play pills on the left. */
const HAND_END_GAP = 40;
/** Between the cards of an opponent's fan, in card widths. */
const FAN_STEP = 0.42;
const MIN_FAN_STEP_PX = 3;

const ZONE_PILE = 4;
const ZONE_AIR = 5;

// ── Timing (ms at normal speed) ──────────────────────────────────────────────

const SETTLE_MS = 260;
/** When the cards that made room for the enlarged hand go back during a draw; a pair lands at 830. */
const MAKE_ROOM_BACK_AT = 560;
const SELECT_MS = 150;
const DEAL_MS = 1600;
const DEAL_FLIGHT_MS = 300;
const DEAL_PAIRS_MS = 1200;
const DEAL_PAIR_FLIGHT_MS = 360;
const OPENING_FLIGHT_MS = 360;
const OPENING_STAGGER_MS = 120;
const SHUFFLE_MS = 420;
const SMOKE_MS = 900;
const SHAKE_MS = 320;
const VICTORY_MS = 2400;
const VICTORY_LIGHTS = 12;

const GOLD = 0xffd257;
const PALE_GOLD = 0xfff0b8;
const TEAM_GLOWS: readonly number[] = [0xff6258, 0xffc820, 0x54a8ff, 0x4be07d];

const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

// ── Internal types ───────────────────────────────────────────────────────────

type Pose = {
  readonly pos: T.Vector3;
  readonly quat: T.Quaternion;
  scale: number;
  /** Below 1 while the card makes room for the enlarged hand by fading out. */
  opacity: number;
};

type CardVis = {
  readonly id: number;
  readonly kind: OldMaidCardKind;
  readonly pose: Pose;
  readonly from: Pose;
  to: Pose;
  moveStart: number;
  /** 0 while the card rests or an action moves it. */
  moveDur: number;
  /** Which group shadow the card belongs to: a seat, the pile, or its own while in the air. */
  zone: number;
  /** False shows the back design on both sides. */
  faceUp: boolean;
};

type Slot = {
  readonly pose: Pose;
  readonly zone: number;
  readonly faceUp: boolean;
};

/** Tap area of one card in CSS pixels; `roll` is counterclockwise on screen. */
type CardHit = {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly halfW: number;
  readonly halfH: number;
  readonly roll: number;
};

type Layout = {
  readonly slots: Map<number, Slot>;
  /** Bottom to top. */
  readonly hits: CardHit[];
  selected: OldMaidSelectedCardAnchor | null;
};

type SeatSide = 'bottom' | 'left' | 'top' | 'right';

/** Where a fan or the pile lies; `size` is the greatest span of a fan or the card width of the pile. */
type GroupPlace = {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly hidden: boolean;
};

/** Everything that has a different place while the player draws. */
type DrawPlan = {
  readonly cols: number;
  readonly w: number;
  readonly h: number;
  readonly pitch: number;
  /** Raise plus selection, in card heights. */
  readonly lift: number;
  readonly rowStep: number;
  readonly firstY: number;
  readonly left: number;
  readonly right: number;
  readonly confirmY: number;
  readonly fans: Map<number, GroupPlace>;
  readonly pile: GroupPlace;
};

/** Outline of a card on the tabletop as seen from the camera: center, and the vectors of one card width. */
type Footprint = {
  readonly x: number;
  readonly z: number;
  readonly ux: number;
  readonly uz: number;
  readonly vx: number;
  readonly vz: number;
  readonly det: number;
  /** Card width on the tabletop. */
  readonly size: number;
  readonly opacity: number;
};

type Metrics = {
  portrait: boolean;
  left: number;
  right: number;
  top: number;
  bottom: number;
  centerX: number;
  pileY: number;
  avatar: number;
  handW: number;
  smallW: number;
  pileW: number;
  showW: number;
};

type HandBox = {
  readonly rows: number;
  readonly cols: number;
  readonly w: number;
  readonly h: number;
  readonly pitch: number;
  readonly sag: number;
  readonly rowStep: number;
  readonly cyFront: number;
  readonly top: number;
};

type Flight = {
  readonly card: CardVis;
  readonly start: number;
  readonly dur: number;
  readonly lift: number;
  readonly air: boolean;
  readonly zone: number;
  /** Shows the real face from the start of the flight; the front must point away from the camera then. */
  readonly reveal: boolean;
  /** Hides the face at the end of the flight. */
  readonly conceal: boolean;
  /** Evaluated again after a resize. */
  readonly resolve: () => Pose;
  readonly from: Pose;
  to: Pose;
  started: boolean;
  done: boolean;
};

type FlightOptions = {
  lift?: number;
  zone?: number;
  reveal?: boolean;
  conceal?: boolean;
};

type Cue = {
  readonly at: number;
  readonly run: (now: number) => void;
  fired: boolean;
};

type ActionAnim = {
  /** `deck` holds the undealt cards still until `playDeal` replaces it. */
  readonly kind: 'play' | 'opening' | 'deck';
  startTime: number;
  readonly totalMs: number;
  readonly flights: Flight[];
  readonly cues: Cue[];
  readonly onSfx: OldMaidTable3DSfxCallback | null;
  /** Recomputes the layouts that `resolve` and `base` read. */
  readonly relayout: () => void;
  /** Pose of a card no flight has moved yet. */
  readonly base: (card: CardVis) => Pose | null;
};

type Particle = {
  readonly cell: number;
  readonly startMs: number;
  readonly durationMs: number;
  readonly origin: T.Vector3;
  readonly travel: T.Vector3;
  readonly size0: number;
  readonly size1: number;
  readonly spin: number;
  readonly color: T.Color;
  readonly alpha: number;
  readonly flat: boolean;
};

type VictoryState = {
  active: boolean;
  startTime: number;
  elapsed: number;
  winnerSeat: number;
  colorIndex: LudoColorIndex;
  speed: number;
  loserSeat: number;
  ghostId: number;
  /** The final frame is applied, so nothing moves until a redraw is forced. */
  settled: boolean;
};

// ── Math helpers ─────────────────────────────────────────────────────────────

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) * 0.5;
}

function easeOut(t: number): number {
  return 1 - (1 - t) * (1 - t) * (1 - t);
}

function createPose(): Pose {
  return { pos: new T.Vector3(), quat: new T.Quaternion(), scale: 1, opacity: 1 };
}

function copyPose(out: Pose, src: Pose): void {
  out.pos.copy(src.pos);
  out.quat.copy(src.quat);
  out.scale = src.scale;
  out.opacity = src.opacity;
}

function blendPose(out: Pose, a: Pose, b: Pose, t: number): void {
  out.pos.lerpVectors(a.pos, b.pos, t);
  out.quat.slerpQuaternions(a.quat, b.quat, t);
  out.scale = lerp(a.scale, b.scale, t);
  out.opacity = lerp(a.opacity, b.opacity, t);
}

function samePose(a: Pose, b: Pose): boolean {
  return (
    a.pos.distanceToSquared(b.pos) < 1e-7 &&
    Math.abs(a.scale - b.scale) < 1e-4 &&
    a.opacity === b.opacity &&
    Math.abs(a.quat.dot(b.quat)) > 1 - 1e-7
  );
}

function seatSide(seat: number, playerCount: number): SeatSide {
  if (seat === 0) return 'bottom';
  if (playerCount === 2) return 'top';
  return seat === 1 ? 'left' : seat === 2 ? 'top' : 'right';
}

function snapshotKey(snapshot: OldMaidMatchSnapshot): string {
  const hands = snapshot.seats.map((seat) => seat.hand.map((card) => card.id).join(','));
  return `${hands.join('|')}#${snapshot.discarded.map((card) => card.id).join(',')}`;
}

/** Whether the cards present in both lists changed their order. */
function orderChanged(before: readonly number[], after: readonly number[]): boolean {
  const kept = before.filter((id) => after.includes(id));
  const now = after.filter((id) => before.includes(id));
  return kept.some((id, i) => id !== now[i]);
}

/** Whether two outlines are so close that one shadow serves both. */
function sameFootprint(a: Footprint, b: Footprint, reach: number): boolean {
  const near = reach * a.size;
  return (
    Math.abs(a.x - b.x) < near &&
    Math.abs(a.z - b.z) < near &&
    // A card and the same card turned by half have the same outline
    Math.abs(a.ux * b.ux + a.uz * b.uz) > 0.985 * Math.hypot(a.ux, a.uz) * Math.hypot(b.ux, b.uz)
  );
}

const handIds = (hand: readonly OldMaidCard[]): number[] => hand.map((card) => card.id);

// ── Card geometry & instancing ───────────────────────────────────────────────

function atlasCellRect(cell: number): readonly [number, number, number, number] {
  const x = (cell % ATLAS_COLS) * CELL_STEP_X + CELL_GUTTER;
  const y = Math.floor(cell / ATLAS_COLS) * CELL_STEP_Y + CELL_GUTTER;
  // CanvasTexture flips Y: v = 1 is the top of the canvas
  return [x / ATLAS_W, 1 - (y + CELL_H) / ATLAS_H, CELL_W / ATLAS_W, CELL_H / ATLAS_H];
}

const CARD_CELL_RECTS = Array.from({ length: BACK_CELL + 1 }, (_, cell) => atlasCellRect(cell));

function spriteCellRect(cell: number): readonly [number, number, number, number] {
  const col = cell % SPRITE_COLS;
  const row = Math.floor(cell / SPRITE_COLS);
  return [col / SPRITE_COLS, 1 - (row + 1) / SPRITE_ROWS, 1 / SPRITE_COLS, 1 / SPRITE_ROWS];
}

const SPRITE_CELL_RECTS = Array.from({ length: SPRITE_COLS * SPRITE_ROWS }, (_, cell) =>
  spriteCellRect(cell),
);

/**
 * One rounded card with real thickness. The front carries 0..1 UVs that the shader maps into the
 * cell of the instance; the back and the paper edge carry final atlas UVs, the same for every card.
 */
function createCardGeometry(): T.BufferGeometry {
  const hw = 0.5;
  const hh = CARD_ASPECT * 0.5;
  const segments = 5;
  const outline: [number, number][] = [];
  const corners: readonly (readonly [number, number, number])[] = [
    [hw - CARD_CORNER_R, -hh + CARD_CORNER_R, -Math.PI * 0.5],
    [hw - CARD_CORNER_R, hh - CARD_CORNER_R, 0],
    [-hw + CARD_CORNER_R, hh - CARD_CORNER_R, Math.PI * 0.5],
    [-hw + CARD_CORNER_R, -hh + CARD_CORNER_R, Math.PI],
  ];
  for (const [cx, cy, start] of corners) {
    for (let i = 0; i <= segments; i++) {
      const a = start + (i / segments) * Math.PI * 0.5;
      outline.push([cx + Math.cos(a) * CARD_CORNER_R, cy + Math.sin(a) * CARD_CORNER_R]);
    }
  }

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const fronts: number[] = [];
  const indices: number[] = [];
  const count = outline.length;
  const half = CARD_T * 0.5;
  const push = (
    x: number, y: number, z: number,
    nx: number, ny: number, nz: number,
    u: number, v: number, front: number,
  ): void => {
    positions.push(x, y, z);
    normals.push(nx, ny, nz);
    uvs.push(u, v);
    fronts.push(front);
  };

  push(0, 0, half, 0, 0, 1, 0.5, 0.5, 1);
  for (const [x, y] of outline) push(x, y, half, 0, 0, 1, x + 0.5, y / CARD_ASPECT + 0.5, 1);
  for (let i = 0; i < count; i++) indices.push(0, 1 + i, 1 + ((i + 1) % count));

  const [bu, bv, bw, bh] = CARD_CELL_RECTS[BACK_CELL];
  const backBase = positions.length / 3;
  push(0, 0, -half, 0, 0, -1, bu + bw * 0.5, bv + bh * 0.5, 0);
  for (const [x, y] of outline) {
    push(x, y, -half, 0, 0, -1, bu + (0.5 - x) * bw, bv + (y / CARD_ASPECT + 0.5) * bh, 0);
  }
  for (let i = 0; i < count; i++) {
    indices.push(backBase, backBase + 1 + ((i + 1) % count), backBase + 1 + i);
  }

  // Paper edge: one texel in the cream gutter of the first face
  const eu = (CELL_GUTTER * 0.5) / ATLAS_W;
  const ev = 1 - (CELL_GUTTER * 0.5) / ATLAS_H;
  for (let i = 0; i < count; i++) {
    const [ax, ay] = outline[i];
    const [bx, by] = outline[(i + 1) % count];
    const len = Math.hypot(bx - ax, by - ay);
    if (len < 1e-6) continue;
    const nx = (by - ay) / len;
    const ny = -(bx - ax) / len;
    const base = positions.length / 3;
    push(ax, ay, half, nx, ny, 0, eu, ev, 0);
    push(ax, ay, -half, nx, ny, 0, eu, ev, 0);
    push(bx, by, -half, nx, ny, 0, eu, ev, 0);
    push(bx, by, half, nx, ny, 0, eu, ev, 0);
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('cardFront', new T.Float32BufferAttribute(fronts, 1));
  geo.setIndex(indices);
  return geo;
}

function sampleCardCell(shader: { vertexShader: string; fragmentShader: string }): void {
  shader.vertexShader = shader.vertexShader
    .replace(
      '#include <common>',
      '#include <common>\nattribute vec4 cardCell;\nattribute float cardFront;\nattribute float cardOpacity;\nvarying float vCardOpacity;',
    )
    .replace(
      '#include <uv_vertex>',
      '#include <uv_vertex>\n  vMapUv = mix( uv, cardCell.xy + uv * cardCell.zw, cardFront );\n  vCardOpacity = cardOpacity;',
    );
  // Fades by leaving out pixels: blended cards would need sorting and show each other through
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vCardOpacity;')
    .replace(
      '#include <clipping_planes_fragment>',
      `#include <clipping_planes_fragment>
  if ( vCardOpacity < 0.999 ) {
    float cardNoise = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
    if ( cardNoise >= vCardOpacity ) discard;
  }`,
    );
}

function sampleSpriteCell(shader: { vertexShader: string; fragmentShader: string }): void {
  shader.vertexShader = shader.vertexShader
    .replace(
      '#include <common>',
      '#include <common>\nattribute vec4 spriteCell;\nattribute vec4 spriteTint;\nvarying vec4 vSpriteTint;',
    )
    .replace(
      '#include <uv_vertex>',
      '#include <uv_vertex>\n  vMapUv = spriteCell.xy + uv * spriteCell.zw;\n  vSpriteTint = spriteTint;',
    );
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying vec4 vSpriteTint;')
    .replace(
      '#include <map_fragment>',
      'diffuseColor = vec4( vSpriteTint.rgb, vSpriteTint.a * texture2D( map, vMapUv ).a );',
    );
}

/** Every card on the table, drawn in a single call. */
class CardBatch {
  readonly mesh: T.InstancedMesh;
  private readonly cells: T.InstancedBufferAttribute;
  private readonly opacities: T.InstancedBufferAttribute;

  constructor(geometry: T.BufferGeometry, material: T.Material) {
    this.cells = new T.InstancedBufferAttribute(new Float32Array(MAX_CARDS * 4), 4);
    this.opacities = new T.InstancedBufferAttribute(new Float32Array(MAX_CARDS), 1);
    geometry.setAttribute('cardCell', this.cells);
    geometry.setAttribute('cardOpacity', this.opacities);
    this.mesh = new T.InstancedMesh(geometry, material, MAX_CARDS);
    // The culling sphere is computed once and would go stale with the next move
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.mesh.visible = false;
  }

  clear(): void {
    this.mesh.count = 0;
  }

  add(matrix: T.Matrix4, cell: number, opacity: number): void {
    if (this.mesh.count >= MAX_CARDS || opacity <= 0.01) return;
    const index = this.mesh.count++;
    this.mesh.setMatrixAt(index, matrix);
    this.cells.set(CARD_CELL_RECTS[cell], index * 4);
    this.opacities.setX(index, opacity);
  }

  commit(): void {
    this.mesh.visible = this.mesh.count > 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.cells.needsUpdate = true;
    this.opacities.needsUpdate = true;
  }
}

const GROUP_SHADOW_VERTEX = /* glsl */ `
varying vec2 vPlane;
void main() {
  vec4 world = modelMatrix * vec4( position, 1.0 );
  vPlane = world.xz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const GROUP_SHADOW_FRAGMENT = /* glsl */ `
varying vec2 vPlane;
uniform vec3 color;
uniform int count;
uniform vec4 places[ ${MAX_SHADOW_CARDS} ];
uniform vec4 inverses[ ${MAX_SHADOW_CARDS} ];
void main() {
  float shade = 0.0;
  for ( int i = 0; i < ${MAX_SHADOW_CARDS}; i ++ ) {
    if ( i >= count ) break;
    vec2 p = vPlane - places[ i ].xy;
    vec2 q = abs( vec2( dot( inverses[ i ].xy, p ), dot( inverses[ i ].zw, p ) ) )
      - vec2( ${(0.5 - CARD_CORNER_R).toFixed(4)}, ${(CARD_ASPECT * 0.5 - CARD_CORNER_R).toFixed(4)} );
    float outside = length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) - ${CARD_CORNER_R.toFixed(4)};
    float t = clamp( 1.0 - outside / ${SHADOW_BLUR.toFixed(4)}, 0.0, 1.0 );
    shade = max( shade, t * t * places[ i ].z );
  }
  if ( shade < 0.004 ) discard;
  gl_FragColor = vec4( color, shade );
  #include <colorspace_fragment>
}
`;

type GroupShadowUniforms = {
  color: { value: T.Color };
  count: { value: number };
  /** Center of each card on the table, then its strength. */
  places: { value: Float32Array };
  /** Rows of the matrix from the table to card widths. */
  inverses: { value: Float32Array };
};

/** The shadow of one group of cards as a single shape: cards that overlap do not add up. */
class GroupShadow {
  readonly mesh: T.Mesh;
  private readonly uniforms: GroupShadowUniforms;
  private readonly outlines: Footprint[] = [];

  constructor(geometry: T.BufferGeometry, material: T.ShaderMaterial) {
    this.uniforms = material.uniforms as GroupShadowUniforms;
    this.mesh = new T.Mesh(geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.mesh.visible = false;
  }

  static material(): T.ShaderMaterial {
    return new T.ShaderMaterial({
      uniforms: {
        color: { value: new T.Color(SHADOW_COLOR) },
        count: { value: 0 },
        places: { value: new Float32Array(MAX_SHADOW_CARDS * 4) },
        inverses: { value: new Float32Array(MAX_SHADOW_CARDS * 4) },
      },
      vertexShader: GROUP_SHADOW_VERTEX,
      fragmentShader: GROUP_SHADOW_FRAGMENT,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    });
  }

  clear(): void {
    this.outlines.length = 0;
  }

  add(outline: Footprint): void {
    if (this.outlines.length >= MAX_SHADOW_CARDS) return;
    if (this.outlines.some((other) => sameFootprint(other, outline, 0.03))) return;
    this.outlines.push(outline);
  }

  commit(): void {
    this.mesh.visible = this.outlines.length > 0;
    if (!this.mesh.visible) return;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    this.outlines.forEach((o, i) => {
      const x = o.x + SHADOW_SHIFT_X * o.size;
      const z = o.z + SHADOW_SHIFT_Z * o.size;
      const reachX = Math.abs(o.ux) * 0.5 + Math.abs(o.vx) * CARD_ASPECT * 0.5 + SHADOW_PAD * o.size;
      const reachZ = Math.abs(o.uz) * 0.5 + Math.abs(o.vz) * CARD_ASPECT * 0.5 + SHADOW_PAD * o.size;
      minX = Math.min(minX, x - reachX);
      maxX = Math.max(maxX, x + reachX);
      minZ = Math.min(minZ, z - reachZ);
      maxZ = Math.max(maxZ, z + reachZ);
      this.uniforms.places.value.set([x, z, SHADOW_ALPHA * o.opacity, 0], i * 4);
      this.uniforms.inverses.value.set([o.vz / o.det, -o.vx / o.det, -o.uz / o.det, o.ux / o.det], i * 4);
    });
    this.uniforms.count.value = this.outlines.length;
    this.mesh.position.set((minX + maxX) * 0.5, SHADOW_Y, (minZ + maxZ) * 0.5);
    this.mesh.scale.set(maxX - minX, 1, maxZ - minZ);
  }
}

/** Soft tinted quads: shadows of flying cards, glows, sparkles and smoke. Later additions draw on top. */
class SpriteBatch {
  readonly mesh: T.InstancedMesh;
  private readonly cells: T.InstancedBufferAttribute;
  private readonly tints: T.InstancedBufferAttribute;

  constructor(geometry: T.BufferGeometry, material: T.Material, renderOrder: number) {
    this.cells = new T.InstancedBufferAttribute(new Float32Array(MAX_SPRITES * 4), 4);
    this.tints = new T.InstancedBufferAttribute(new Float32Array(MAX_SPRITES * 4), 4);
    geometry.setAttribute('spriteCell', this.cells);
    geometry.setAttribute('spriteTint', this.tints);
    this.mesh = new T.InstancedMesh(geometry, material, MAX_SPRITES);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = renderOrder;
    this.mesh.count = 0;
    this.mesh.visible = false;
  }

  clear(): void {
    this.mesh.count = 0;
  }

  add(matrix: T.Matrix4, cell: number, color: T.Color, alpha: number): void {
    if (this.mesh.count >= MAX_SPRITES || alpha <= 0.002) return;
    const index = this.mesh.count++;
    this.mesh.setMatrixAt(index, matrix);
    this.cells.set(SPRITE_CELL_RECTS[cell], index * 4);
    this.tints.setXYZW(index, color.r, color.g, color.b, alpha);
  }

  commit(): void {
    this.mesh.visible = this.mesh.count > 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.cells.needsUpdate = true;
    this.tints.needsUpdate = true;
  }
}

// ── Procedural Canvas2D artwork ──────────────────────────────────────────────

function traceRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Clips to the cell including its gutter and moves the origin to the card's top left corner. */
function enterCell(ctx: CanvasRenderingContext2D, cell: number): void {
  const x = (cell % ATLAS_COLS) * CELL_STEP_X;
  const y = Math.floor(cell / ATLAS_COLS) * CELL_STEP_Y;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, CELL_STEP_X, CELL_STEP_Y);
  ctx.clip();
  ctx.translate(x + CELL_GUTTER, y + CELL_GUTTER);
}

/** Without its picture a face shows a plain disc in its accent color. */
function drawCardFace(
  ctx: CanvasRenderingContext2D,
  kind: OldMaidCardKind,
  art: CanvasImageSource | null,
): void {
  const ghost = kind === 'ghost';
  const accent = FACE_ACCENTS[kind];
  enterCell(ctx, FACE_KINDS.indexOf(kind));
  ctx.fillStyle = ghost ? GHOST_PAPER : FACE_PAPER;
  ctx.fillRect(-CELL_GUTTER, -CELL_GUTTER, CELL_STEP_X, CELL_STEP_Y);

  // Rim that separates overlapping cards
  ctx.strokeStyle = ghost ? '#1d0b30' : 'rgba(104, 72, 44, 0.5)';
  ctx.lineWidth = 5;
  traceRoundedRect(ctx, 1.5, 1.5, CELL_W - 3, CELL_H - 3, CARD_CORNER_R * CELL_W);
  ctx.stroke();

  if (ghost) {
    const glow = ctx.createRadialGradient(CELL_W / 2, CELL_H / 2, 20, CELL_W / 2, CELL_H / 2, CELL_H * 0.46);
    glow.addColorStop(0, 'rgba(170, 118, 226, 0.8)');
    glow.addColorStop(1, 'rgba(170, 118, 226, 0)');
    ctx.fillStyle = glow;
    traceRoundedRect(ctx, 18, 18, CELL_W - 36, CELL_H - 36, 20);
    ctx.fill();
  }

  ctx.strokeStyle = accent;
  ctx.lineWidth = ghost ? 9 : 7;
  traceRoundedRect(ctx, 18, 18, CELL_W - 36, CELL_H - 36, 20);
  ctx.stroke();
  if (ghost) {
    ctx.lineWidth = 2.5;
    traceRoundedRect(ctx, 30, 30, CELL_W - 60, CELL_H - 60, 13);
    ctx.stroke();
  }

  if (art) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(art, (CELL_W - ART_SIZE) / 2, (CELL_H - ART_SIZE) / 2, ART_SIZE, ART_SIZE);
  } else {
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(CELL_W / 2, CELL_H / 2, CELL_W * 0.27, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

function drawCardBack(ctx: CanvasRenderingContext2D, art: CanvasImageSource | null): void {
  enterCell(ctx, BACK_CELL);
  ctx.fillStyle = BACK_PLUM;
  ctx.fillRect(-CELL_GUTTER, -CELL_GUTTER, CELL_STEP_X, CELL_STEP_Y);
  if (art) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    // The outer margin of the picture is plain, so a stretched copy fills the gutter with its color
    ctx.drawImage(art, -CELL_GUTTER, -CELL_GUTTER, CELL_STEP_X, CELL_STEP_Y);
    ctx.drawImage(art, 0, 0, CELL_W, CELL_H);
  } else {
    ctx.strokeStyle = '#c99b46';
    ctx.lineWidth = 4;
    traceRoundedRect(ctx, 20, 20, CELL_W - 40, CELL_H - 40, 18);
    ctx.stroke();
  }
  // A light rim keeps the cards of a fan countable
  ctx.strokeStyle = 'rgba(255, 234, 204, 0.62)';
  ctx.lineWidth = 6;
  traceRoundedRect(ctx, 2, 2, CELL_W - 4, CELL_H - 4, CARD_CORNER_R * CELL_W);
  ctx.stroke();
  ctx.restore();
}

function createSpriteCanvas(): HTMLCanvasElement {
  const S = SPRITE_CELL;
  const canvas = document.createElement('canvas');
  canvas.width = S * SPRITE_COLS;
  canvas.height = S * SPRITE_ROWS;
  const ctx = persistentContext2D(canvas);
  if (!ctx) return canvas;

  const inCell = (cell: number, draw: () => void): void => {
    const x = (cell % SPRITE_COLS) * S;
    const y = Math.floor(cell / SPRITE_COLS) * S;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, S, S);
    ctx.clip();
    ctx.translate(x + S / 2, y + S / 2);
    draw();
    ctx.restore();
  };
  const radial = (radius: number, stops: readonly (readonly [number, number])[]): void => {
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    for (const [at, alpha] of stops) g.addColorStop(at, `rgba(255, 255, 255, ${alpha})`);
    ctx.fillStyle = g;
    ctx.fillRect(-S / 2, -S / 2, S, S);
  };

  inCell(SPRITE_GLOW, () => radial(S * 0.47, [[0, 1], [0.25, 0.72], [0.6, 0.22], [1, 0]]));

  inCell(SPRITE_STAR, () => {
    radial(S * 0.3, [[0, 0.75], [0.5, 0.22], [1, 0]]);
    const r = S * 0.46;
    const waist = r * 0.13;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * TAU;
      const b = a + TAU / 8;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.lineTo(Math.cos(b) * waist, Math.sin(b) * waist);
    }
    ctx.closePath();
    ctx.fill();
  });

  inCell(SPRITE_PUFF, () => {
    const lobes: readonly (readonly [number, number, number])[] = [
      [0, 0, 0.3], [0.17, -0.06, 0.22], [-0.16, 0.07, 0.24], [0.05, 0.17, 0.21], [-0.07, -0.17, 0.22],
    ];
    for (const [lx, ly, lr] of lobes) {
      const g = ctx.createRadialGradient(lx * S, ly * S, 0, lx * S, ly * S, lr * S);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(-S / 2, -S / 2, S, S);
    }
  });

  inCell(SPRITE_RING, () =>
    radial(S * 0.49, [[0, 0], [0.66, 0], [0.8, 0.5], [0.85, 1], [0.9, 0.5], [1, 0]]));

  // The same outline and falloff as the group shadows
  const shadow = ctx.createImageData(S, S);
  for (let py = 0; py < S; py++) {
    for (let px = 0; px < S; px++) {
      const qx = Math.abs((px + 0.5) / S - 0.5) * (1 + SHADOW_PAD * 2) - 0.5 + CARD_CORNER_R;
      const qy = Math.abs((py + 0.5) / S - 0.5) * (CARD_ASPECT + SHADOW_PAD * 2) - CARD_ASPECT * 0.5 + CARD_CORNER_R;
      const outside =
        Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - CARD_CORNER_R;
      const t = clamp(1 - outside / SHADOW_BLUR, 0, 1);
      shadow.data.set([255, 255, 255, Math.round(t * t * 255)], (py * S + px) * 4);
    }
  }
  ctx.putImageData(shadow, (SPRITE_CARD_SHADOW % SPRITE_COLS) * S, Math.floor(SPRITE_CARD_SHADOW / SPRITE_COLS) * S);

  inCell(SPRITE_CARD_HALO, () => {
    const hw = (S / 2) / (1 + HALO_PAD * 2);
    const hh = ((S / 2) * CARD_ASPECT) / (CARD_ASPECT + HALO_PAD * 2);
    const padX = S / 2 - hw;
    const padY = S / 2 - hh;
    const steps = 18;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.11)';
    for (let i = 0; i < steps; i++) {
      const grow = 0.96 * (1 - i / steps);
      const w = hw + padX * grow;
      const h = hh + padY * grow;
      traceRoundedRect(ctx, -w, -h, w * 2, h * 2, hw * 0.24 + padX * grow * 0.7);
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    traceRoundedRect(ctx, -hw - padX * 0.26, -hh - padY * 0.26, (hw + padX * 0.26) * 2, (hh + padY * 0.26) * 2, hw * 0.3);
    ctx.fill();
  });

  return canvas;
}

// ── Main 3D scene class ──────────────────────────────────────────────────────

export class OldMaidTable3DScene {
  private readonly host: SharedThreeHost;
  private readonly uiCanvas: HTMLCanvasElement;
  private renderer: T.WebGLRenderer;
  private contextLost: boolean;
  private unsubscribeHost: (() => void) | null = null;
  private graphics: GraphicsProfile = graphicsProfile();
  private unsubscribeGraphics: (() => void) | null = null;

  private readonly scene = new T.Scene();
  private readonly camera = new T.PerspectiveCamera(CAMERA_FOV, 16 / 9, 5, 80);
  private readonly clearColor = new T.Color(0x24080f);

  // Owned GPU resources (released in dispose())
  private readonly ownedGeometries: T.BufferGeometry[] = [];
  private readonly ownedMaterials: T.Material[] = [];
  private readonly ownedTextures: T.Texture[] = [];
  private readonly ownedCanvases: HTMLCanvasElement[] = [];
  private tableTexture: T.Texture | null = null;
  private tableTextureReady = false;
  /** Card pictures are only copied into the atlas and never uploaded themselves. */
  private readonly artTextures = new Set<T.Texture>();

  private readonly tableMesh: T.Mesh;
  private readonly tableMaterial: T.MeshStandardMaterial;
  private readonly atlasCanvas: HTMLCanvasElement;
  private readonly atlasContext: CanvasRenderingContext2D | null;
  private readonly atlasTexture: T.CanvasTexture;
  private atlasDirty = false;
  private atlasDirtySince = -1;

  private readonly cardBatch: CardBatch;
  private readonly shadowBatch: SpriteBatch;
  /** By zone: the seats, then the pile. */
  private readonly groupShadows: GroupShadow[] = [];
  private readonly effectBatch: SpriteBatch;

  // Viewport & lifecycle state
  private viewport: LudoBoard3DViewport = {
    width: 1280,
    height: 720,
    topReserved: 56,
    bottomReserved: 24,
    leftInset: 120,
    rightInset: 120,
  };
  private visible = false;
  private disposed = false;
  private needsRender = true;
  private effectShadersCompiled = false;
  private readonly idlePulse = new IdlePulse();
  private idlePauseStartMs = -1;
  private idlePausedTotalMs = 0;

  // Camera basis for placing cards by CSS pixel
  private readonly camRight = new T.Vector3(1, 0, 0);
  private readonly camUp = new T.Vector3(0, 1, 0);
  private readonly camForward = new T.Vector3(0, 0, -1);
  /** World units per CSS pixel at view depth 1. */
  private pixelUnit = 1;
  private metrics: Metrics = {
    portrait: false,
    left: 0,
    right: 1,
    top: 0,
    bottom: 1,
    centerX: 0,
    pileY: 0,
    avatar: 64,
    handW: 60,
    smallW: 32,
    pileW: 48,
    showW: 80,
  };

  // Logical state mirror
  private snapshot: OldMaidMatchSnapshot | null = null;
  private playerCount = 4;
  private mode: OldMaidTableMode = 'idle';
  private selectedId: number | null = null;
  private readonly cards = new Map<number, CardVis>();
  private layout: Layout = { slots: new Map(), hits: [], selected: null };
  private shownKey = '';
  private shownHands: number[][] = [];
  private shownRaised: number | null = null;
  /** Given with a state that arrived while an action was playing. */
  private pendingRaiseSfx: OldMaidTable3DSfxCallback | null = null;

  // Animation states
  private action: ActionAnim | null = null;
  private particles: Particle[] = [];
  private shakeStartMs = -1;
  private readonly victory: VictoryState = {
    active: false,
    startTime: -1,
    elapsed: 0,
    winnerSeat: 0,
    colorIndex: 0,
    speed: 1,
    loserSeat: -1,
    ghostId: -1,
    settled: false,
  };

  // Scratch objects
  private readonly tmpMatrix = new T.Matrix4();
  private readonly tmpPos = new T.Vector3();
  private readonly tmpScale = new T.Vector3();
  private readonly tmpQuat = new T.Quaternion();
  private readonly tmpRoll = new T.Quaternion();
  private readonly tmpAxisX = new T.Vector3();
  private readonly tmpAxisY = new T.Vector3();
  private readonly tmpAxisZ = new T.Vector3();
  private readonly tmpColor = new T.Color();
  private readonly flatQuat = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), -Math.PI * 0.5);
  private readonly flipQuat = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), Math.PI);

  constructor(host: SharedThreeHost, uiCanvas: HTMLCanvasElement) {
    this.host = host;
    this.uiCanvas = uiCanvas;
    this.renderer = host.renderer;
    this.contextLost = host.contextLost;

    this.host.mountCanvas(uiCanvas);
    this.scene.background = this.clearColor;

    // 1. Warm lamp light from above the player's side
    const hemiLight = new T.HemisphereLight(0xfffaf0, 0x6b3a34, 1.72);
    const keyLight = new T.DirectionalLight(0xfff3df, 1.42);
    keyLight.position.set(4, 20, 13);
    const fillLight = new T.DirectionalLight(0xffe2cc, 0.3);
    fillLight.position.set(-10, 14, -6);
    this.scene.add(hemiLight, keyLight, fillLight);

    // 2. Velvet tabletop. The plain texture keeps the shader program the same once the picture arrives.
    const fallbackCanvas = document.createElement('canvas');
    fallbackCanvas.width = 4;
    fallbackCanvas.height = 4;
    const fallbackCtx = persistentContext2D(fallbackCanvas);
    if (fallbackCtx) {
      fallbackCtx.fillStyle = TABLE_FALLBACK;
      fallbackCtx.fillRect(0, 0, 4, 4);
    }
    const fallbackTexture = this.trackCanvasTexture(fallbackCanvas);
    this.tableMaterial = this.trackMat(
      new T.MeshStandardMaterial({ map: fallbackTexture, color: 0xffffff, roughness: 0.94, metalness: 0 }),
    );
    const tableGeo = this.trackGeo(new T.PlaneGeometry(1, 1));
    tableGeo.rotateX(-Math.PI * 0.5);
    this.tableMesh = new T.Mesh(tableGeo, this.tableMaterial);
    this.tableMesh.frustumCulled = false;
    this.scene.add(this.tableMesh);

    // 3. Card atlas (14 faces and the back) and the single card batch
    this.atlasCanvas = document.createElement('canvas');
    this.atlasCanvas.width = ATLAS_W;
    this.atlasCanvas.height = ATLAS_H;
    this.atlasContext = persistentContext2D(this.atlasCanvas);
    if (this.atlasContext) {
      for (const kind of FACE_KINDS) drawCardFace(this.atlasContext, kind, null);
      drawCardBack(this.atlasContext, null);
    }
    this.atlasTexture = this.trackCanvasTexture(this.atlasCanvas);
    // Drawn only by the InstancedMesh, so the material compiles to one program
    const cardMaterial = this.trackMat(
      new T.MeshStandardMaterial({ map: this.atlasTexture, color: 0xffffff, roughness: 0.62, metalness: 0 }),
    );
    cardMaterial.onBeforeCompile = sampleCardCell;
    this.cardBatch = new CardBatch(this.trackGeo(createCardGeometry()), cardMaterial);
    this.scene.add(this.cardBatch.mesh);

    // 4. Shadows and effects: two batches of one sprite material
    const spriteTexture = this.trackCanvasTexture(createSpriteCanvas());
    const spriteMaterial = this.trackMat(
      new T.MeshBasicMaterial({
        map: spriteTexture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    spriteMaterial.onBeforeCompile = sampleSpriteCell;
    this.shadowBatch = new SpriteBatch(this.trackGeo(new T.PlaneGeometry(1, 1)), spriteMaterial, 1);
    this.effectBatch = new SpriteBatch(this.trackGeo(new T.PlaneGeometry(1, 1)), spriteMaterial, 3);
    this.scene.add(this.shadowBatch.mesh, this.effectBatch.mesh);
    const shadowGeo = this.trackGeo(new T.PlaneGeometry(1, 1));
    shadowGeo.rotateX(-Math.PI * 0.5);
    for (let zone = 0; zone <= ZONE_PILE; zone++) {
      const shadow = new GroupShadow(shadowGeo, this.trackMat(GroupShadow.material()));
      this.groupShadows.push(shadow);
      this.scene.add(shadow.mesh);
    }

    // 5. Async artwork
    this.loadArtwork();

    // 6. Subscribe to SharedThreeHost & graphics tier changes
    this.unsubscribeHost = this.host.subscribe({
      onBeforeRendererReplace: () => {
        if (this.disposed) return;
        this.needsRender = true;
      },
      onRendererReplaced: (newRenderer) => {
        if (this.disposed) return;
        this.adoptRenderer(newRenderer);
      },
      onContextLost: () => {
        if (this.disposed) return;
        this.contextLost = true;
      },
      onContextRestored: (restoredRenderer) => {
        if (this.disposed) return;
        this.adoptRenderer(restoredRenderer);
      },
    });

    this.unsubscribeGraphics = onGraphicsChange(() => {
      const prevAniso = this.maxAnisotropy();
      this.graphics = graphicsProfile();
      if (this.maxAnisotropy() !== prevAniso) this.refreshTexturesForRenderer();
      this.needsRender = true;
    });

    this.updateCamera();
  }

  // ── Public API ─────────────────────────────────────────────────────────────

  setVisible(visible: boolean): void {
    if (this.disposed) return;
    if (visible) {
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
      return;
    }
    this.stopOpeningAnimation();
    if (this.victory.active) this.stopVictoryCelebration();
    this.particles = [];
    this.stopShake();
    if (this.visible) {
      this.visible = false;
      this.host.hideCanvas();
    }
  }

  /**
   * The reserved bands have to hold the avatars, as on the other boards: the side insets in landscape,
   * the top and bottom bands in portrait. Cards never leave the area in between.
   */
  resize(viewport: LudoBoard3DViewport): void {
    if (this.disposed) return;
    const next: LudoBoard3DViewport = {
      width: Math.max(1, Math.round(viewport.width)),
      height: Math.max(1, Math.round(viewport.height)),
      topReserved: Math.max(0, viewport.topReserved),
      bottomReserved: Math.max(0, viewport.bottomReserved),
      leftInset: Math.max(0, viewport.leftInset),
      rightInset: Math.max(0, viewport.rightInset),
    };
    const prev = this.viewport;
    const same =
      next.width === prev.width &&
      next.height === prev.height &&
      next.topReserved === prev.topReserved &&
      next.bottomReserved === prev.bottomReserved &&
      next.leftInset === prev.leftInset &&
      next.rightInset === prev.rightInset;
    this.viewport = next;

    if (this.visible) {
      this.host.placeCanvas({ x: 0, y: 0, width: next.width, height: next.height });
      this.fitBuffer();
    }
    // An unchanged size must not cut short the cards that are still moving
    if (!same) {
      this.updateCamera();
      if (this.action) this.relayoutAction(this.action);
      else this.retarget(0);
    }
    this.needsRender = true;
  }

  /** `onSfx` plays `oldMaidRaise` when this state raises a card that was not raised before. */
  setState(
    snapshot: OldMaidMatchSnapshot | null,
    mode: OldMaidTableMode,
    onSfx?: OldMaidTable3DSfxCallback,
  ): void {
    if (this.disposed) return;
    this.needsRender = true;

    if (!snapshot) {
      this.action = null;
      this.victory.active = false;
      this.snapshot = null;
      this.mode = 'idle';
      this.selectedId = null;
      this.pendingRaiseSfx = null;
      this.cards.clear();
      this.layout = { slots: new Map(), hits: [], selected: null };
      this.shownKey = '';
      this.shownHands = [];
      this.shownRaised = null;
      this.particles = [];
      this.stopShake();
      return;
    }

    const first = this.snapshot === null;
    this.snapshot = snapshot;
    this.playerCount = snapshot.playerCount;
    this.mode = mode;
    if (mode !== 'draw') this.selectedId = null;

    if (this.action) {
      if (onSfx) this.pendingRaiseSfx = onSfx;
      return;
    }
    this.retarget(first || !this.visible ? 0 : SETTLE_MS, onSfx);
  }

  setSelectedCard(cardId: number | null): void {
    if (this.disposed || cardId === this.selectedId) return;
    this.selectedId = cardId;
    if (!this.action) this.retarget(SELECT_MS);
    this.needsRender = true;
  }

  /** The player's card in `offer`, the card of the seat drawn from in `draw`. */
  pickCard(x: number, y: number): number | null {
    if (this.disposed || !this.visible || this.action || this.mode === 'idle') return null;
    const hits = this.layout.hits;
    for (let i = hits.length - 1; i >= 0; i--) {
      const hit = hits[i];
      const dx = x - hit.x;
      const dy = hit.y - y;
      const cos = Math.cos(hit.roll);
      const sin = Math.sin(hit.roll);
      if (Math.abs(dx * cos + dy * sin) <= hit.halfW && Math.abs(dy * cos - dx * sin) <= hit.halfH) {
        return hit.id;
      }
    }
    return null;
  }

  getSelectedCardAnchor(): OldMaidSelectedCardAnchor | null {
    if (this.disposed || this.action) return null;
    return this.layout.selected;
  }

  /** Every hand as dealt, before the opening pairs left it, and the cards in the order they are dealt. */
  private dealPlan(
    start: OldMaidMatchSnapshot,
    event: OldMaidEvent,
  ): { hands: OldMaidCard[][]; order: { card: CardVis; seat: number }[] } {
    const initialPairs = event.initialPairs ?? [];
    const hands = start.seats.map((seat) => {
      const hand = seat.hand.slice();
      // Spread the pairs through the hand by position only: a card id would tell its kind
      (initialPairs[seat.seat] ?? []).flat().forEach((card, i) => {
        hand.splice((i * 5 + 3) % (hand.length + 1), 0, card);
      });
      return hand;
    });
    const order: { card: CardVis; seat: number }[] = [];
    const longest = Math.max(...hands.map((hand) => hand.length));
    for (let round = 0; round < longest; round++) {
      for (let i = 0; i < start.playerCount; i++) {
        const seat = (event.seat + i) % start.playerCount;
        const dealtCard = hands[seat][round];
        const card = dealtCard && this.cards.get(dealtCard.id);
        if (card) order.push({ card, seat });
      }
    }
    return { hands, order };
  }

  /** Puts every card on the undealt deck and returns the level of each; the first one dealt lies on top. */
  private stackDeck(order: readonly { card: CardVis }[]): Map<CardVis, number> {
    const deckIndex = new Map(order.map(({ card }, i) => [card, order.length - 1 - i]));
    for (const [card, index] of deckIndex) {
      card.faceUp = false;
      card.zone = ZONE_PILE;
      card.moveDur = 0;
      copyPose(card.pose, this.deckPose(index));
    }
    return deckIndex;
  }

  /** Shows the undealt deck until `playDeal` starts, so the opening banner does not give the hands away. */
  showDeck(start: OldMaidMatchSnapshot, event: OldMaidEvent): void {
    if (this.disposed) return;
    this.clearRunningAnimations();
    this.beginFrom(start, 'idle');
    const deckIndex = this.stackDeck(this.dealPlan(start, event).order);
    this.startAction({
      kind: 'deck',
      totalMs: Infinity,
      flights: [],
      cues: [],
      onSfx: null,
      relayout: () => {},
      base: (card) => this.deckPose(deckIndex.get(card) ?? 0),
    });
  }

  /**
   * Deals from the middle of the table and lays down the opening pairs. `start` is the state after
   * the pairs are gone. Replaces `startOpeningAnimation` for a new match.
   */
  playDeal(
    start: OldMaidMatchSnapshot,
    event: OldMaidEvent,
    speed: 1 | 2 = 1,
    onSfx?: OldMaidTable3DSfxCallback,
  ): void {
    if (this.disposed) return;
    this.clearRunningAnimations();
    this.beginFrom(start, 'idle');
    // A card raised for the first turn rises, and sounds, once the deal is over
    this.shownRaised = null;

    const q = 1 / (speed === 2 ? 2 : 1);
    const count = start.playerCount;
    const { hands: dealtHands, order } = this.dealPlan(start, event);
    const dealt: OldMaidMatchSnapshot = {
      ...start,
      seats: start.seats.map((seat) => ({ ...seat, hand: dealtHands[seat.seat], raisedCardId: null })),
      discarded: [],
    };
    let dealtLayout = this.layoutFor(dealt, 'idle', false);
    let finalLayout = this.layoutFor(start, 'idle', false);

    const total = order.length;
    const deckIndex = this.stackDeck(order);

    const flights: Flight[] = [];
    const cues: Cue[] = [];
    const sfx = onSfx ?? null;
    const interval = Math.min(46, (DEAL_MS - DEAL_FLIGHT_MS) / Math.max(1, total - 1));
    order.forEach(({ card, seat }, i) => {
      flights.push(
        this.flight(card, i * interval * q, DEAL_FLIGHT_MS * q, () => this.slotPose(dealtLayout, card), {
          lift: 0.9,
          zone: seat,
          reveal: seat === 0,
        }),
      );
      if (i % count === 0) cues.push(this.cue(i * interval * q, () => sfx?.('oldMaidDeal')));
    });
    const dealEnd = (Math.max(0, total - 1) * interval + DEAL_FLIGHT_MS + 80) * q;

    // Pairs land in the order of the discard pile, so the pile always grows from the bottom up
    const pairs: { cards: CardVis[]; seat: number }[] = [];
    const seatOf = new Map<number, number>();
    dealtHands.forEach((hand, seat) => hand.forEach((card) => seatOf.set(card.id, seat)));
    for (let i = 0; i + 1 < start.discarded.length; i += 2) {
      const seat = seatOf.get(start.discarded[i].id);
      const pair = [this.cards.get(start.discarded[i].id), this.cards.get(start.discarded[i + 1].id)];
      if (seat !== undefined && pair[0] && pair[1]) pairs.push({ cards: pair as CardVis[], seat });
    }
    const pairInterval =
      Math.min(120, (DEAL_PAIRS_MS - DEAL_PAIR_FLIGHT_MS) / Math.max(1, pairs.length - 1)) * q;
    const lastPairStart = new Map<number, number>();
    let lastPairSfx = -Infinity;
    pairs.forEach((pair, i) => {
      const at = dealEnd + i * pairInterval;
      for (const card of pair.cards) {
        flights.push(
          this.flight(card, at, DEAL_PAIR_FLIGHT_MS * q, () => this.slotPose(finalLayout, card), {
            lift: 1.6,
            zone: ZONE_PILE,
            reveal: true,
          }),
        );
      }
      lastPairStart.set(pair.seat, at);
      const landing = at + DEAL_PAIR_FLIGHT_MS * q * 0.8;
      if (landing - lastPairSfx >= 150) {
        lastPairSfx = landing;
        cues.push(this.cue(landing, () => sfx?.('oldMaidPair')));
      }
    });
    start.seats.forEach((seat) => {
      const from = lastPairStart.get(seat.seat);
      if (from === undefined) return;
      for (const { id } of seat.hand) {
        const card = this.cards.get(id);
        if (!card) continue;
        flights.push(
          this.flight(card, from + 60 * q, 280 * q, () => this.slotPose(finalLayout, card), { zone: seat.seat }),
        );
      }
    });

    const pairsEnd =
      pairs.length > 0 ? dealEnd + (pairs.length - 1) * pairInterval + DEAL_PAIR_FLIGHT_MS * q : dealEnd;
    const outEnd = this.cueSeatsOut(cues, event.finishedSeats, pairsEnd, q, sfx);
    this.startAction({
      kind: 'play',
      totalMs: Math.max(pairsEnd + 60 * q, outEnd),
      flights,
      cues,
      onSfx: sfx,
      relayout: () => {
        dealtLayout = this.layoutFor(dealt, 'idle', false);
        finalLayout = this.layoutFor(start, 'idle', false);
      },
      base: (card) => this.deckPose(deckIndex.get(card) ?? 0),
    });
  }

  playDraw(
    before: OldMaidMatchSnapshot,
    after: OldMaidMatchSnapshot,
    event: OldMaidEvent,
    speed: 1 | 2 = 1,
    onSfx?: OldMaidTable3DSfxCallback,
  ): void {
    if (this.disposed) return;
    this.clearRunningAnimations();

    const drawer = event.seat;
    const target = event.targetSeat ?? before.targetSeat;
    if (snapshotKey(before) !== this.shownKey) this.beginFrom(before, drawer === 0 ? 'draw' : 'idle');
    const beforeMode = this.mode;

    this.snapshot = after;
    this.playerCount = after.playerCount;
    this.mode = 'idle';
    this.selectedId = null;
    const card = event.card ? this.cards.get(event.card.id) : undefined;
    if (!card) {
      this.retarget(SETTLE_MS, onSfx);
      return;
    }
    const partner = event.pairedWith ? this.cards.get(event.pairedWith.id) : undefined;

    const q = 1 / (speed === 2 ? 2 : 1);
    const sfx = onSfx ?? null;
    let beforeLayout = this.layoutFor(before, beforeMode, true);
    let afterLayout = this.layoutFor(after, 'idle', false);
    // The action itself hides the reordering, so the cards need not jump when it ends
    this.shownHands = after.seats.map((seat) => handIds(seat.hand));
    const flights: Flight[] = [];
    const cues: Cue[] = [];
    const fly = (
      moved: CardVis,
      start: number,
      dur: number,
      resolve: () => Pose,
      options?: FlightOptions,
    ): void => {
      flights.push(this.flight(moved, start * q, dur * q, resolve, options));
    };
    const slide = (seat: number, start: number, dur: number): void => {
      for (const { id } of after.seats[seat].hand) {
        const held = this.cards.get(id);
        if (held && held !== card) fly(held, start, dur, () => this.slotPose(afterLayout, held), { zone: seat });
      }
    };
    /** Collapses an opponent's hand into one stack before it spreads: nobody can follow a card by eye. */
    const regroup = (seat: number, gather: number, spread: number): void => {
      after.seats[seat].hand.forEach(({ id }, i) => {
        const held = this.cards.get(id);
        if (!held) return;
        if (held !== card) fly(held, gather, 150, () => this.gatherPose(seat, i), { zone: seat });
        // The new card lands on top; it takes its level in the stack before the spread, unseen
        else fly(held, spread - 20, 1, () => this.gatherPose(seat, i), { zone: seat });
        fly(held, spread, 200, () => this.slotPose(afterLayout, held), { zone: seat });
      });
    };
    const closeHand = (seat: number, start: number, dur: number): void => {
      const reordered =
        seat !== 0 && orderChanged(handIds(before.seats[seat].hand), handIds(after.seats[seat].hand));
      if (reordered) regroup(seat, start, start + 170);
      else slide(seat, start, dur);
    };

    if (beforeMode === 'draw') {
      // The other fans and the pile made room for the enlarged hand; they return as it closes
      const returning = [
        ...before.discarded.map(({ id }) => ({ id, zone: ZONE_PILE })),
        ...before.seats
          .filter(({ seat }) => seat !== drawer && seat !== target)
          .flatMap(({ seat, hand }) => hand.map(({ id }) => ({ id, zone: seat }))),
      ];
      for (const { id, zone } of returning) {
        const moved = this.cards.get(id);
        if (moved) fly(moved, MAKE_ROOM_BACK_AT, 260, () => this.slotPose(afterLayout, moved), { zone });
      }
    }

    // The card slides out of the hand first
    const pulled = createPose();
    copyPose(pulled, card.pose);
    pulled.pos
      .addScaledVector(this.tmpAxisY.set(0, 1, 0).applyQuaternion(pulled.quat), 0.4 * CARD_ASPECT * pulled.scale)
      .addScaledVector(this.camForward, -0.45);
    cues.push(this.cue(0, () => sfx?.('oldMaidDraw')));
    fly(card, 0, 150, () => pulled);

    let endMs: number;
    if (partner) {
      // Both cards meet in front of the drawer, open, and go to the pile together
      if (drawer === 0) {
        fly(card, 150, 330, () => this.showPose(drawer, -1, true), { lift: 0.3, reveal: true });
        fly(partner, 300, 220, () => this.showPose(drawer, 1, true), { lift: 0.3 });
      } else {
        const known = target === 0;
        fly(card, 150, 310, () => this.showPose(drawer, -1, known), { lift: 0.3 });
        fly(partner, 240, 230, () => this.showPose(drawer, 1, false), { lift: 0.3 });
        if (!known) fly(card, 480, 180, () => this.showPose(drawer, -1, true), { reveal: true });
        fly(partner, 480, 180, () => this.showPose(drawer, 1, true), { reveal: true });
      }
      cues.push(
        this.cue(630 * q, (now) => {
          sfx?.('oldMaidPair');
          const pose = this.showPose(drawer, 0, true);
          this.spawnSparkles(pose.pos, pose.scale, 12, now, speed);
        }),
      );
      for (const landed of [partner, card]) {
        fly(landed, 830, 320, () => this.slotPose(afterLayout, landed), { lift: 0.5, zone: ZONE_PILE });
      }
      closeHand(target, 380, 340);
      closeHand(drawer, 520, 300);
      endMs = 1170;
    } else if (drawer === 0) {
      // The player sees the card before it joins the hand
      const ghost = card.kind === 'ghost';
      const hold = ghost ? 430 : 200;
      fly(card, 150, 330, () => this.showPose(0, 0, true), { lift: 0.3, reveal: true });
      if (ghost) {
        cues.push(
          this.cue(400 * q, (now) => {
            sfx?.('oldMaidGhost');
            const pose = this.showPose(0, 0, true);
            this.spawnSmoke(pose.pos, pose.scale, now, speed);
            this.shakeStartMs = now;
          }),
        );
      }
      fly(card, 480 + hold, 260, () => this.slotPose(afterLayout, card), { zone: 0 });
      closeHand(target, 340, 340);
      slide(0, 420 + hold, 300);
      endMs = 750 + hold;
    } else {
      // The new card always joins an opponent's hand through the stack
      const lastIndex = after.seats[drawer].hand.length;
      if (target === 0) {
        fly(card, 150, 300, () => this.showPose(drawer, 0, true), { lift: 0.3 });
        fly(card, 570, 270, () => this.gatherPose(drawer, lastIndex), { zone: drawer, conceal: true });
        regroup(drawer, 690, 860);
        endMs = 1080;
      } else {
        fly(card, 150, 440, () => this.gatherPose(drawer, lastIndex), { lift: 1.1, zone: drawer });
        regroup(drawer, 440, 640);
        endMs = 900;
      }
      closeHand(target, 340, 300);
    }

    const outEnd = this.cueSeatsOut(cues, event.finishedSeats, (partner ? 960 : 720) * q, q, sfx);
    this.startAction({
      kind: 'play',
      totalMs: Math.max(endMs * q, outEnd),
      flights,
      cues,
      onSfx: sfx,
      relayout: () => {
        beforeLayout = this.layoutFor(before, beforeMode, true);
        afterLayout = this.layoutFor(after, 'idle', false);
        const slot = beforeLayout.slots.get(card.id);
        if (slot) copyPose(pulled, slot.pose);
      },
      base: (moved) => beforeLayout.slots.get(moved.id)?.pose ?? null,
    });
  }

  /** Gathers the player's hand and spreads it in the order of `after`. */
  playShuffle(
    after: OldMaidMatchSnapshot,
    speed: 1 | 2 = 1,
    onSfx?: OldMaidTable3DSfxCallback,
  ): void {
    if (this.disposed) return;
    this.clearRunningAnimations();
    const mode = this.mode;
    if (this.cards.size === 0) this.beginFrom(after, mode);
    this.snapshot = after;
    this.playerCount = after.playerCount;

    const q = 1 / (speed === 2 ? 2 : 1);
    const sfx = onSfx ?? null;
    let layout = this.layoutFor(after, mode, true);
    const flights: Flight[] = [];
    after.seats[0].hand.forEach(({ id }, i) => {
      const card = this.cards.get(id);
      if (!card) return;
      flights.push(
        this.flight(card, 0, 180 * q, () => this.gatherPose(0, i), { zone: 0 }),
        this.flight(card, 200 * q, (SHUFFLE_MS - 200) * q, () => this.slotPose(layout, card), { zone: 0 }),
      );
    });
    this.startAction({
      kind: 'play',
      totalMs: SHUFFLE_MS * q,
      flights,
      cues: [this.cue(0, () => sfx?.('oldMaidShuffle'))],
      onSfx: sfx,
      relayout: () => {
        layout = this.layoutFor(after, mode, true);
      },
      base: (card) => layout.slots.get(card.id)?.pose ?? null,
    });
  }

  /** Opening of a resumed match: every card glides from the middle to its place. */
  startOpeningAnimation(speed: 1 | 2 = 1): void {
    // A new match waits on its deck for `playDeal` instead
    if (this.disposed || !this.snapshot || this.action?.kind === 'deck') return;
    this.clearRunningAnimations();
    const mode = this.mode;
    const snapshot = this.snapshot;
    const q = 1 / (speed === 2 ? 2 : 1);
    let layout = this.layoutFor(snapshot, mode, true);
    const order = snapshot.seats
      .flatMap((seat) => seat.hand.map((held, i) => ({ id: held.id, delay: i / Math.max(1, seat.hand.length) })))
      .concat(snapshot.discarded.map((held) => ({ id: held.id, delay: 0 })));
    const deckIndex = new Map(order.map(({ id }, i) => [id, i]));
    const flights: Flight[] = [];
    for (const { id, delay } of order) {
      const card = this.cards.get(id);
      const slot = layout.slots.get(id);
      if (!card || !slot) continue;
      card.faceUp = false;
      card.zone = ZONE_PILE;
      card.moveDur = 0;
      copyPose(card.pose, this.deckPose(deckIndex.get(id)!));
      flights.push(
        this.flight(card, delay * OPENING_STAGGER_MS * q, OPENING_FLIGHT_MS * q, () => this.slotPose(layout, card), {
          lift: 0.5,
          zone: slot.zone,
          reveal: slot.faceUp,
        }),
      );
    }
    this.startAction({
      kind: 'opening',
      totalMs: (OPENING_STAGGER_MS + OPENING_FLIGHT_MS) * q,
      flights,
      cues: [],
      onSfx: null,
      relayout: () => {
        layout = this.layoutFor(snapshot, mode, true);
      },
      base: (card) => this.deckPose(deckIndex.get(card.id) ?? 0),
    });
  }

  stopOpeningAnimation(): void {
    if (this.disposed || this.action?.kind !== 'opening') return;
    this.cancelAction();
  }

  isOpeningAnimating(): boolean {
    return this.action?.kind === 'opening';
  }

  /** Lights at the winner's place while the last seat's ghost turns over; both come to rest. */
  startVictoryCelebration(winnerSeat: number, winnerColorIndex: LudoColorIndex, speed: 1 | 2 = 1): void {
    if (this.disposed) return;
    this.clearRunningAnimations();
    const v = this.victory;
    v.active = true;
    v.startTime = -1;
    v.elapsed = 0;
    v.winnerSeat = winnerSeat;
    v.colorIndex = winnerColorIndex;
    v.speed = speed === 2 ? 2 : 1;
    v.loserSeat = -1;
    v.ghostId = -1;
    v.settled = false;
    for (const seat of this.snapshot?.seats ?? []) {
      const ghost = seat.hand.find((card) => card.kind === 'ghost');
      if (!ghost) continue;
      v.loserSeat = seat.seat;
      v.ghostId = ghost.id;
    }
    this.needsRender = true;
  }

  stopVictoryCelebration(): void {
    if (this.disposed || !this.victory.active) return;
    this.victory.active = false;
    this.retarget(0);
    this.needsRender = true;
  }

  isAnimating(): boolean {
    return this.action?.kind === 'play';
  }

  /** Avatar centers. No card comes within `getSeatAvatarSize()` around them or in the 24 px below. */
  getSeatAnchors(): LudoBoard3DAnchors {
    const { width, height } = this.viewport;
    const m = this.metrics;
    const half = m.avatar * 0.5;
    const at = (x: number, y: number): LudoBoard3DAnchor => ({
      x: clamp(x, half + 2, Math.max(half + 2, width - half - 2)),
      y: clamp(y, half + 2, Math.max(half + 2, height - half - 2)),
      visible: true,
    });
    const center = at(m.centerX, m.pileY);

    let bottom: LudoBoard3DAnchor;
    let left: LudoBoard3DAnchor;
    let top: LudoBoard3DAnchor;
    let right: LudoBoard3DAnchor;
    if (m.portrait) {
      const arrowDepth = Math.round(Math.max(8, Math.min(12, m.avatar * 0.2)));
      const topCenterY = m.top + 4 + arrowDepth + half;
      const lower = this.portraitLowerBand(this.snapshot?.seats[0].hand.length ?? 5);
      const botCenterY = lower.bottom - 44 - half;
      bottom = at(m.left + 8 + half, botCenterY);
      left = at(m.left + 8 + arrowDepth + half, topCenterY);
      top = at(m.right - 8 - half, topCenterY);
      right = at(m.right - 8 - arrowDepth - half, botCenterY);
    } else {
      const leftX = m.left - 8 - half;
      const rightX = m.right + 8 + half;
      const step = m.avatar + SEAT_LABEL_H + 4;
      bottom = at(leftX, m.bottom - SEAT_LABEL_H - half);
      left = at(leftX, Math.min(m.pileY, bottom.y - step));
      top = at(rightX, m.top + half + 2);
      right = at(rightX, Math.max(m.pileY, top.y + step));
    }
    if (this.playerCount === 2) {
      return { seat0: bottom, seat1: top, seat2: null, seat3: null, center };
    }
    return { seat0: bottom, seat1: left, seat2: top, seat3: right, center };
  }

  /** The area between the avatars that the cards keep to, in CSS pixels, and the player's hand bands. */
  getCardArea(): {
    left: number;
    top: number;
    right: number;
    bottom: number;
    handTop: number;
    raisedHandTop: number;
    lowerBandTop: number;
    lowerBandBottom: number;
  } {
    const { left, top, right, bottom, portrait } = this.metrics;
    const hand = this.playerHandBox();
    const handTop = hand.top - hand.h * OFFER_LIFT;
    const raisedHandTop = hand.top - hand.h * (OFFER_LIFT + RAISE);
    if (portrait) {
      const lower = this.portraitLowerBand(this.snapshot?.seats[0].hand.length ?? 0);
      return {
        left,
        top,
        right,
        bottom,
        handTop,
        raisedHandTop: lower.raisedHandTop,
        lowerBandTop: lower.top,
        lowerBandBottom: lower.bottom,
      };
    }
    return {
      left,
      top,
      right,
      bottom,
      handTop,
      raisedHandTop,
      lowerBandTop: raisedHandTop - 52,
      lowerBandBottom: raisedHandTop - 6,
    };
  }

  /** Side of the square kept free around each seat anchor, in CSS pixels. */
  getSeatAvatarSize(): number {
    return this.metrics.avatar;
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
    let changed = this.flushAtlas(now);

    if (this.action && this.action.kind !== 'deck') {
      this.stepAction(this.action, now);
      changed = true;
    }
    const settling = this.stepSettles(now);
    if (settling) changed = true;
    if (this.particles.length > 0) {
      // The frame after the last one expires still has to be drawn without it
      this.particles = this.particles.filter((p) => now < p.startMs + p.durationMs);
      changed = true;
    }
    if (this.stepShake(now)) changed = true;
    if (this.victory.active) {
      const moving = !this.victory.settled;
      if (moving || changed || this.needsRender) this.stepVictory(now, animated);
      if (moving) changed = true;
    }

    if (!this.visible) return false;

    // The golden frame of the selected card is the only idle effect
    const allowIdlePulse = !paused && animated && this.haloCard() !== null;
    const pulseDue = allowIdlePulse && this.idlePulse.due(idleNow, pulseFps);
    if (pulseDue || changed || this.needsRender) {
      if (allowIdlePulse) this.idlePulse.commit(idleNow, pulseFps);
      this.composeFrame(now, animated ? 0.5 + 0.5 * Math.sin(idleNow * 0.0052) : 1);
      this.needsRender = true;
    }

    return this.needsRender || !this.bufferFits();
  }

  render(): void {
    if (this.disposed || !this.visible) return;
    this.host.syncGraphicsIfNeeded();
    if (this.contextLost || this.host.contextLost || this.renderer.getContext().isContextLost()) {
      return;
    }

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
    // Keeps the colors of the painted cards, which the filmic curve would wash out
    r.toneMapping = T.NeutralToneMapping;
    r.toneMappingExposure = 1;
    r.shadowMap.enabled = false;
    r.setClearColor(this.clearColor, 1);

    r.render(this.scene, this.camera);
    if (!this.effectShadersCompiled) {
      // Compiles materials that are still hidden, before the state below is restored: tone mapping
      // and output color space are part of the program key.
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
    this.action = null;
    this.victory.active = false;
    this.particles = [];
    this.pendingRaiseSfx = null;

    if (this.visible) {
      this.visible = false;
      this.host.hideCanvas();
    }

    this.unsubscribeHost?.();
    this.unsubscribeHost = null;
    this.unsubscribeGraphics?.();
    this.unsubscribeGraphics = null;

    this.cards.clear();
    this.cardBatch.mesh.dispose();
    this.shadowBatch.mesh.dispose();
    this.effectBatch.mesh.dispose();

    for (const geo of this.ownedGeometries) geo.dispose();
    this.ownedGeometries.length = 0;
    for (const mat of this.ownedMaterials) mat.dispose();
    this.ownedMaterials.length = 0;
    for (const tex of this.ownedTextures) tex.dispose();
    this.ownedTextures.length = 0;
    this.tableTexture?.dispose();
    this.tableTexture = null;
    // Also cancels the pending retries of pictures that never arrived
    for (const tex of this.artTextures) tex.dispose();
    this.artTextures.clear();
    for (const canvas of this.ownedCanvases) {
      canvas.width = 0;
      canvas.height = 0;
    }
    this.ownedCanvases.length = 0;
    this.scene.clear();
  }

  // ── Resources ──────────────────────────────────────────────────────────────

  private trackGeo<G extends T.BufferGeometry>(geo: G): G {
    this.ownedGeometries.push(geo);
    return geo;
  }

  private trackMat<M extends T.Material>(mat: M): M {
    this.ownedMaterials.push(mat);
    return mat;
  }

  private trackCanvasTexture(canvas: HTMLCanvasElement): T.CanvasTexture {
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    texture.generateMipmaps = true;
    texture.minFilter = T.LinearMipmapLinearFilter;
    texture.magFilter = T.LinearFilter;
    texture.anisotropy = this.maxAnisotropy();
    this.ownedCanvases.push(canvas);
    this.ownedTextures.push(texture);
    return texture;
  }

  private loadArtwork(): void {
    const table = loadTexture(TABLE_ART, () => {
      if (this.disposed) return;
      this.tableTextureReady = true;
      this.tableMaterial.map = table;
      this.tableMaterial.needsUpdate = true;
      this.needsRender = true;
    });
    table.colorSpace = T.SRGBColorSpace;
    table.anisotropy = this.maxAnisotropy();
    this.tableTexture = table;

    for (const kind of FACE_KINDS) {
      this.loadCardArt(cardArt(kind), (ctx, image) => drawCardFace(ctx, kind, image));
    }
    this.loadCardArt(BACK_ART, drawCardBack);
  }

  private loadCardArt(
    path: string,
    draw: (ctx: CanvasRenderingContext2D, image: CanvasImageSource) => void,
  ): void {
    const art = loadTexture(path, (texture) => {
      if (this.disposed) return;
      if (this.atlasContext) draw(this.atlasContext, texture.image as CanvasImageSource);
      this.artTextures.delete(texture);
      texture.dispose();
      this.atlasDirty = true;
    });
    this.artTextures.add(art);
  }

  private flushAtlas(now: number): boolean {
    if (!this.atlasDirty) return false;
    if (this.atlasDirtySince < 0) this.atlasDirtySince = now;
    if (this.artTextures.size > 0 && now - this.atlasDirtySince < ATLAS_FLUSH_MS) return false;
    this.atlasDirty = false;
    this.atlasDirtySince = -1;
    this.atlasTexture.needsUpdate = true;
    return true;
  }

  private adoptRenderer(renderer: T.WebGLRenderer): void {
    this.renderer = renderer;
    this.contextLost = false;
    this.effectShadersCompiled = false;
    this.refreshTexturesForRenderer();
    if (this.visible) this.fitBuffer();
    this.needsRender = true;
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
    if (this.tableTexture) {
      this.tableTexture.anisotropy = aniso;
      if (this.tableTextureReady) this.tableTexture.needsUpdate = true;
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

  // ── Camera, table & layout metrics ─────────────────────────────────────────

  /** The camera never moves: every card place is computed in CSS pixels and projected back into the scene. */
  private updateCamera(): void {
    const { width, height } = this.viewport;
    const pitch = T.MathUtils.degToRad(CAMERA_PITCH_DEG);
    this.camera.aspect = width / height;
    this.camera.position.set(0, Math.sin(pitch) * CAMERA_DISTANCE, Math.cos(pitch) * CAMERA_DISTANCE);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
    this.camera.matrixWorld.extractBasis(this.camRight, this.camUp, this.camForward);
    this.camForward.negate();
    this.pixelUnit = (2 * Math.tan(T.MathUtils.degToRad(CAMERA_FOV) * 0.5)) / height;
    this.computeMetrics();
    this.fitTable();
  }

  private computeMetrics(): void {
    const { width, height, topReserved, bottomReserved, leftInset, rightInset } = this.viewport;
    let left = leftInset;
    let right = width - rightInset;
    let top = topReserved;
    let bottom = height - bottomReserved;
    if (right - left < 160) {
      left = 0;
      right = width;
    }
    if (bottom - top < 160) {
      top = 0;
      bottom = height;
    }
    const sw = right - left;
    const sh = bottom - top;
    // Same split as the club's table layout, which decides where the avatars go
    const portrait = !(width > height && width >= 600);
    const uiScale = portrait
      ? clamp(Math.min(sw / 390, height / 844), 0.8, 1.25)
      : clamp(Math.min(sw / 1280, height / 720), 0.78, 1.35);
    const smallW = portrait ? clamp(sw * 0.092, 27, 42) : clamp(sh * 0.105, 32, 72);
    const pileW = portrait ? clamp(sw * 0.135, 42, 68) : clamp(sh * 0.14, 42, 104);
    const avatar = portrait
      ? clamp(Math.round(54 * uiScale), 44, 66)
      : height < 460
        ? clamp(Math.round(height * 0.165), 58, 68)
        : clamp(Math.round(height * 0.115), 72, 100);
    const handW = portrait ? clamp(sw * 0.18, 50, 96) : clamp(sh * 0.2, 50, 150);
    let pileY: number;
    if (portrait) {
      const estHandH = handW * CARD_ASPECT;
      const estLowerTop = bottom - 4 - estHandH * (1 + OFFER_LIFT + RAISE) - 6 - Math.max(96, avatar + 46);
      const topFanBottom = top + 4 + smallW * CARD_ASPECT + 10;
      const minPileY = topFanBottom + pileW * 0.75;
      pileY = clamp((topFanBottom + estLowerTop) * 0.5, minPileY, Math.max(minPileY, estLowerTop - pileW * 0.75));
    } else {
      pileY = Math.max(top + sh * 0.41, top + smallW * 1.5 + pileW * 0.75 + 12);
    }
    this.metrics = {
      portrait,
      left,
      right,
      top,
      bottom,
      centerX: (left + right) * 0.5,
      pileY,
      avatar,
      handW,
      smallW,
      pileW,
      showW: portrait ? clamp(sw * 0.2, 56, 96) : clamp(sh * 0.2, 56, 140),
    };
  }

  /** Bottom Y of the upper portrait seat plates (avatar + top arrow + name + card count). */
  private portraitUpperAvatarBottom(): number {
    const m = this.metrics;
    const arrowDepth = Math.round(Math.max(8, Math.min(12, m.avatar * 0.2)));
    return m.top + 2 + arrowDepth + 2 + m.avatar + 46;
  }

  /** Lower portrait band above the player's hand that holds Seat 0 / Seat 3 avatars and middle buttons. */
  private portraitLowerBand(playerHandCount: number): { top: number; bottom: number; raisedHandTop: number } {
    const m = this.metrics;
    const hand = this.handBox(Math.max(1, playerHandCount));
    const raisedHandTop = hand.top - hand.h * (OFFER_LIFT + RAISE);
    const bottom = raisedHandTop - 6;
    const bandH = Math.max(96, m.avatar + 46);
    return { top: bottom - bandH, bottom, raisedHandTop };
  }

  /** Stretches the tabletop over the visible part of the plane and crops the picture to its shape. */
  private fitTable(): void {
    const { width, height } = this.viewport;
    const margin = 24;
    const corners = [
      this.tablePoint(-margin, -margin),
      this.tablePoint(width + margin, -margin),
      this.tablePoint(-margin, height + margin),
      this.tablePoint(width + margin, height + margin),
    ];
    const minX = Math.min(...corners.map((c) => c.x));
    const maxX = Math.max(...corners.map((c) => c.x));
    const minZ = Math.min(...corners.map((c) => c.z));
    const maxZ = Math.max(...corners.map((c) => c.z));
    const w = maxX - minX;
    const d = maxZ - minZ;
    this.tableMesh.position.set((minX + maxX) * 0.5, 0, (minZ + maxZ) * 0.5);
    this.tableMesh.scale.set(w, 1, d);

    // A tall view turns the wide picture by a quarter, so it is not enlarged more than necessary
    const turned = d > w;
    const aspect = turned ? d / w : w / d;
    const spanU = Math.min(1, aspect / TABLE_ART_ASPECT);
    const spanV = Math.min(1, TABLE_ART_ASPECT / aspect);
    const pos = this.tableMesh.geometry.getAttribute('position');
    const uv = this.tableMesh.geometry.getAttribute('uv');
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      if (turned) uv.setXY(i, 0.5 + z * spanU, 0.5 + x * spanV);
      else uv.setXY(i, 0.5 + x * spanU, 0.5 - z * spanV);
    }
    uv.needsUpdate = true;
  }

  /** The point of the tabletop under a CSS pixel, with the world size of one pixel there. */
  private tablePoint(x: number, y: number): { x: number; z: number; unit: number } {
    const { width, height } = this.viewport;
    const dir = this.tmpPos
      .copy(this.camForward)
      .addScaledVector(this.camRight, (x - width * 0.5) * this.pixelUnit)
      .addScaledVector(this.camUp, (height * 0.5 - y) * this.pixelUnit);
    const depth = -this.camera.position.y / dir.y;
    return {
      x: this.camera.position.x + dir.x * depth,
      z: this.camera.position.z + dir.z * depth,
      unit: depth * this.pixelUnit,
    };
  }

  /** A card that faces the camera, `width` CSS pixels wide with its center on the given pixel. */
  private screenPose(x: number, y: number, depth: number, width: number, roll: number, front: boolean): Pose {
    const view = this.viewport;
    const unit = depth * this.pixelUnit;
    const pose = createPose();
    pose.pos
      .copy(this.camera.position)
      .addScaledVector(this.camForward, depth)
      .addScaledVector(this.camRight, (x - view.width * 0.5) * unit)
      .addScaledVector(this.camUp, (view.height * 0.5 - y) * unit);
    pose.quat.copy(this.camera.quaternion);
    pose.quat.multiply(this.tmpRoll.setFromAxisAngle(this.tmpAxisZ.set(0, 0, 1), roll));
    if (!front) pose.quat.multiply(this.flipQuat);
    pose.scale = width * unit;
    return pose;
  }

  /** A card lying on the table whose top edge points along (dirX, dirZ). */
  private flatPose(
    x: number,
    y: number,
    z: number,
    dirX: number,
    dirZ: number,
    scale: number,
    front: boolean,
  ): Pose {
    const pose = createPose();
    pose.pos.set(x, y, z);
    this.tmpAxisY.set(dirX, 0, dirZ);
    this.tmpAxisZ.set(0, front ? 1 : -1, 0);
    this.tmpAxisX.crossVectors(this.tmpAxisY, this.tmpAxisZ);
    pose.quat.setFromRotationMatrix(this.tmpMatrix.makeBasis(this.tmpAxisX, this.tmpAxisY, this.tmpAxisZ));
    pose.scale = scale;
    return pose;
  }

  /** Row layout of the player's hand. */
  private handBox(count: number): HandBox {
    const m = this.metrics;
    const avail = m.right - m.left - 8 - (m.portrait ? 0 : HAND_END_GAP * 2);
    let w = m.handW;
    let rows = 1;
    let cols = Math.max(1, count);
    if (count > 7 && (avail - w) / (count - 1) < 44) {
      rows = 2;
      cols = Math.ceil(count / 2);
      w = Math.min(w, Math.max(44, (m.bottom - m.top) * 0.15));
    }
    if (cols > 1) w = Math.max(36, Math.min(w, avail - 40 * (cols - 1)));
    const h = w * CARD_ASPECT;
    const pitch = cols > 1 ? Math.min((avail - w) / (cols - 1), Math.max(w * 1.04, MIN_PITCH_PX)) : 0;
    const sag = w * (rows === 1 ? 0.13 : 0.05) * Math.min(1, cols / 7);
    const rowStep = h * 0.78;
    const cyFront = m.bottom - 4 - sag - h * 0.5;
    return { rows, cols, w, h, pitch, sag, rowStep, cyFront, top: cyFront - (rows - 1) * rowStep - h * 0.5 };
  }

  private playerHandBox(): HandBox {
    return this.handBox(this.snapshot?.seats[0].hand.length ?? 0);
  }

  private seatCenter(seat: number): { x: number; y: number } {
    const m = this.metrics;
    const smallH = m.smallW * CARD_ASPECT;
    switch (seatSide(seat, this.playerCount)) {
      case 'left':
        return { x: m.left + 4 + smallH * 0.5, y: m.pileY };
      case 'right':
        return { x: m.right - 4 - smallH * 0.5, y: m.pileY };
      case 'top':
        return {
          x: m.centerX,
          y: m.top + 4 + smallH * 0.5,
        };
      default: {
        const box = this.playerHandBox();
        return { x: m.centerX, y: (box.top + m.bottom) * 0.5 };
      }
    }
  }

  /** Widest the fan of the seat across the table gets, first card center to last. */
  private topFanSpan(): number {
    const m = this.metrics;
    return (m.right - m.left) * (m.portrait ? 0.30 : 0.36);
  }

  // ── Card places ────────────────────────────────────────────────────────────

  /** Resting place of every card. `raised` leaves out raised cards when false. */
  private layoutFor(snapshot: OldMaidMatchSnapshot, mode: OldMaidTableMode, raised: boolean): Layout {
    const layout: Layout = { slots: new Map(), hits: [], selected: null };
    const plan = mode === 'draw' ? this.drawPlan(snapshot) : null;
    for (const seat of snapshot.seats) {
      const raisedId = raised ? seat.raisedCardId : null;
      if (seat.seat === 0) this.layoutPlayerHand(layout, seat.hand, mode, raisedId);
      else if (plan && seat.seat === snapshot.targetSeat) {
        this.layoutEnlargedHand(layout, plan, seat.seat, seat.hand, raisedId);
      } else {
        this.layoutOpponentHand(layout, seat.seat, seat.hand, raisedId, plan?.fans.get(seat.seat) ?? this.fanPlace(seat.seat));
      }
    }
    this.layoutPile(layout, snapshot.discarded, plan?.pile ?? this.pilePlace());
    return layout;
  }

  private layoutPlayerHand(
    layout: Layout,
    hand: readonly OldMaidCard[],
    mode: OldMaidTableMode,
    raisedId: number | null,
  ): void {
    const box = this.handBox(hand.length);
    const offerLift = mode === 'offer' ? box.h * OFFER_LIFT : 0;
    const depthStep = box.w * HAND_DEPTH * this.pixelUnit * CARD_T * 1.35;
    hand.forEach((card, i) => {
      const front = box.rows === 1 || i >= box.cols;
      const rowCount = box.rows === 1 ? hand.length : front ? hand.length - box.cols : box.cols;
      const j = box.rows === 1 || !front ? i : i - box.cols;
      const half = (rowCount - 1) * 0.5;
      const t = half > 0 ? (j - half) / half : 0;
      const roll = -t * Math.min(0.11, rowCount * 0.014) * (box.rows === 1 ? 1 : 0.5);
      const x = this.metrics.centerX + (j - half) * box.pitch;
      const y = box.cyFront - (front ? 0 : box.rowStep) + t * t * box.sag - offerLift;
      const lift = card.id === raisedId ? box.h * RAISE : 0;
      layout.slots.set(card.id, {
        pose: this.screenPose(
          x - Math.sin(roll) * lift,
          y - Math.cos(roll) * lift,
          HAND_DEPTH - i * depthStep,
          box.w,
          roll,
          true,
        ),
        zone: 0,
        faceUp: true,
      });
      if (mode === 'offer') {
        // A raised card also answers where it stood before
        layout.hits.push({
          id: card.id,
          x: x - Math.sin(roll) * lift * 0.5,
          y: y - Math.cos(roll) * lift * 0.5,
          halfW: Math.max(box.w, box.pitch) * 0.5,
          halfH: (box.h + lift) * 0.5,
          roll,
        });
      }
    });
  }

  private fanPlace(seat: number): GroupPlace {
    const m = this.metrics;
    let size: number;
    if (seatSide(seat, this.playerCount) === 'top') {
      size = this.topFanSpan();
    } else if (m.portrait) {
      const upperBot = this.portraitUpperAvatarBottom();
      const lowerTop = this.portraitLowerBand(this.snapshot?.seats[0].hand.length ?? 5).top;
      const avail = Math.max(40, lowerTop - upperBot - m.smallW * 1.45 - 16);
      size = Math.min((m.bottom - m.top) * 0.24, avail);
    } else {
      size = (m.bottom - m.top) * 0.32;
    }
    return { ...this.seatCenter(seat), size, hidden: false };
  }

  private pilePlace(): GroupPlace {
    const m = this.metrics;
    return { x: m.centerX, y: m.pileY, size: m.pileW, hidden: false };
  }

  /**
   * The enlarged hand stands right above the player's hand with the button band in between. The other
   * cards keep clear of it: in portrait they close up above it; in landscape the fans stay and the pile
   * takes the place the drawn hand left. What finds no room fades out for the turn.
   */
  private drawPlan(snapshot: OldMaidMatchSnapshot): DrawPlan {
    const m = this.metrics;
    const target = snapshot.targetSeat;
    const count = Math.max(1, snapshot.seats[target].hand.length);
    const targetSide = seatSide(target, this.playerCount);
    const cardsAt = (side: SeatSide): number =>
      snapshot.seats.find(
        ({ seat }) => seat !== 0 && seat !== target && seatSide(seat, this.playerCount) === side,
      )?.hand.length ?? 0;
    const smallH = m.smallW * CARD_ASPECT;
    const hasPile = snapshot.discarded.length > 0;
    // Reach of the pile on screen from its base point, in card widths; the stack grows upward
    const pileUp = 0.7 + 0.012 * Math.ceil(snapshot.discarded.length / 2);
    const pileDown = 0.7;
    const pileHalf = 1.1;
    // A pile this wide is no taller than the fans
    const vacantW = Math.min(m.smallW, m.pileW, smallH / (pileUp + pileDown));
    const cardReach = m.smallW * 1.45;

    // 1. The enlarged hand
    let room = 0;
    if (!m.portrait) {
      const need = (side: 'left' | 'right'): number =>
        cardsAt(side) > 0 ? smallH * 1.25 : hasPile && targetSide === side ? vacantW * pileHalf * 2 : 0;
      const widest = Math.max(need('left'), need('right'));
      if (widest > 0) room = widest + CLEAR_GAP + 4;
    }
    const fullW = m.right - m.left - 8;
    const rows = count > 7 && (fullW - room * 2) / count < MIN_PITCH_PX ? 2 : 1;
    const cols = rows === 2 ? Math.ceil(count / 2) : count;
    if ((fullW - room * 2) / cols < SIDE_ROOM_PITCH_PX) room = 0;
    const avail = fullW - room * 2;
    const lowerBand = m.portrait ? this.portraitLowerBand(snapshot.seats[0].hand.length) : null;
    const upperAvatarBot = m.portrait ? this.portraitUpperAvatarBottom() : m.top + 4;
    const areaBottom = lowerBand
      ? lowerBand.top - 8
      : this.handBox(snapshot.seats[0].hand.length).top - 8 - CONFIRM_BAND;
    const blockOf = (lift: number): number =>
      rows * (1 + lift) + (rows - 1) * ENLARGED_ROW_GAP + SELECTED_GROW;
    // Tops of the area, from the one that leaves room for all other cards to the one that leaves none
    const tops = [m.top + 4];
    const topRowBottom = m.top + 4 + smallH;
    const topCards = cardsAt('top');
    if (m.portrait) {
      tops.unshift(upperAvatarBot + 6);
    } else if (topCards > 0 || (hasPile && targetSide === 'top')) {
      tops.unshift(topRowBottom + CLEAR_GAP + 1);
    }
    if (m.portrait) {
      const sideCards = Math.max(cardsAt('left'), cardsAt('right'));
      const second = Math.max(
        hasPile ? (pileUp + pileDown) * vacantW : 0,
        sideCards > 0 ? cardReach + (sideCards - 1) * MIN_FAN_STEP_PX : 0,
      );
      tops.unshift(Math.max(upperAvatarBot + 6, topRowBottom + CLEAR_GAP) + second + CLEAR_GAP + 1);
    }
    const comfortable = COMFORT_ENLARGED_W * CARD_ASPECT * blockOf(MIN_ENLARGED_LIFT);
    const areaTop = tops.find((y) => areaBottom - y >= comfortable) ?? (m.portrait ? upperAvatarBot + 6 : m.top + 4);
    const areaH = Math.max(1, areaBottom - areaTop);
    const maxW = Math.min(
      m.portrait ? 92 : clamp((m.bottom - m.top) * 0.2, 56, 150),
      avail / cols / 1.06,
    );
    // A low area first flattens the raise and the selection, then makes the cards smaller
    const flattest = areaH / (Math.min(maxW, 44) * CARD_ASPECT);
    const lift = clamp(
      (flattest - (rows - 1) * ENLARGED_ROW_GAP - SELECTED_GROW) / rows - 1,
      MIN_ENLARGED_LIFT,
      RAISE + SELECT_RAISE,
    );
    const w = Math.max(MIN_ENLARGED_W, Math.min(maxW, areaH / blockOf(lift) / CARD_ASPECT));
    const h = w * CARD_ASPECT;
    const pitch = Math.max(w * 1.06, Math.min(avail / cols, MIN_PITCH_PX));
    // A card lifted in the lower row ends below the upper row
    const rowStep = h * (1 + lift + ENLARGED_ROW_GAP);
    const block = h * blockOf(lift);
    const bottom = areaBottom - (m.portrait ? 0 : Math.max(0, areaH - block) * 0.5);
    const top = bottom - block;
    const left = m.centerX - cols * pitch * 0.5;
    const right = m.centerX + cols * pitch * 0.5;
    const ceiling = top - CLEAR_GAP;
    const clear = (x0: number, x1: number, y1: number): boolean =>
      y1 <= ceiling || x1 <= left - CLEAR_GAP * 0.5 || x0 >= right + CLEAR_GAP * 0.5;

    // 2. The other fans
    const fans = new Map<number, GroupPlace>();
    let topFanShown = false;
    for (const { seat, hand } of snapshot.seats) {
      if (seat === 0 || seat === target || hand.length === 0) continue;
      const place = this.fanPlace(seat);
      const side = seatSide(seat, this.playerCount);
      const span = Math.min((hand.length - 1) * m.smallW * FAN_STEP, place.size);
      if (side === 'top') {
        const half = span * 0.5 + m.smallW * 0.85;
        topFanShown = clear(place.x - half, place.x + half, topRowBottom);
        fans.set(seat, { ...place, hidden: !topFanShown });
      } else if (m.portrait) {
        // Side fans keep below the upper corner avatars and above the enlarged hand
        const colTop = Math.max(m.top + 4, upperAvatarBot + 6);
        const free = ceiling - colTop - cardReach;
        const hidden = free < Math.min(span, (hand.length - 1) * MIN_FAN_STEP_PX);
        const size = Math.min(span, Math.max(0, free));
        const half = (size + cardReach) * 0.5;
        fans.set(
          seat,
          hidden ? { ...place, hidden } : { x: place.x, y: clamp(place.y, colTop + half, ceiling - half), size, hidden },
        );
      } else {
        const half = smallH * 0.75;
        fans.set(seat, { ...place, hidden: !clear(place.x - half, place.x + half, place.y + span * 0.5 + m.smallW * 0.7) });
      }
    }

    // 3. The pile
    let pile: GroupPlace = { ...this.pilePlace(), hidden: true };
    if (m.portrait) {
      const colTop = topFanShown ? topRowBottom + CLEAR_GAP : m.top + 4;
      const size = [m.pileW, vacantW].find((width) => colTop + (pileUp + pileDown) * width <= ceiling);
      if (size !== undefined) {
        const y = clamp(m.pileY, colTop + pileUp * size, ceiling - pileDown * size);
        pile = { x: m.centerX, y, size, hidden: false };
      }
    } else {
      const half = pileHalf * vacantW;
      const x =
        targetSide === 'left' ? m.left + 4 + half : targetSide === 'right' ? m.right - 4 - half : m.centerX;
      const y = targetSide === 'top' ? m.top + 4 + pileUp * vacantW : m.pileY;
      if (clear(x - half, x + half, y + pileDown * vacantW)) pile = { x, y, size: vacantW, hidden: false };
    }

    return {
      cols,
      w,
      h,
      pitch,
      lift,
      rowStep,
      firstY: bottom - h * 0.5 - (rows - 1) * rowStep,
      left,
      right,
      confirmY: lowerBand ? (lowerBand.top + lowerBand.bottom) * 0.5 : bottom + CONFIRM_BAND * 0.5,
      fans,
      pile,
    };
  }

  /** The hand the player draws from: large, side by side without overlap, backs to the camera. */
  private layoutEnlargedHand(
    layout: Layout,
    plan: DrawPlan,
    seat: number,
    hand: readonly OldMaidCard[],
    raisedId: number | null,
  ): void {
    const m = this.metrics;
    const { cols, w, h, pitch, rowStep, firstY, confirmY, left: handLeft, right: handRight } = plan;
    const raise = plan.lift * (RAISE / (RAISE + SELECT_RAISE));
    const depthStep = w * ENLARGED_DEPTH * this.pixelUnit * CARD_T * 1.35;

    hand.forEach((card, i) => {
      const row = i < cols ? 0 : 1;
      const rowCount = row === 0 ? cols : hand.length - cols;
      const x = m.centerX + (i - row * cols - (rowCount - 1) * 0.5) * pitch;
      const y = firstY + row * rowStep;
      const selected = card.id === this.selectedId;
      const lift = h * ((card.id === raisedId ? raise : 0) + (selected ? plan.lift - raise : 0));
      const shownW = selected ? w * 1.06 : w;
      layout.slots.set(card.id, {
        pose: this.screenPose(
          x,
          y - lift,
          ENLARGED_DEPTH - i * depthStep - (selected ? 0.5 : 0),
          shownW,
          0,
          false,
        ),
        zone: seat,
        faceUp: false,
      });
      layout.hits.push({ id: card.id, x, y: y - lift * 0.5, halfW: pitch * 0.5, halfH: (h + lift) * 0.5, roll: 0 });
      if (selected) {
        const shownH = shownW * CARD_ASPECT;
        layout.selected = {
          x, y: y - lift - shownH * 0.5, width: shownW, height: shownH, confirmY, handLeft, handRight,
        };
      }
    });
  }

  /** A small fan on the table, backs up, opening toward the middle. */
  private layoutOpponentHand(
    layout: Layout,
    seat: number,
    hand: readonly OldMaidCard[],
    raisedId: number | null,
    place: GroupPlace,
  ): void {
    const m = this.metrics;
    const count = hand.length;
    if (count === 0) return;
    const side = seatSide(seat, this.playerCount);
    const origin = this.tablePoint(place.x, place.y);
    const scale = m.smallW * origin.unit;
    const step = (count > 1 ? Math.min(m.smallW * FAN_STEP, place.size / (count - 1)) : 0) * origin.unit;
    const [vx, vz] = side === 'top' ? [0, 1] : side === 'left' ? [1, 0] : [-1, 0];
    const [ux, uz] = side === 'top' ? [1, 0] : [0, 1];
    const half = (count - 1) * 0.5;
    const spread = Math.min(0.3, count * 0.03);
    hand.forEach((card, i) => {
      const t = half > 0 ? (i - half) / half : 0;
      const angle = t * spread;
      const dirX = vx * Math.cos(angle) + ux * Math.sin(angle);
      const dirZ = vz * Math.cos(angle) + uz * Math.sin(angle);
      const along = (i - half) * step;
      const out = (card.id === raisedId ? 0.36 * CARD_ASPECT * scale : 0) - t * t * spread * 0.35 * scale;
      const pose = this.flatPose(
        origin.x + ux * along + dirX * out,
        FLAT_CARD_Y + i * CARD_T * scale * 1.3,
        origin.z + uz * along + dirZ * out,
        dirX,
        dirZ,
        scale,
        false,
      );
      if (place.hidden) pose.opacity = 0;
      layout.slots.set(card.id, { pose, zone: seat, faceUp: false });
    });
  }

  private layoutPile(layout: Layout, discarded: readonly OldMaidCard[], place: GroupPlace): void {
    const origin = this.tablePoint(place.x, place.y);
    const scale = place.size * origin.unit;
    discarded.forEach((card, i) => {
      const level = Math.floor(i / 2);
      const side = i % 2 === 0 ? -1 : 1;
      // A slight, repeatable turn per level so the stack looks laid by hand
      const angle = Math.sin(level * 2.4 + side) * 0.03;
      const pose = this.flatPose(
        origin.x + side * 0.55 * scale,
        FLAT_CARD_Y + level * CARD_T * scale * 1.15,
        origin.z,
        Math.sin(angle),
        -Math.cos(angle),
        scale,
        true,
      );
      if (place.hidden) pose.opacity = 0;
      layout.slots.set(card.id, { pose, zone: ZONE_PILE, faceUp: true });
    });
  }

  private slotPose(layout: Layout, card: CardVis): Pose {
    return layout.slots.get(card.id)?.pose ?? card.pose;
  }

  private deckPose(index: number): Pose {
    const m = this.metrics;
    const origin = this.tablePoint(m.centerX, m.pileY);
    const scale = m.pileW * origin.unit;
    return this.flatPose(origin.x, FLAT_CARD_Y + index * CARD_T * scale * 1.05, origin.z, 0, -1, scale, false);
  }

  /** The whole hand stacked in one place, `index` counting from the bottom. */
  private gatherPose(seat: number, index: number): Pose {
    const m = this.metrics;
    const center = this.seatCenter(seat);
    if (seat === 0) {
      const box = this.playerHandBox();
      const depthStep = box.w * HAND_DEPTH * this.pixelUnit * CARD_T * 1.35;
      return this.screenPose(center.x, center.y, HAND_DEPTH - index * depthStep, box.w, 0, true);
    }
    const origin = this.tablePoint(center.x, center.y);
    const scale = m.smallW * origin.unit;
    const side = seatSide(seat, this.playerCount);
    return this.flatPose(
      origin.x,
      FLAT_CARD_Y + index * CARD_T * scale * 1.3,
      origin.z,
      side === 'left' ? 1 : side === 'right' ? -1 : 0,
      side === 'top' ? 1 : 0,
      scale,
      false,
    );
  }

  /** A large card facing the camera in front of a seat; `slot` -1 and 1 are the two halves of a pair. */
  private showPose(seat: number, slot: -1 | 0 | 1, front: boolean): Pose {
    const m = this.metrics;
    const w = m.showW;
    const h = w * CARD_ASPECT;
    let { x, y } = this.seatCenter(seat);
    if (seat === 0) {
      y = this.playerHandBox().top - h * 0.45;
    } else {
      x = lerp(x, m.centerX, 0.4);
      y = lerp(y, m.pileY, 0.5);
    }
    x = clamp(x, m.left + w * 1.12, Math.max(m.left + w * 1.12, m.right - w * 1.12));
    y = clamp(y, m.top + h * 0.5 + 4, Math.max(m.top + h * 0.5 + 4, m.bottom - h * 0.5 - 4));
    const depth = SHOW_DEPTH - (slot + 1) * 0.06;
    return this.screenPose(x + slot * 0.53 * w, y, depth, w, -slot * 0.05, front);
  }

  // ── State synchronization ──────────────────────────────────────────────────

  private ensureCards(snapshot: OldMaidMatchSnapshot): Set<CardVis> {
    const created = new Set<CardVis>();
    const ensure = (card: OldMaidCard): void => {
      // The same id can mean another kind in a match with a different deck
      if (this.cards.get(card.id)?.kind === card.kind) return;
      const vis: CardVis = {
        id: card.id,
        kind: card.kind,
        pose: createPose(),
        from: createPose(),
        to: createPose(),
        moveStart: -1,
        moveDur: 0,
        zone: ZONE_PILE,
        faceUp: false,
      };
      this.cards.set(card.id, vis);
      created.add(vis);
    };
    for (const seat of snapshot.seats) seat.hand.forEach(ensure);
    snapshot.discarded.forEach(ensure);
    return created;
  }

  /** Moves every card to its place in the current state, at once when `durMs` is 0. */
  private retarget(durMs: number, onSfx?: OldMaidTable3DSfxCallback | null): void {
    const snapshot = this.snapshot;
    if (!snapshot) return;
    const created = this.ensureCards(snapshot);
    const layout = this.layoutFor(snapshot, this.mode, true);
    this.layout = layout;

    const hands = snapshot.seats.map((seat) => handIds(seat.hand));
    // A reordered opponent's hand must not be seen sliding from old to new places
    const jumping = new Set<number>();
    hands.forEach((ids, seat) => {
      if (seat !== 0 && orderChanged(this.shownHands[seat] ?? [], ids)) ids.forEach((id) => jumping.add(id));
    });

    const ghostId = this.victory.active ? this.victory.ghostId : -1;
    for (const [id, card] of this.cards) {
      const slot = layout.slots.get(id);
      if (!slot) {
        this.cards.delete(id);
        continue;
      }
      card.zone = slot.zone;
      if (id === ghostId) continue;
      card.faceUp = slot.faceUp;
      if (durMs <= 0 || created.has(card) || jumping.has(id)) {
        copyPose(card.pose, slot.pose);
        card.moveDur = 0;
      } else if (card.moveDur > 0 ? !samePose(card.to, slot.pose) : !samePose(card.pose, slot.pose)) {
        copyPose(card.from, card.pose);
        card.to = slot.pose;
        card.moveStart = -1;
        card.moveDur = durMs;
      }
    }

    this.shownKey = snapshotKey(snapshot);
    this.shownHands = hands;
    const raised = snapshot.seats.find((seat) => seat.raisedCardId !== null)?.raisedCardId ?? null;
    if (raised !== null && raised !== this.shownRaised && durMs > 0) onSfx?.('oldMaidRaise');
    this.shownRaised = raised;
    this.needsRender = true;
  }

  private beginFrom(snapshot: OldMaidMatchSnapshot, mode: OldMaidTableMode): void {
    this.snapshot = snapshot;
    this.playerCount = snapshot.playerCount;
    this.mode = mode;
    this.retarget(0);
  }

  private stepSettles(now: number): boolean {
    let moving = false;
    for (const card of this.cards.values()) {
      if (card.moveDur <= 0) continue;
      moving = true;
      if (card.moveStart < 0) card.moveStart = now;
      const p = clamp((now - card.moveStart) / card.moveDur, 0, 1);
      blendPose(card.pose, card.from, card.to, easeOut(p));
      if (p >= 1) card.moveDur = 0;
    }
    return moving;
  }

  // ── Actions ────────────────────────────────────────────────────────────────

  private flight(
    card: CardVis,
    start: number,
    dur: number,
    resolve: () => Pose,
    options: FlightOptions = {},
  ): Flight {
    const lift = options.lift ?? 0;
    return {
      card,
      start,
      dur,
      lift,
      air: options.zone === undefined || lift > 0,
      zone: options.zone ?? ZONE_AIR,
      reveal: options.reveal ?? false,
      conceal: options.conceal ?? false,
      resolve,
      from: createPose(),
      to: card.pose,
      started: false,
      done: false,
    };
  }

  private cue(at: number, run: (now: number) => void): Cue {
    return { at, run, fired: false };
  }

  /** Light and sound for each seat that ran out of cards, one after another. Returns when the last one starts to fade. */
  private cueSeatsOut(
    cues: Cue[],
    seats: readonly number[] | undefined,
    at: number,
    q: number,
    sfx: OldMaidTable3DSfxCallback | null,
  ): number {
    (seats ?? []).forEach((seat, i) => {
      cues.push(
        this.cue(at + i * 120 * q, (now) => {
          sfx?.('oldMaidOut');
          this.spawnSeatOut(seat, now, 1 / q);
        }),
      );
    });
    return seats?.length ? at + (seats.length - 1) * 120 * q + 220 * q : 0;
  }

  private startAction(action: Omit<ActionAnim, 'startTime'>): void {
    // Several flights of one card may start in the same late frame; they have to run in order
    action.flights.sort((a, b) => a.start - b.start);
    this.action = { ...action, startTime: -1 };
    this.needsRender = true;
  }

  private stepAction(action: ActionAnim, now: number): void {
    if (action.startTime < 0) action.startTime = now;
    const elapsed = Math.max(0, now - action.startTime);

    for (const flight of action.flights) {
      if (flight.done || elapsed < flight.start) continue;
      const { card } = flight;
      if (!flight.started) {
        flight.started = true;
        copyPose(flight.from, card.pose);
        flight.to = flight.resolve();
        card.moveDur = 0;
        if (flight.air) card.zone = ZONE_AIR;
        if (flight.reveal) card.faceUp = true;
      }
      const p = clamp((elapsed - flight.start) / Math.max(1, flight.dur), 0, 1);
      blendPose(card.pose, flight.from, flight.to, easeInOut(p));
      card.pose.pos.y += Math.sin(p * Math.PI) * flight.lift;
      if (p >= 1) {
        flight.done = true;
        copyPose(card.pose, flight.to);
        card.zone = flight.zone;
        if (flight.conceal) card.faceUp = false;
      }
    }

    for (const cue of action.cues) {
      if (cue.fired || elapsed < cue.at) continue;
      cue.fired = true;
      cue.run(now);
      // A sound callback may have replaced or cleared the state
      if (this.action !== action) return;
    }

    if (elapsed >= action.totalMs) {
      this.action = null;
      const sfx = this.pendingRaiseSfx ?? action.onSfx;
      this.pendingRaiseSfx = null;
      // Ends on the newest state, which may have arrived in the meantime
      this.retarget(SETTLE_MS, sfx);
    }
  }

  /** Follows a resize: finished and waiting cards move at once, flying cards get a new destination. */
  private relayoutAction(action: ActionAnim): void {
    action.relayout();
    const latest = new Map<CardVis, Flight>();
    for (const flight of action.flights) {
      if (!flight.started) continue;
      flight.to = flight.resolve();
      latest.set(flight.card, flight);
    }
    for (const card of this.cards.values()) {
      card.moveDur = 0;
      const flight = latest.get(card);
      if (flight && !flight.done) continue;
      const pose = flight ? flight.to : action.base(card);
      if (pose) copyPose(card.pose, pose);
    }
  }

  private cancelAction(): void {
    if (!this.action) return;
    this.action = null;
    this.pendingRaiseSfx = null;
    this.retarget(0);
  }

  private clearRunningAnimations(): void {
    this.cancelAction();
    if (this.victory.active) this.stopVictoryCelebration();
  }

  // ── Effects ────────────────────────────────────────────────────────────────

  private spawnSparkles(center: T.Vector3, unit: number, count: number, now: number, speed: number): void {
    for (let i = 0; i < count; i++) {
      const angle = i * GOLDEN_ANGLE;
      const reach = unit * (0.95 + 0.7 * ((i * 0.618) % 1));
      const travel = new T.Vector3()
        .addScaledVector(this.camRight, Math.cos(angle) * reach)
        .addScaledVector(this.camUp, Math.sin(angle) * reach);
      this.particles.push({
        cell: i % 3 === 0 ? SPRITE_GLOW : SPRITE_STAR,
        startMs: now,
        durationMs: (420 + (i % 4) * 60) / speed,
        origin: center.clone().addScaledVector(travel, 0.42).addScaledVector(this.camForward, -0.3),
        travel,
        size0: unit * 0.34,
        size1: unit * 0.1,
        spin: i % 2 === 0 ? 1.2 : -1.2,
        color: new T.Color(i % 2 === 0 ? GOLD : PALE_GOLD),
        alpha: 1,
        flat: false,
      });
    }
  }

  /** Purple smoke that rises from behind the card, so the ghost stays readable. */
  private spawnSmoke(center: T.Vector3, unit: number, now: number, speed: number): void {
    const count = 16;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * TAU;
      const spread = unit * (0.42 + 0.3 * ((i * 0.618) % 1));
      const travel = new T.Vector3()
        .addScaledVector(this.camRight, Math.cos(angle) * spread)
        .addScaledVector(this.camUp, Math.sin(angle) * spread + unit * 0.5);
      this.particles.push({
        cell: SPRITE_PUFF,
        startMs: now,
        durationMs: (SMOKE_MS - (i % 4) * 90) / speed,
        origin: center
          .clone()
          .addScaledVector(this.camRight, Math.cos(angle) * unit * 0.42)
          .addScaledVector(this.camUp, Math.sin(angle) * unit * 0.66)
          .addScaledVector(this.camForward, 0.2),
        travel,
        size0: unit * 0.7,
        size1: unit * 1.5,
        spin: i % 2 === 0 ? 0.7 : -0.7,
        color: new T.Color(i % 2 === 0 ? 0x8a4fd0 : 0x552a94),
        alpha: 0.85,
        flat: false,
      });
    }
  }

  private spawnSeatOut(seat: number, now: number, speed: number): void {
    const center = this.seatCenter(seat);
    const origin = this.tablePoint(center.x, center.y);
    const unit = this.metrics.smallW * origin.unit;
    const pos = new T.Vector3(origin.x, RING_Y, origin.z);
    const ring = (delay: number, size: number): void => {
      this.particles.push({
        cell: SPRITE_RING,
        startMs: now + delay / speed,
        durationMs: 620 / speed,
        origin: pos,
        travel: new T.Vector3(),
        size0: unit * 1.4,
        size1: unit * size,
        spin: 0,
        color: new T.Color(GOLD),
        alpha: 1,
        flat: true,
      });
    };
    ring(0, 5.4);
    ring(130, 4);
    this.spawnSparkles(pos.clone().setY(0.5), unit * 1.3, 10, now, speed);
  }

  /** Moves the projection by a few pixels only, so card places and taps are unaffected. */
  private stepShake(now: number): boolean {
    if (this.shakeStartMs < 0) return false;
    const t = (now - this.shakeStartMs) / SHAKE_MS;
    if (t >= 1) {
      this.stopShake();
      return true;
    }
    const { width, height } = this.viewport;
    const amp = 6 * (1 - t) * (1 - t);
    this.camera.setViewOffset(
      width,
      height,
      Math.sin(t * Math.PI * 10) * amp,
      Math.cos(t * Math.PI * 8) * amp * 0.65,
      width,
      height,
    );
    return true;
  }

  private stopShake(): void {
    if (this.shakeStartMs < 0) return;
    this.shakeStartMs = -1;
    this.camera.clearViewOffset();
    this.needsRender = true;
  }

  private stepVictory(now: number, animated: boolean): void {
    const v = this.victory;
    if (v.startTime < 0) v.startTime = now;
    const total = VICTORY_MS / v.speed;
    // Once settled the final frame stays, also after a change of graphics tier
    v.elapsed = v.settled || !animated ? total : Math.min(total, now - v.startTime);
    v.settled = v.elapsed >= total;

    const ghost = this.cards.get(v.ghostId);
    const home = this.layout.slots.get(v.ghostId);
    if (!ghost || !home) return;
    const e = v.elapsed * v.speed;
    ghost.moveDur = 0;
    ghost.faceUp = true;
    ghost.zone = ZONE_AIR;
    const p = clamp(e / 460, 0, 1);
    blendPose(ghost.pose, home.pose, this.showPose(v.loserSeat, 0, true), easeInOut(p));
    const w = clamp((e - 460) / 1300, 0, 1);
    const wobble = Math.sin(w * TAU * 3.5) * 0.16 * (1 - w);
    ghost.pose.quat.multiply(this.tmpRoll.setFromAxisAngle(this.tmpAxisZ.set(0, 0, 1), wobble));
  }

  // ── Frame composition ──────────────────────────────────────────────────────

  private haloCard(): CardVis | null {
    if (this.action || this.mode !== 'draw' || this.selectedId === null || !this.layout.selected) return null;
    return this.cards.get(this.selectedId) ?? null;
  }

  private composeFrame(now: number, pulse: number): void {
    this.cardBatch.clear();
    for (const card of this.cards.values()) {
      const { pos, quat, scale } = card.pose;
      this.tmpMatrix.compose(pos, quat, this.tmpScale.setScalar(scale));
      this.cardBatch.add(this.tmpMatrix, card.faceUp ? FACE_KINDS.indexOf(card.kind) : BACK_CELL, card.pose.opacity);
    }
    this.cardBatch.commit();
    this.composeShadows();
    this.composeEffects(now, pulse);
  }

  private composeShadows(): void {
    const batch = this.shadowBatch;
    batch.clear();
    const m = this.metrics;
    const pool = this.tablePoint(m.centerX, m.pileY);
    this.addFlat(batch, SPRITE_GLOW, pool.x, POOL_Y, pool.z, 19, 15, this.tmpColor.setHex(0xffa765), 0.17);

    for (const shadow of this.groupShadows) shadow.clear();
    const flying: Footprint[] = [];
    for (const card of this.cards.values()) {
      if (card.pose.opacity <= 0.01) continue;
      const outline = this.footprint(card.pose);
      if (!outline) continue;
      if (card.zone !== ZONE_AIR) this.groupShadows[card.zone].add(outline);
      else if (!flying.some((other) => sameFootprint(other, outline, 0.25))) flying.push(outline);
    }
    for (const shadow of this.groupShadows) shadow.commit();
    this.tmpColor.setHex(SHADOW_COLOR);
    for (const o of flying) {
      // Keeps the front of the quad up when the card shows its back
      const turn = o.det < 0 ? 1 : -1;
      const width = turn * (1 + SHADOW_PAD * 2);
      const height = CARD_ASPECT + SHADOW_PAD * 2;
      this.tmpMatrix
        .makeBasis(
          this.tmpAxisX.set(o.ux * width, 0, o.uz * width),
          this.tmpAxisY.set(o.vx * height, 0, o.vz * height),
          this.tmpAxisZ.set(0, 1, 0),
        )
        .setPosition(o.x + SHADOW_SHIFT_X * o.size, SHADOW_Y, o.z + SHADOW_SHIFT_Z * o.size);
      batch.add(this.tmpMatrix, SPRITE_CARD_SHADOW, this.tmpColor, AIR_SHADOW_ALPHA * o.opacity);
    }
    batch.commit();
  }

  /** Null for a card seen edge-on. Seen from the camera, so the shadow follows the card at any height. */
  private footprint(pose: Pose): Footprint | null {
    const { pos, quat, scale, opacity } = pose;
    const eye = this.camera.position;
    const onTable = (offset: T.Vector3): readonly [number, number] => {
      const t = (SHADOW_Y - eye.y) / (pos.y + offset.y - eye.y);
      return [eye.x + (pos.x + offset.x - eye.x) * t, eye.z + (pos.z + offset.z - eye.z) * t];
    };
    const axis = this.tmpAxisX;
    const [x, z] = onTable(axis.set(0, 0, 0));
    axis.set(0.5 * scale, 0, 0).applyQuaternion(quat);
    const [rx, rz] = onTable(axis);
    const [lx, lz] = onTable(axis.negate());
    axis.set(0, 0.5 * scale, 0).applyQuaternion(quat);
    const [tx, tz] = onTable(axis);
    const [bx, bz] = onTable(axis.negate());
    const ux = rx - lx;
    const uz = rz - lz;
    const vx = tx - bx;
    const vz = tz - bz;
    const det = ux * vz - vx * uz;
    const size = Math.sqrt(Math.abs(det));
    return size < 0.05 * scale ? null : { x, z, ux, uz, vx, vz, det, size, opacity };
  }

  private composeEffects(now: number, pulse: number): void {
    const batch = this.effectBatch;
    batch.clear();

    const halo = this.haloCard();
    if (halo) {
      const { pos, scale } = halo.pose;
      this.tmpMatrix.compose(
        this.tmpPos.copy(pos).addScaledVector(this.camForward, CARD_T * scale + 0.015),
        this.camera.quaternion,
        this.tmpScale.set(scale * (1 + HALO_PAD * 2), scale * (CARD_ASPECT + HALO_PAD * 2), 1),
      );
      batch.add(this.tmpMatrix, SPRITE_CARD_HALO, this.tmpColor.setHex(GOLD), 0.66 + 0.34 * pulse);
    }

    for (const p of this.particles) {
      const t = (now - p.startMs) / p.durationMs;
      if (t < 0 || t >= 1) continue;
      const travel = easeOut(t);
      const size = lerp(p.size0, p.size1, travel);
      const alpha = p.alpha * Math.min(1, t / 0.12) * Math.pow(1 - t, 1.1);
      const pos = this.tmpPos.copy(p.origin).addScaledVector(p.travel, travel);
      if (p.flat) this.addFlat(batch, p.cell, pos.x, pos.y, pos.z, size, size, p.color, alpha);
      else this.addFacing(batch, p.cell, pos, size, p.spin * t, p.color, alpha);
    }

    if (this.victory.active) this.composeVictoryLights(batch);
    batch.commit();
  }

  /** The lights gather around the winner's place, twinkle, and stop where they are at the end. */
  private composeVictoryLights(batch: SpriteBatch): void {
    const v = this.victory;
    const e = v.elapsed * v.speed;
    const center = this.seatCenter(v.winnerSeat);
    const origin = this.tablePoint(center.x, center.y);
    const unit = this.metrics.smallW * origin.unit * 1.35;
    const appear = easeOut(clamp(e / 500, 0, 1));
    const glow = TEAM_GLOWS[v.colorIndex] ?? GOLD;

    this.addFlat(
      batch, SPRITE_GLOW, origin.x, RING_Y, origin.z, unit * 4.6, unit * 4.6,
      this.tmpColor.setHex(GOLD), 0.42 * appear,
    );
    for (let i = 0; i < 2; i++) {
      const t = (e - i * 420) / 1100;
      if (t <= 0 || t >= 1) continue;
      const size = unit * lerp(1.2, 4.8, easeOut(t));
      this.addFlat(
        batch, SPRITE_RING, origin.x, RING_Y + 0.01, origin.z, size, size,
        this.tmpColor.setHex(i === 0 ? GOLD : glow), 0.95 * (1 - t),
      );
    }
    for (let i = 0; i < VICTORY_LIGHTS; i++) {
      const angle = i * GOLDEN_ANGLE + e * 0.00022;
      const reach = unit * (0.7 + 1.15 * ((i * 0.618) % 1)) * appear;
      const twinkle = 0.72 + 0.28 * Math.cos((e / 640 + i * 0.37) * TAU);
      const pos = this.tmpPos.set(
        origin.x + Math.cos(angle) * reach,
        0.35 + (0.25 + 0.5 * ((i * 0.382) % 1)) * unit * appear,
        origin.z + Math.sin(angle) * reach * 0.8,
      );
      this.addFacing(
        batch,
        i % 3 === 0 ? SPRITE_GLOW : SPRITE_STAR,
        pos,
        unit * (0.42 + 0.2 * (i % 3)) * twinkle * appear,
        0,
        this.tmpColor.setHex(i % 4 === 0 ? glow : i % 2 === 0 ? GOLD : PALE_GOLD),
        appear * twinkle,
      );
    }
  }

  private addFlat(
    batch: SpriteBatch,
    cell: number,
    x: number,
    y: number,
    z: number,
    width: number,
    depth: number,
    color: T.Color,
    alpha: number,
  ): void {
    this.tmpMatrix.compose(this.tmpPos.set(x, y, z), this.flatQuat, this.tmpScale.set(width, depth, 1));
    batch.add(this.tmpMatrix, cell, color, alpha);
  }

  private addFacing(
    batch: SpriteBatch,
    cell: number,
    pos: T.Vector3,
    size: number,
    roll: number,
    color: T.Color,
    alpha: number,
  ): void {
    this.tmpQuat
      .copy(this.camera.quaternion)
      .multiply(this.tmpRoll.setFromAxisAngle(this.tmpAxisZ.set(0, 0, 1), roll));
    this.tmpMatrix.compose(pos, this.tmpQuat, this.tmpScale.setScalar(size));
    batch.add(this.tmpMatrix, cell, color, alpha);
  }
}

import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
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
  ReversiEvent,
  ReversiMatchSnapshot,
  ReversiMove,
} from '../game/boardgame/types.ts';

/** `reversiPlace` and `reversiCorner` fire on touchdown, `reversiFlip` when a turned disc lands. */
export type ReversiBoard3DSfxCallback = (
  kind: 'reversiPlace' | 'reversiFlip' | 'reversiCorner',
) => void;

// ── Board dimensions (world units, one cell = 1, felt at y = 0) ──────────────

const BOARD_N = 8;
const CELL_COUNT = BOARD_N * BOARD_N;
const GRID_HALF = BOARD_N * 0.5;
const FELT_HALF = 4.16;
const FRAME_INNER_HALF = 4.21;
const FRAME_OUTER_HALF = 4.58;
const SKIRT_HALF = 4.64;
const FRAME_TOP_Y = 0.17;
const TABLE_Y = -0.42;

// Layers lying on the felt keep at least 0.02 between differently colored surfaces
const LINE_TOP_Y = 0.02;
const LINE_W = 0.045;
const DISC_SHADOW_Y = 0.042;
const HINT_Y = 0.064;
const LAST_MARK_Y = 0.064;
const FLIP_RING_Y = 0.15;
const CORNER_RING_Y = 0.28;

const DISC_R = 0.41;
const DISC_HALF_H = 0.1;
const DISC_FACE_Y = 0.085; // Flat face, slightly below the raised rim
const DISC_REST_Y = DISC_HALF_H + 0.01;
const EMBLEM_R = 0.28;
const EMBLEM_Y = DISC_FACE_Y + 0.02;

const CAMERA_PITCH_DEG = 70;
const CAMERA_FOV_DEG = 26;
const TABLE_ART_ASPECT = 16 / 9;

// ── Timeline (ms at 1x speed) ────────────────────────────────────────────────

const DROP_MS = 240;
const SETTLE_MS = 180;
const FLIP_DELAY_MS = 40; // After touchdown
const FLIP_MS = 320;
const FLIP_STAGGER_MS = 45;
const MOVE_MAX_MS = 1200;
const FLIP_SFX_GAP_MS = 40; // Real time, not scaled by speed
const CORNER_RING_MS = 560;
const CORNER_RING_DELAY_MS = 110;
const OPENING_INTERVAL_MS = 130;
const VICTORY_MS_PER_CELL = 70;
const VICTORY_HOP_MS = 380;
const SPARK_MS = 640;

const DROP_HEIGHT = 2.4;
const SETTLE_HEIGHT = 0.16;
// The edge of a disc standing upright must clear the felt: more than DISC_R
const FLIP_HEIGHT = 0.62;
const VICTORY_HOP_HEIGHT = 0.7;
const SPARK_MAX = 16;

const OPENING_CELLS: readonly number[] = [27, 36, 28, 35];
const CORNER_CELLS: readonly number[] = [0, 7, 56, 63];

const GOLD_COLOR = 0xffd15c;
const TAU = Math.PI * 2;

const AXIS_X = new T.Vector3(1, 0, 0);
const WHITE_UP = new T.Quaternion();
const BLACK_UP = new T.Quaternion().setFromAxisAngle(AXIS_X, Math.PI);
const FELT_PLANE = new T.Plane(new T.Vector3(0, 1, 0), 0);
const TABLE_PLANE = new T.Plane(new T.Vector3(0, 1, 0), -TABLE_Y);

const FIT_POINTS: readonly T.Vector3[] = [-1, 1].flatMap((sx) =>
  [-1, 1].flatMap((sz) => [
    new T.Vector3(sx * FRAME_OUTER_HALF, FRAME_TOP_Y, sz * FRAME_OUTER_HALF),
    new T.Vector3(sx * SKIRT_HALF, TABLE_Y, sz * SKIRT_HALF),
  ]),
);

// ── Internal types ───────────────────────────────────────────────────────────

type FlipPlan = {
  readonly cell: number;
  readonly startMs: number;
  readonly endMs: number;
  readonly sfx: boolean;
};

type MoveAnimState = {
  active: boolean;
  startTime: number;
  totalMs: number;
  dropMs: number;
  settleMs: number;
  speed: number;
  cell: number;
  disc: 1 | 2;
  flips: FlipPlan[];
  landed: boolean;
  flipCursor: number;
  /** `lastEvent.seq` of the position the move started from. */
  beforeSeq: number;
  onSfx: ReversiBoard3DSfxCallback | null;
};

type CornerRing = {
  readonly mesh: T.Mesh;
  readonly mat: T.MeshBasicMaterial;
  active: boolean;
  startMs: number;
  durationMs: number;
};

// ── Math & geometry helpers ──────────────────────────────────────────────────

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function smooth01(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

function cellX(cell: number): number {
  return (cell % BOARD_N) + 0.5 - GRID_HALF;
}

function cellZ(cell: number): number {
  return Math.floor(cell / BOARD_N) + 0.5 - GRID_HALF;
}

/** Height above the rest position of a disc dropped at 0: a fall, then one small bounce. */
function dropLift(elapsed: number, dropMs: number, settleMs: number): number {
  if (elapsed < dropMs) {
    const t = Math.max(0, elapsed) / dropMs;
    return DROP_HEIGHT * (1 - t * t);
  }
  const u = (elapsed - dropMs) / settleMs;
  return u < 1 ? SETTLE_HEIGHT * Math.sin(Math.PI * u) * (1 - u) : 0;
}

function dropScale(elapsed: number, dropMs: number): number {
  return Math.min(1, 0.7 + (0.3 * Math.max(0, elapsed)) / (dropMs * 0.4));
}

function traceRoundedSquare(path: T.Path, half: number, r: number): void {
  path.moveTo(-half + r, -half);
  path.lineTo(half - r, -half);
  path.quadraticCurveTo(half, -half, half, -half + r);
  path.lineTo(half, half - r);
  path.quadraticCurveTo(half, half, half - r, half);
  path.lineTo(-half + r, half);
  path.quadraticCurveTo(-half, half, -half, half - r);
  path.lineTo(-half, -half + r);
  path.quadraticCurveTo(-half, -half, -half + r, -half);
}

/** Rounded square block or ring between `y0` and `y1`; the bevel stays inside the given size. */
function createFrameGeo(
  outerHalf: number,
  outerR: number,
  innerHalf: number,
  innerR: number,
  y0: number,
  y1: number,
  bevel: number,
): T.BufferGeometry {
  const shape = new T.Shape();
  traceRoundedSquare(shape, outerHalf, outerR);
  if (innerHalf > 0) {
    const hole = new T.Path();
    traceRoundedSquare(hole, innerHalf, innerR);
    shape.holes.push(hole);
  }
  const geo = new T.ExtrudeGeometry(shape, {
    depth: y1 - y0 - bevel * 2,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 3,
    curveSegments: 8,
  });
  geo.rotateX(-Math.PI * 0.5);
  geo.translate(0, y0 + bevel, 0);
  return geo;
}

/** The upper half of a disc, from its waist up to the center of the face. */
function createHalfDiscGeo(side: number, rim: number, face: number): T.BufferGeometry {
  const profile = [
    new T.Vector2(DISC_R, 0),
    new T.Vector2(DISC_R, 0.055),
    new T.Vector2(DISC_R - 0.012, 0.082),
    new T.Vector2(DISC_R - 0.038, DISC_HALF_H),
    new T.Vector2(DISC_R - 0.066, DISC_HALF_H),
    new T.Vector2(DISC_R - 0.088, DISC_FACE_Y),
    new T.Vector2(0, DISC_FACE_Y),
  ];
  const zoneColors = [side, side, rim, rim, rim, face, face].map((hex) => new T.Color(hex));
  const geo = new T.LatheGeometry(profile, 40);
  const count = geo.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Lathe vertices run along the profile first
    zoneColors[i % profile.length].toArray(colors, i * 3);
  }
  geo.setAttribute('color', new T.BufferAttribute(colors, 3));
  return geo;
}

/** Ivory half up, black half down: one geometry, both colors visible from the side. */
function createDiscGeo(): T.BufferGeometry {
  const ivory = createHalfDiscGeo(0xe9dcc2, 0xfffaf0, 0xf5ecda);
  // The light rim keeps black discs from melting into one dark patch
  const black = createHalfDiscGeo(0x30353e, 0x59616e, 0x393f4a);
  black.rotateX(Math.PI);
  return mergeGeometries([ivory, black]);
}

/** Four corner brackets around one cell, clear of the disc and of the grid lines. */
function createLastMarkGeo(): T.BufferGeometry {
  const edge = 0.452;
  const width = 0.046;
  const length = 0.17;
  const parts: T.BufferGeometry[] = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const alongX = new T.PlaneGeometry(length, width);
      alongX.rotateX(-Math.PI * 0.5);
      alongX.translate(sx * (edge + width * 0.5 - length * 0.5), 0, sz * edge);
      const alongZ = new T.PlaneGeometry(width, length - width);
      alongZ.rotateX(-Math.PI * 0.5);
      alongZ.translate(sx * edge, 0, sz * (edge - length * 0.5));
      parts.push(alongX, alongZ);
    }
  }
  return mergeGeometries(parts);
}

/** One-pixel stand-in: artwork replaces it later without changing the shader program. */
function createSolidTexture(hex: number, alpha: number): T.DataTexture {
  const texture = new T.DataTexture(
    new Uint8Array([(hex >> 16) & 255, (hex >> 8) & 255, hex & 255, alpha]),
    1,
    1,
  );
  texture.colorSpace = T.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/** Shadow whose alpha depends on `falloff(u, v)`, with u and v from -1 to 1. */
function createShadowTexture(falloff: (u: number, v: number) => number): T.DataTexture {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = ((x + 0.5) / size) * 2 - 1;
      const v = ((y + 0.5) / size) * 2 - 1;
      const i = (y * size + x) * 4;
      data[i] = 6;
      data[i + 1] = 9;
      data[i + 2] = 14;
      data[i + 3] = Math.round(255 * clamp(falloff(u, v), 0, 1));
    }
  }
  const texture = new T.DataTexture(data, size, size);
  texture.colorSpace = T.SRGBColorSpace;
  texture.magFilter = T.LinearFilter;
  texture.minFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

// ── Main 3D scene class ──────────────────────────────────────────────────────

export class ReversiBoard3DScene {
  private readonly host: SharedThreeHost;
  private readonly uiCanvas: HTMLCanvasElement;
  private renderer: T.WebGLRenderer;
  private contextLost: boolean;
  private unsubscribeHost: (() => void) | null = null;
  private graphics: GraphicsProfile = graphicsProfile();
  private unsubscribeGraphics: (() => void) | null = null;

  private readonly scene = new T.Scene();
  private readonly camera = new T.PerspectiveCamera(CAMERA_FOV_DEG, 16 / 9, 1, 260);
  private readonly clearColor = new T.Color(0x2b3a52);

  private readonly ownedGeometries: T.BufferGeometry[] = [];
  private readonly ownedMaterials: T.Material[] = [];
  private readonly ownedTextures: T.Texture[] = [];
  private readonly ownedInstances: T.InstancedMesh[] = [];

  private readonly tableMesh: T.Mesh;
  // Body and both emblems share one instance matrix buffer
  private readonly discMesh: T.InstancedMesh;
  private readonly sunMesh: T.InstancedMesh;
  private readonly moonMesh: T.InstancedMesh;
  private readonly discShadowMesh: T.InstancedMesh;

  private readonly hintMesh: T.InstancedMesh;
  private readonly hintMat: T.MeshBasicMaterial;
  private readonly flipRingMesh: T.InstancedMesh;
  private readonly flipRingMat: T.MeshBasicMaterial;
  private readonly ghostMesh: T.Mesh;
  private readonly ghostMat: T.MeshStandardMaterial;
  private readonly lastMark: T.Mesh;
  private readonly cornerRings: CornerRing[] = [];
  private readonly sparkMesh: T.InstancedMesh;

  private viewport: LudoBoard3DViewport = {
    width: 1280,
    height: 720,
    topReserved: 56,
    bottomReserved: 56,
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
  private snapshot: ReversiMatchSnapshot | null = null;
  private canPlay = false;
  private previewCell: number | null = null;
  private lastCell: number | null = null;

  // What is drawn: disc colors plus the pose offsets written by the running animation
  private readonly drawnBoard = new Uint8Array(CELL_COUNT);
  private readonly poseLift = new Float32Array(CELL_COUNT);
  private readonly poseScale = new Float32Array(CELL_COUNT).fill(1);
  private readonly poseAngle = new Float32Array(CELL_COUNT);

  private readonly moveAnim: MoveAnimState = {
    active: false,
    startTime: -1,
    totalMs: 0,
    dropMs: DROP_MS,
    settleMs: SETTLE_MS,
    speed: 1,
    cell: 0,
    disc: 1,
    flips: [],
    landed: false,
    flipCursor: 0,
    beforeSeq: -1,
    onSfx: null,
  };

  private readonly openingAnim = { active: false, startTime: -1, speed: 1 };

  private readonly victoryAnim = {
    active: false,
    startTime: -1,
    speed: 1,
    totalMs: 0,
    cells: [] as number[],
    sparkCells: [] as number[],
    /** The round of hops is over; nothing moves until the celebration is stopped. */
    settled: false,
  };

  // Scratch math objects (zero per-frame allocations)
  private readonly raycaster = new T.Raycaster();
  private readonly tmpNdc = new T.Vector2();
  private readonly tmpVec = new T.Vector3();
  private readonly tmpAxis = new T.Vector3();
  private readonly tmpPos = new T.Vector3();
  private readonly tmpScale = new T.Vector3();
  private readonly tmpQuat = new T.Quaternion();
  private readonly tmpMatrix = new T.Matrix4();

  constructor(host: SharedThreeHost, uiCanvas: HTMLCanvasElement) {
    this.host = host;
    this.uiCanvas = uiCanvas;
    this.renderer = host.renderer;
    this.contextLost = host.contextLost;

    this.host.mountCanvas(uiCanvas);
    this.scene.background = this.clearColor;

    // 1. Bright soft light. No light sits on the mirror direction of the camera, so the flat faces
    //    stay free of glare; the back light only catches the beveled rims.
    const hemiLight = new T.HemisphereLight(0xffffff, 0x5c6472, 1.5);
    const keyLight = new T.DirectionalLight(0xfff3e0, 1.3);
    keyLight.position.set(-6, 18, 4);
    const fillLight = new T.DirectionalLight(0xdde9ff, 0.4);
    fillLight.position.set(9, 12, 7);
    const backLight = new T.DirectionalLight(0xffffff, 0.6);
    backLight.position.set(2, 8, -14);
    this.scene.add(hemiLight, keyLight, fillLight, backLight);

    // 2. Table and board
    this.tableMesh = this.buildTable();
    this.buildBoard();

    // 3. Discs
    const discGeo = this.trackGeo(createDiscGeo());
    const discMat = this.trackMat(
      new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.02 }),
    );
    const sunGeo = this.trackGeo(new T.CircleGeometry(EMBLEM_R, 32));
    sunGeo.rotateX(-Math.PI * 0.5);
    sunGeo.translate(0, EMBLEM_Y, 0);
    // Same half turn as BLACK_UP, so the moon stands upright once black faces up
    const moonGeo = this.trackGeo(sunGeo.clone());
    moonGeo.rotateX(Math.PI);

    this.discMesh = this.addInstances(discGeo, discMat, CELL_COUNT, 0);
    this.sunMesh = this.addInstances(sunGeo, this.createEmblemMaterial('sun'), CELL_COUNT, 3);
    this.moonMesh = this.addInstances(moonGeo, this.createEmblemMaterial('moon'), CELL_COUNT, 3);
    this.sunMesh.instanceMatrix = this.discMesh.instanceMatrix;
    this.moonMesh.instanceMatrix = this.discMesh.instanceMatrix;

    const discShadowGeo = this.trackGeo(new T.PlaneGeometry(1.16, 1.16));
    discShadowGeo.rotateX(-Math.PI * 0.5);
    const discShadowMat = this.trackMat(
      new T.MeshBasicMaterial({
        map: this.trackTexture(
          createShadowTexture((u, v) => 1 - smooth01((Math.hypot(u, v) - 0.54) / 0.44)),
        ),
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
      }),
    );
    this.discShadowMesh = this.addInstances(discShadowGeo, discShadowMat, CELL_COUNT, 1);

    // 4. Move hints, preview and last-move mark
    const hintGeo = this.trackGeo(new T.CircleGeometry(0.125, 24));
    hintGeo.rotateX(-Math.PI * 0.5);
    this.hintMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0xfff0b8,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
      }),
    );
    this.hintMesh = this.addInstances(hintGeo, this.hintMat, CELL_COUNT, 2);

    const flipRingGeo = this.trackGeo(new T.RingGeometry(0.422, 0.492, 40));
    flipRingGeo.rotateX(-Math.PI * 0.5);
    this.flipRingMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0xffc53a,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
      }),
    );
    this.flipRingMesh = this.addInstances(flipRingGeo, this.flipRingMat, CELL_COUNT, 4);

    this.ghostMat = this.trackMat(
      new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.34,
        metalness: 0.02,
        transparent: true,
        opacity: 0.6,
      }),
    );
    this.ghostMesh = new T.Mesh(discGeo, this.ghostMat);
    this.ghostMesh.renderOrder = 5;
    this.ghostMesh.visible = false;
    this.scene.add(this.ghostMesh);

    this.lastMark = new T.Mesh(
      this.trackGeo(createLastMarkGeo()),
      this.trackMat(new T.MeshBasicMaterial({ color: 0xffa63d })),
    );
    this.lastMark.visible = false;
    this.scene.add(this.lastMark);

    // 5. Corner halo and victory sparks
    const cornerRingGeo = this.trackGeo(new T.RingGeometry(0.44, 0.55, 48));
    cornerRingGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
      const mat = this.trackMat(
        new T.MeshBasicMaterial({
          color: GOLD_COLOR,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        }),
      );
      const mesh = new T.Mesh(cornerRingGeo, mat);
      mesh.renderOrder = 6;
      mesh.visible = false;
      this.scene.add(mesh);
      this.cornerRings.push({ mesh, mat, active: false, startMs: 0, durationMs: CORNER_RING_MS });
    }
    this.sparkMesh = this.addInstances(
      this.trackGeo(new T.OctahedronGeometry(0.085)),
      this.trackMat(new T.MeshBasicMaterial({ color: GOLD_COLOR })),
      SPARK_MAX,
      0,
    );

    // 6. Shared renderer and graphics tier
    this.unsubscribeHost = this.host.subscribe({
      onBeforeRendererReplace: () => {
        if (this.disposed) return;
        this.needsRender = true;
      },
      onRendererReplaced: (newRenderer) => this.adoptRenderer(newRenderer),
      onContextLost: () => {
        if (this.disposed) return;
        this.contextLost = true;
      },
      onContextRestored: (restoredRenderer) => this.adoptRenderer(restoredRenderer),
    });
    this.unsubscribeGraphics = onGraphicsChange(() => {
      const prevAniso = this.maxAnisotropy();
      this.graphics = graphicsProfile();
      if (this.maxAnisotropy() !== prevAniso) this.refreshTexturesForRenderer();
      this.needsRender = true;
    });

    this.updateCamera();
  }

  // ── Frozen public API ──────────────────────────────────────────────────────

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
    if (this.moveAnim.active) this.finishMove();
    if (this.openingAnim.active) this.stopOpeningAnimation();
    if (this.victoryAnim.active) this.stopVictoryCelebration();
    this.hideCornerRings();
    if (this.visible) {
      this.visible = false;
      this.host.hideCanvas();
    }
  }

  resize(viewport: LudoBoard3DViewport): void {
    if (this.disposed) return;
    const width = Math.max(1, Math.round(viewport.width));
    const height = Math.max(1, Math.round(viewport.height));
    this.viewport = {
      width,
      height,
      topReserved: Math.max(0, viewport.topReserved),
      bottomReserved: Math.max(0, viewport.bottomReserved),
      leftInset: Math.max(0, viewport.leftInset),
      rightInset: Math.max(0, viewport.rightInset),
    };
    if (this.visible) {
      this.host.placeCanvas({ x: 0, y: 0, width, height });
      this.fitBuffer();
    }
    this.updateCamera();
    this.needsRender = true;
  }

  setState(snapshot: ReversiMatchSnapshot | null, canPlay: boolean): void {
    if (this.disposed) return;
    this.snapshot = snapshot;
    this.canPlay = snapshot !== null && canPlay;
    this.needsRender = true;

    if (!snapshot) {
      this.moveAnim.active = false;
      this.moveAnim.onSfx = null;
      this.openingAnim.active = false;
      this.victoryAnim.active = false;
      this.sparkMesh.visible = false;
      this.hideCornerRings();
      this.previewCell = null;
      this.lastCell = null;
      this.drawnBoard.fill(0);
      this.resetPose();
      this.writeDiscs();
      this.syncLastMark();
      this.syncHints();
      return;
    }
    // A running move keeps its own board; finishMove() takes over the latest snapshot
    if (this.moveAnim.active) return;
    this.syncFromSnapshot();
  }

  /** Accepts only a legal cell while the hints are shown, so call it after `setState`. */
  setPreview(cell: number | null): void {
    if (this.disposed) return;
    const next = cell !== null && this.hintsReady() && this.findLegalMove(cell) ? cell : null;
    if (next === this.previewCell) return;
    this.previewCell = next;
    this.syncHints();
    this.needsRender = true;
  }

  pickCell(x: number, y: number): number | null {
    if (this.disposed || !this.visible) return null;
    this.tmpNdc.set((x / this.viewport.width) * 2 - 1, 1 - (y / this.viewport.height) * 2);
    this.raycaster.setFromCamera(this.tmpNdc, this.camera);
    const hit = this.raycaster.ray.intersectPlane(FELT_PLANE, this.tmpVec);
    // The felt border around the grid still belongs to the outer cells
    if (!hit || Math.abs(hit.x) > FELT_HALF || Math.abs(hit.z) > FELT_HALF) return null;
    const col = clamp(Math.floor(hit.x + GRID_HALF), 0, BOARD_N - 1);
    const row = clamp(Math.floor(hit.z + GRID_HALF), 0, BOARD_N - 1);
    return row * BOARD_N + col;
  }

  /** Events without a `cell` (a pass) have nothing to play. */
  playMove(
    before: ReversiMatchSnapshot,
    event: ReversiEvent,
    speed: 1 | 2 = 1,
    onSfx?: ReversiBoard3DSfxCallback,
  ): void {
    if (this.disposed || event.cell === undefined) return;
    if (this.openingAnim.active) this.stopOpeningAnimation();
    if (this.victoryAnim.active) this.stopVictoryCelebration();

    const rate = speed === 2 ? 2 : 1;
    const cell = event.cell;
    const flipped = event.flipped ?? [];
    const firstFlipMs = DROP_MS + FLIP_DELAY_MS;
    const stagger =
      flipped.length > 1
        ? Math.min(FLIP_STAGGER_MS, (MOVE_MAX_MS - firstFlipMs - FLIP_MS) / (flipped.length - 1))
        : 0;

    const flips: FlipPlan[] = [];
    let lastSfxMs = -Infinity;
    for (let i = 0; i < flipped.length; i++) {
      const startMs = (firstFlipMs + stagger * i) / rate;
      const endMs = startMs + FLIP_MS / rate;
      const sfx = endMs - lastSfxMs >= FLIP_SFX_GAP_MS;
      if (sfx) lastSfxMs = endMs;
      flips.push({ cell: flipped[i], startMs, endMs, sfx });
    }

    const anim = this.moveAnim;
    anim.active = true;
    anim.startTime = -1;
    anim.speed = rate;
    anim.dropMs = DROP_MS / rate;
    anim.settleMs = SETTLE_MS / rate;
    anim.totalMs = Math.max(
      anim.dropMs + anim.settleMs,
      flips.length > 0 ? flips[flips.length - 1].endMs : 0,
    );
    anim.cell = cell;
    anim.disc = before.seats.find((s) => s.seat === event.seat)?.disc ?? 1;
    anim.flips = flips;
    anim.landed = false;
    anim.flipCursor = 0;
    anim.beforeSeq = before.lastEvent?.seq ?? -1;
    anim.onSfx = onSfx ?? null;

    this.drawnBoard.set(before.board);
    this.drawnBoard[cell] = anim.disc;
    this.previewCell = null;
    this.lastCell = null;
    this.resetPose();
    this.syncHints();
    this.syncLastMark();
    this.applyMoveFrame(0);
    this.needsRender = true;
  }

  startOpeningAnimation(speedMultiplier: 1 | 2 = 1): void {
    if (this.disposed) return;
    if (this.moveAnim.active) this.finishMove();
    if (this.victoryAnim.active) this.stopVictoryCelebration();

    this.openingAnim.active = true;
    this.openingAnim.startTime = -1;
    this.openingAnim.speed = speedMultiplier === 2 ? 2 : 1;
    this.syncHints();
    this.applyOpeningFrame(0);
    this.needsRender = true;
  }

  stopOpeningAnimation(): void {
    if (this.disposed) return;
    this.openingAnim.active = false;
    this.openingAnim.startTime = -1;
    if (this.moveAnim.active) return;
    this.resetPose();
    this.writeDiscs();
    this.syncHints();
    this.needsRender = true;
  }

  isOpeningAnimating(): boolean {
    return this.openingAnim.active;
  }

  /** `winnerSeat` null is a draw: both colors hop. The color index only matches the shared signature. */
  startVictoryCelebration(
    winnerSeat: number | null,
    _colorIndex: LudoColorIndex | null = null,
    speedMultiplier: 1 | 2 = 1,
  ): void {
    if (this.disposed) return;
    if (this.moveAnim.active) this.finishMove();
    if (this.openingAnim.active) this.stopOpeningAnimation();

    const anim = this.victoryAnim;
    const speed = speedMultiplier === 2 ? 2 : 1;
    const disc =
      winnerSeat === null
        ? undefined
        : this.snapshot?.seats.find((s) => s.seat === winnerSeat)?.disc;

    anim.cells = [];
    let farthest = 0;
    for (let c = 0; c < CELL_COUNT; c++) {
      if (this.drawnBoard[c] === 0 || (disc !== undefined && this.drawnBoard[c] !== disc)) continue;
      anim.cells.push(c);
      farthest = Math.max(farthest, Math.hypot(cellX(c), cellZ(c)));
    }
    const sparks = Math.min(SPARK_MAX, anim.cells.length);
    anim.sparkCells = [];
    for (let i = 0; i < sparks; i++) {
      anim.sparkCells.push(anim.cells[Math.floor((i * anim.cells.length) / sparks)]);
    }

    anim.active = true;
    anim.startTime = -1;
    anim.speed = speed;
    anim.totalMs =
      (farthest * VICTORY_MS_PER_CELL + Math.max(VICTORY_HOP_MS, SPARK_MS)) / speed;
    anim.settled = false;
    this.syncHints();
    this.applyVictoryFrame(0);
    this.needsRender = true;
  }

  stopVictoryCelebration(): void {
    if (this.disposed) return;
    this.victoryAnim.active = false;
    this.victoryAnim.startTime = -1;
    this.sparkMesh.visible = false;
    if (this.moveAnim.active) return;
    this.resetPose();
    this.writeDiscs();
    this.syncHints();
    this.needsRender = true;
  }

  isAnimating(): boolean {
    return this.moveAnim.active;
  }

  /** `paused` freezes only the breathing glows; moves, opening and victory keep running. */
  update(now: number, paused = false): boolean {
    if (this.disposed) return false;

    // Runs before the hidden early return so pauses toggled while hidden are still counted
    if (paused) {
      if (this.idlePauseStartMs < 0) this.idlePauseStartMs = now;
    } else if (this.idlePauseStartMs >= 0) {
      this.idlePausedTotalMs += now - this.idlePauseStartMs;
      this.idlePauseStartMs = -1;
    }
    const idleNow = (paused ? this.idlePauseStartMs : now) - this.idlePausedTotalMs;

    const pulseFps = this.graphics.mahjongPulseFps;
    let changed = false;

    if (this.moveAnim.active) {
      this.stepMove(now);
      changed = true;
    }
    if (this.openingAnim.active) {
      this.stepOpening(now);
      changed = true;
    }
    if (this.victoryAnim.active && !this.victoryAnim.settled) {
      this.stepVictory(now);
      changed = true;
    }
    if (this.stepCornerRings(now)) changed = true;

    if (!this.visible) return false;

    const hasIdlePulse = this.hintMesh.visible || this.ghostMesh.visible;
    const pulseDue = hasIdlePulse && this.idlePulse.due(idleNow, pulseFps);
    if (pulseDue || changed || this.needsRender) {
      this.idlePulse.commit(idleNow, pulseFps);
      this.applyIdleGlow(idleNow, pulseFps > 0);
      if (pulseDue) changed = true;
    }

    if (changed) this.needsRender = true;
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

  getSeatAnchors(): LudoBoard3DAnchors {
    const { width, height } = this.viewport;
    let seat0: LudoBoard3DAnchor;
    let seat1: LudoBoard3DAnchor;
    if (height > width) {
      const below = this.projectWorldPoint(-3, TABLE_Y, SKIRT_HALF);
      const above = this.projectWorldPoint(3, TABLE_Y, -SKIRT_HALF);
      seat0 = this.toAnchor(below.x, below.y + Math.min(64, (height - below.y) * 0.5));
      seat1 = this.toAnchor(above.x, above.y - Math.min(64, above.y * 0.5));
    } else {
      // Beside the board: at most 72 px away, and never past the middle of the free strip
      const left = this.projectWorldPoint(-SKIRT_HALF, TABLE_Y, 3);
      const right = this.projectWorldPoint(SKIRT_HALF, TABLE_Y, -3);
      seat0 = this.toAnchor(left.x - Math.min(72, left.x * 0.5), left.y);
      seat1 = this.toAnchor(right.x + Math.min(72, (width - right.x) * 0.5), right.y);
    }
    const center = this.projectWorldPoint(0, 0, 0);
    return {
      seat0,
      seat1,
      seat2: null,
      seat3: null,
      center: this.toAnchor(center.x, center.y),
    };
  }

  releaseBackgroundResources(): void {
    if (this.disposed) return;
    this.needsRender = true;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.moveAnim.active = false;
    this.moveAnim.onSfx = null;
    this.openingAnim.active = false;
    this.victoryAnim.active = false;
    this.snapshot = null;

    if (this.visible) {
      this.visible = false;
      this.host.hideCanvas();
    }

    this.unsubscribeHost?.();
    this.unsubscribeHost = null;
    this.unsubscribeGraphics?.();
    this.unsubscribeGraphics = null;

    for (const mesh of this.ownedInstances) mesh.dispose();
    this.ownedInstances.length = 0;
    for (const geo of this.ownedGeometries) geo.dispose();
    this.ownedGeometries.length = 0;
    for (const mat of this.ownedMaterials) mat.dispose();
    this.ownedMaterials.length = 0;
    // Disposing a texture also cancels its pending download retry
    for (const tex of this.ownedTextures) tex.dispose();
    this.ownedTextures.length = 0;
    this.cornerRings.length = 0;
    this.scene.clear();
  }

  // ── Builders ───────────────────────────────────────────────────────────────

  private trackGeo<G extends T.BufferGeometry>(geo: G): G {
    this.ownedGeometries.push(geo);
    return geo;
  }

  private trackMat<M extends T.Material>(mat: M): M {
    this.ownedMaterials.push(mat);
    return mat;
  }

  private trackTexture<X extends T.Texture>(texture: X): X {
    this.ownedTextures.push(texture);
    return texture;
  }

  private addInstances(
    geo: T.BufferGeometry,
    mat: T.Material,
    capacity: number,
    renderOrder: number,
  ): T.InstancedMesh {
    const mesh = new T.InstancedMesh(geo, mat, capacity);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    // Three caches the bounds of the first instances, which would cull discs placed later
    mesh.frustumCulled = false;
    mesh.renderOrder = renderOrder;
    mesh.count = 0;
    mesh.visible = false;
    this.ownedInstances.push(mesh);
    this.scene.add(mesh);
    return mesh;
  }

  /** Shows artwork on `material` once it has arrived; until then its solid stand-in stays. */
  private loadArt(path: string, material: T.MeshStandardMaterial): void {
    const texture = loadTexture(path, () => {
      if (this.disposed) return;
      material.map = texture;
      this.needsRender = true;
    });
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = this.maxAnisotropy();
    this.trackTexture(texture);
  }

  private createEmblemMaterial(name: 'sun' | 'moon'): T.MeshStandardMaterial {
    const material = this.trackMat(
      new T.MeshStandardMaterial({
        map: this.trackTexture(createSolidTexture(0xffffff, 0)),
        roughness: 0.5,
        metalness: 0.05,
        transparent: true,
        depthWrite: false,
      }),
    );
    this.loadArt(`art/boardgame/reversi/emblem-${name}.webp`, material);
    return material;
  }

  private buildTable(): T.Mesh {
    const material = this.trackMat(
      new T.MeshStandardMaterial({
        map: this.trackTexture(createSolidTexture(0x42546f, 255)),
        roughness: 0.94,
        metalness: 0,
      }),
    );
    this.loadArt('art/boardgame/reversi/table.webp', material);
    // Unit size: updateCamera() stretches it over the visible part of the table
    const geo = this.trackGeo(new T.PlaneGeometry(1, 1));
    geo.rotateX(-Math.PI * 0.5);
    const mesh = new T.Mesh(geo, material);
    mesh.position.y = TABLE_Y;
    this.scene.add(mesh);

    // Soft shadow of the board on the cloth
    const shadowHalf = SKIRT_HALF + 0.95;
    const solid = (SKIRT_HALF - 0.35) / shadowHalf;
    const shadowGeo = this.trackGeo(new T.PlaneGeometry(shadowHalf * 2, shadowHalf * 2));
    shadowGeo.rotateX(-Math.PI * 0.5);
    const shadow = new T.Mesh(
      shadowGeo,
      this.trackMat(
        new T.MeshBasicMaterial({
          map: this.trackTexture(
            createShadowTexture((u, v) => {
              const du = Math.max(0, Math.abs(u) - solid);
              const dv = Math.max(0, Math.abs(v) - solid);
              return 1 - smooth01(Math.hypot(du, dv) / (1 - solid - 0.02));
            }),
          ),
          transparent: true,
          opacity: 0.62,
          depthWrite: false,
        }),
      ),
    );
    shadow.position.set(0.12, TABLE_Y + 0.02, 0.16);
    this.scene.add(shadow);
    return mesh;
  }

  /** Static opaque parts, one merged mesh per material. */
  private buildBoard(): void {
    const add = (geo: T.BufferGeometry, material: T.Material): void => {
      this.scene.add(new T.Mesh(this.trackGeo(geo), this.trackMat(material)));
    };

    add(
      createFrameGeo(FRAME_OUTER_HALF, 0.34, FRAME_INNER_HALF, 0.05, TABLE_Y + 0.08, FRAME_TOP_Y, 0.055),
      new T.MeshStandardMaterial({ color: 0xb9753f, roughness: 0.46, metalness: 0.03 }),
    );
    add(
      mergeGeometries([
        createFrameGeo(SKIRT_HALF, 0.38, 0, 0, TABLE_Y, TABLE_Y + 0.17, 0.035),
        // Inner lip between wood and felt; its outer side is buried in the frame
        createFrameGeo(FRAME_INNER_HALF + 0.04, 0.05, FELT_HALF, 0.04, -0.08, 0.075, 0.012),
      ]),
      new T.MeshStandardMaterial({ color: 0x74421f, roughness: 0.52, metalness: 0.03 }),
    );
    add(
      createFrameGeo(4.412, 0.2, 4.374, 0.17, FRAME_TOP_Y - 0.06, FRAME_TOP_Y + 0.022, 0),
      new T.MeshStandardMaterial({ color: 0xe9bd68, roughness: 0.32, metalness: 0.35 }),
    );

    const feltGeo = new T.PlaneGeometry(FELT_HALF * 2 + 0.06, FELT_HALF * 2 + 0.06);
    feltGeo.rotateX(-Math.PI * 0.5);
    const feltMat = new T.MeshStandardMaterial({
      map: this.trackTexture(createSolidTexture(0x23744e, 255)),
      roughness: 0.92,
      metalness: 0,
    });
    add(feltGeo, feltMat);
    this.loadArt('art/boardgame/reversi/board-felt.webp', feltMat);

    // Grid lines and star points come from the same numbers as cellX / cellZ
    const lineParts: T.BufferGeometry[] = [];
    const lineLength = BOARD_N + LINE_W;
    for (let i = 0; i <= BOARD_N; i++) {
      const at = i - GRID_HALF;
      const alongX = new T.BoxGeometry(lineLength, LINE_TOP_Y, LINE_W);
      alongX.translate(0, LINE_TOP_Y * 0.5, at);
      const alongZ = new T.BoxGeometry(LINE_W, LINE_TOP_Y, lineLength);
      alongZ.translate(at, LINE_TOP_Y * 0.5, 0);
      lineParts.push(alongX, alongZ);
    }
    for (const x of [-2, 2]) {
      for (const z of [-2, 2]) {
        const star = new T.CylinderGeometry(0.085, 0.085, 0.042, 20);
        star.translate(x, 0.021, z);
        lineParts.push(star);
      }
    }
    add(
      mergeGeometries(lineParts),
      new T.MeshStandardMaterial({ color: 0x0f2f20, roughness: 0.8, metalness: 0 }),
    );
  }

  // ── State to scene ─────────────────────────────────────────────────────────

  private syncFromSnapshot(): void {
    const snapshot = this.snapshot;
    if (!snapshot) return;
    this.drawnBoard.set(snapshot.board);

    const last = snapshot.lastEvent;
    if (last?.cell !== undefined) this.lastCell = last.cell;
    // A pass keeps the mark on the latest placement
    else if (!last || last.kind === 'match_start') this.lastCell = null;

    if (!this.openingAnim.active && !this.victoryAnim.active) this.resetPose();
    this.writeDiscs();
    this.syncLastMark();
    this.syncHints();
    this.needsRender = true;
  }

  private resetPose(): void {
    this.poseLift.fill(0);
    this.poseScale.fill(1);
    this.poseAngle.fill(0);
  }

  private writeDiscs(): void {
    let count = 0;
    for (let c = 0; c < CELL_COUNT; c++) {
      const disc = this.drawnBoard[c];
      const scale = this.poseScale[c];
      if (disc === 0 || scale <= 0) continue;
      const x = cellX(c);
      const z = cellZ(c);
      const lift = this.poseLift[c];
      const angle = this.poseAngle[c];

      if (angle > 0) {
        // Rolls away from the placed disc. Past the vertical the pose is measured back from the
        // new color's rest pose, so the emblem ends upright whatever the roll direction.
        this.tmpAxis
          .set(z - cellZ(this.moveAnim.cell), 0, cellX(this.moveAnim.cell) - x)
          .normalize();
        const turned = angle >= Math.PI * 0.5;
        const blackUp = (disc === 1) !== turned;
        this.tmpQuat
          .setFromAxisAngle(this.tmpAxis, turned ? angle - Math.PI : angle)
          .multiply(blackUp ? BLACK_UP : WHITE_UP);
      } else {
        this.tmpQuat.copy(disc === 1 ? BLACK_UP : WHITE_UP);
      }
      this.tmpPos.set(x, DISC_REST_Y + lift, z);
      this.tmpScale.setScalar(scale);
      this.discMesh.setMatrixAt(
        count,
        this.tmpMatrix.compose(this.tmpPos, this.tmpQuat, this.tmpScale),
      );

      const shade = clamp(1 - lift * 0.32, 0.4, 1) * scale;
      this.tmpPos.set(x + 0.03 + lift * 0.05, DISC_SHADOW_Y, z + 0.05);
      this.tmpScale.setScalar(shade);
      this.discShadowMesh.setMatrixAt(
        count,
        this.tmpMatrix.compose(this.tmpPos, WHITE_UP, this.tmpScale),
      );
      count += 1;
    }
    this.discMesh.instanceMatrix.needsUpdate = true;
    this.discShadowMesh.instanceMatrix.needsUpdate = true;
    for (const mesh of [this.discMesh, this.sunMesh, this.moonMesh, this.discShadowMesh]) {
      mesh.count = count;
      mesh.visible = count > 0;
    }
  }

  private syncLastMark(): void {
    const cell = this.lastCell;
    const shown = cell !== null && this.drawnBoard[cell] !== 0;
    this.lastMark.visible = shown;
    if (shown) this.lastMark.position.set(cellX(cell), LAST_MARK_Y, cellZ(cell));
  }

  private hintsReady(): boolean {
    return (
      this.canPlay &&
      this.snapshot?.phase === 'awaiting_move' &&
      !this.moveAnim.active &&
      !this.openingAnim.active &&
      !this.victoryAnim.active
    );
  }

  private findLegalMove(cell: number): ReversiMove | undefined {
    return this.snapshot?.legalMoves.find((move) => move.cell === cell);
  }

  private syncHints(): void {
    const snapshot = this.snapshot;
    const ready = this.hintsReady() && snapshot !== null;
    const preview =
      ready && this.previewCell !== null ? this.findLegalMove(this.previewCell) : undefined;
    if (ready && !preview) this.previewCell = null;

    const dots = ready
      ? snapshot.legalMoves.filter((move) => move !== preview).map((move) => move.cell)
      : [];
    this.placeFlat(this.hintMesh, dots, HINT_Y);
    this.placeFlat(this.flipRingMesh, preview?.flipped ?? [], FLIP_RING_Y);

    this.ghostMesh.visible = preview !== undefined;
    if (ready && preview) {
      const disc = snapshot.seats.find((s) => s.seat === snapshot.turnSeat)?.disc ?? 1;
      this.ghostMesh.position.set(cellX(preview.cell), DISC_REST_Y, cellZ(preview.cell));
      this.ghostMesh.quaternion.copy(disc === 1 ? BLACK_UP : WHITE_UP);
    }
  }

  private placeFlat(mesh: T.InstancedMesh, cells: readonly number[], y: number): void {
    for (let i = 0; i < cells.length; i++) {
      mesh.setMatrixAt(i, this.tmpMatrix.makeTranslation(cellX(cells[i]), y, cellZ(cells[i])));
    }
    mesh.count = cells.length;
    mesh.visible = cells.length > 0;
    mesh.instanceMatrix.needsUpdate = true;
  }

  private applyIdleGlow(now: number, animated: boolean): void {
    const pulse = animated ? 0.5 + 0.5 * Math.sin(now * 0.0052) : 1;
    this.hintMat.opacity = 0.5 + 0.3 * pulse;
    this.flipRingMat.opacity = 0.72 + 0.26 * pulse;
    this.ghostMat.opacity = 0.52 + 0.14 * pulse;
  }

  // ── Animations ─────────────────────────────────────────────────────────────

  private stepMove(now: number): void {
    const anim = this.moveAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);
    this.applyMoveFrame(elapsed);

    // The callback may replace or clear the running move, so state is settled before each call
    const onSfx = anim.onSfx;
    const landedNow = !anim.landed && elapsed >= anim.dropMs;
    let flipLanded = false;
    while (anim.flipCursor < anim.flips.length && elapsed >= anim.flips[anim.flipCursor].endMs) {
      if (anim.flips[anim.flipCursor].sfx) flipLanded = true;
      anim.flipCursor += 1;
    }
    const corner = landedNow && CORNER_CELLS.includes(anim.cell);
    if (landedNow) {
      anim.landed = true;
      this.lastCell = anim.cell;
      this.syncLastMark();
      if (corner) this.spawnCornerRings(anim.cell, now, anim.speed);
    }
    if (elapsed >= anim.totalMs) this.finishMove();

    if (landedNow) onSfx?.('reversiPlace');
    if (corner) onSfx?.('reversiCorner');
    if (flipLanded) onSfx?.('reversiFlip');
  }

  private applyMoveFrame(elapsed: number): void {
    const anim = this.moveAnim;
    this.poseLift[anim.cell] = dropLift(elapsed, anim.dropMs, anim.settleMs);
    this.poseScale[anim.cell] = dropScale(elapsed, anim.dropMs);
    for (const flip of anim.flips) {
      const t = (elapsed - flip.startMs) / (flip.endMs - flip.startMs);
      if (t <= 0) continue;
      if (t >= 1) {
        this.drawnBoard[flip.cell] = anim.disc;
        this.poseLift[flip.cell] = 0;
        this.poseAngle[flip.cell] = 0;
      } else {
        this.poseLift[flip.cell] = FLIP_HEIGHT * Math.sin(Math.PI * t);
        this.poseAngle[flip.cell] = Math.PI * smooth01(t);
      }
    }
    this.writeDiscs();
  }

  /** Jumps to the end of the move and shows the latest snapshot. */
  private finishMove(): void {
    const anim = this.moveAnim;
    anim.active = false;
    anim.startTime = -1;
    anim.onSfx = null;
    this.drawnBoard[anim.cell] = anim.disc;
    for (const flip of anim.flips) this.drawnBoard[flip.cell] = anim.disc;
    this.lastCell = anim.cell;
    this.resetPose();

    if (this.snapshot && (this.snapshot.lastEvent?.seq ?? -1) !== anim.beforeSeq) {
      this.syncFromSnapshot();
      return;
    }
    // The caller has not delivered the position after this move yet
    this.canPlay = false;
    this.writeDiscs();
    this.syncLastMark();
    this.syncHints();
    this.needsRender = true;
  }

  private stepOpening(now: number): void {
    const anim = this.openingAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);
    const totalMs =
      (OPENING_INTERVAL_MS * (OPENING_CELLS.length - 1) + DROP_MS + SETTLE_MS) / anim.speed;
    if (elapsed >= totalMs) this.stopOpeningAnimation();
    else this.applyOpeningFrame(elapsed);
  }

  private applyOpeningFrame(elapsed: number): void {
    const { speed } = this.openingAnim;
    this.resetPose();
    for (let i = 0; i < OPENING_CELLS.length; i++) {
      const cell = OPENING_CELLS[i];
      const local = elapsed - (OPENING_INTERVAL_MS * i) / speed;
      this.poseLift[cell] = dropLift(local, DROP_MS / speed, SETTLE_MS / speed);
      this.poseScale[cell] = local < 0 ? 0 : dropScale(local, DROP_MS / speed);
    }
    this.writeDiscs();
  }

  private stepVictory(now: number): void {
    const anim = this.victoryAnim;
    if (anim.startTime < 0) anim.startTime = now;
    const elapsed = Math.max(0, now - anim.startTime);
    this.applyVictoryFrame(elapsed);
    anim.settled = elapsed >= anim.totalMs;
  }

  private applyVictoryFrame(elapsed: number): void {
    const anim = this.victoryAnim;
    this.resetPose();
    for (const cell of anim.cells) {
      const delay = Math.hypot(cellX(cell), cellZ(cell)) * VICTORY_MS_PER_CELL;
      const t = (elapsed * anim.speed - delay) / VICTORY_HOP_MS;
      if (t > 0 && t < 1) this.poseLift[cell] = VICTORY_HOP_HEIGHT * Math.sin(Math.PI * t);
    }
    this.writeDiscs();

    let count = 0;
    for (let i = 0; i < anim.sparkCells.length; i++) {
      const x = cellX(anim.sparkCells[i]);
      const z = cellZ(anim.sparkCells[i]);
      const t = (elapsed * anim.speed - Math.hypot(x, z) * VICTORY_MS_PER_CELL) / SPARK_MS;
      if (t <= 0 || t >= 1) continue;
      const drift = 0.55 * t;
      const heading = i * 2.4; // Golden angle: neighbors drift apart
      this.tmpPos.set(
        x + Math.cos(heading) * drift,
        0.45 + 1.9 * (1 - (1 - t) * (1 - t)),
        z + Math.sin(heading) * drift,
      );
      this.tmpAxis.set(0.4, 1, 0.2).normalize();
      this.tmpQuat.setFromAxisAngle(this.tmpAxis, t * TAU + i);
      this.tmpScale.setScalar(Math.sin(Math.PI * t) * (0.8 + (i % 3) * 0.25));
      this.sparkMesh.setMatrixAt(
        count,
        this.tmpMatrix.compose(this.tmpPos, this.tmpQuat, this.tmpScale),
      );
      count += 1;
    }
    this.sparkMesh.count = count;
    this.sparkMesh.visible = count > 0;
    this.sparkMesh.instanceMatrix.needsUpdate = true;
  }

  private spawnCornerRings(cell: number, now: number, speed: number): void {
    for (let i = 0; i < this.cornerRings.length; i++) {
      const ring = this.cornerRings[i];
      ring.active = true;
      ring.startMs = now + (CORNER_RING_DELAY_MS * i) / speed;
      ring.durationMs = CORNER_RING_MS / speed;
      ring.mesh.position.set(cellX(cell), CORNER_RING_Y, cellZ(cell));
      ring.mesh.visible = false;
    }
  }

  /** True while any ring is running, including the frame that hides the last one. */
  private stepCornerRings(now: number): boolean {
    let running = false;
    for (const ring of this.cornerRings) {
      if (!ring.active) continue;
      running = true;
      const t = (now - ring.startMs) / ring.durationMs;
      if (t < 0) continue;
      if (t >= 1) {
        ring.active = false;
        ring.mesh.visible = false;
        continue;
      }
      ring.mesh.visible = true;
      ring.mesh.scale.setScalar(1 + 1.1 * (1 - (1 - t) * (1 - t)));
      ring.mat.opacity = 0.95 * (1 - t);
    }
    return running;
  }

  private hideCornerRings(): void {
    for (const ring of this.cornerRings) {
      ring.active = false;
      ring.mesh.visible = false;
    }
  }

  // ── Renderer, buffer and camera ────────────────────────────────────────────

  private adoptRenderer(renderer: T.WebGLRenderer): void {
    if (this.disposed) return;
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

  private updateCamera(): void {
    const { width, height, topReserved, bottomReserved, leftInset, rightInset } = this.viewport;
    const portrait = height > width;
    const marginY = portrait ? 6 : 4;
    let left = Math.max(leftInset + 4, 8);
    let right = width - Math.max(rightInset + 4, 8);
    let top = topReserved + marginY;
    let bottom = height - bottomReserved - marginY;
    if (right <= left) {
      left = 0;
      right = width;
    }
    if (bottom <= top) {
      top = 0;
      bottom = height;
    }

    const cam = this.camera;
    cam.aspect = width / height;
    cam.setViewOffset(
      width,
      height,
      (width - left - right) * 0.5,
      (height - top - bottom) * 0.5,
      width,
      height,
    );

    const ndcW = ((right - left) / width) * 2;
    const ndcH = ((bottom - top) / height) * 2;
    const ndcCenterY = 1 - (top + bottom) / height;
    const pitch = T.MathUtils.degToRad(CAMERA_PITCH_DEG);
    const sinP = Math.sin(pitch);
    const cosP = Math.cos(pitch);
    const tanHalfFov = Math.tan(T.MathUtils.degToRad(CAMERA_FOV_DEG * 0.5));

    // Distance until the limiting side is filled exactly, target shift until it is centered
    let dist = 30;
    let lookZ = 0;
    const place = (): void => {
      cam.position.set(0, dist * sinP, lookZ + dist * cosP);
      cam.lookAt(0, 0, lookZ);
      cam.updateMatrixWorld();
    };
    for (let iter = 0; iter < 8; iter++) {
      place();
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const point of FIT_POINTS) {
        this.tmpVec.copy(point).project(cam);
        minX = Math.min(minX, this.tmpVec.x);
        maxX = Math.max(maxX, this.tmpVec.x);
        minY = Math.min(minY, this.tmpVec.y);
        maxY = Math.max(maxY, this.tmpVec.y);
      }
      dist = clamp(dist * Math.max((maxX - minX) / ndcW, (maxY - minY) / ndcH), 12, 170);
      lookZ -= (((minY + maxY) * 0.5 - ndcCenterY) * dist * tanHalfFov) / sinP;
    }
    place();
    this.coverTable();
  }

  /** Lays the whole table artwork over the visible part of the table, turned to its longer side. */
  private coverTable(): void {
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const x of [-1, 1]) {
      for (const y of [-1, 1]) {
        this.raycaster.setFromCamera(this.tmpNdc.set(x, y), this.camera);
        const hit = this.raycaster.ray.intersectPlane(TABLE_PLANE, this.tmpVec);
        if (!hit) continue;
        minX = Math.min(minX, hit.x);
        maxX = Math.max(maxX, hit.x);
        minZ = Math.min(minZ, hit.z);
        maxZ = Math.max(maxZ, hit.z);
      }
    }
    if (minX >= maxX || minZ >= maxZ) return;
    const spanX = maxX - minX;
    const spanZ = maxZ - minZ;
    const upright = spanZ > spanX;
    const artW =
      Math.max(upright ? spanZ : spanX, (upright ? spanX : spanZ) * TABLE_ART_ASPECT) * 1.02;
    this.tableMesh.position.set((minX + maxX) * 0.5, TABLE_Y, (minZ + maxZ) * 0.5);
    this.tableMesh.rotation.y = upright ? Math.PI * 0.5 : 0;
    this.tableMesh.scale.set(artW, 1, artW / TABLE_ART_ASPECT);
  }

  private projectWorldPoint(x: number, y: number, z: number): { x: number; y: number } {
    this.tmpVec.set(x, y, z).project(this.camera);
    return {
      x: (this.tmpVec.x * 0.5 + 0.5) * this.viewport.width,
      y: (0.5 - this.tmpVec.y * 0.5) * this.viewport.height,
    };
  }

  private toAnchor(x: number, y: number): LudoBoard3DAnchor {
    const { width, height } = this.viewport;
    return { x, y, visible: x >= 0 && x <= width && y >= 0 && y <= height };
  }
}

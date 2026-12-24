import * as T from 'three';
import type { SharedThreeHost } from './shared-renderer.ts';
import { assetUrl } from '../view/asset-url.ts';
import {
  MAHJONG_ATLAS_COLS,
  MAHJONG_ATLAS_ROWS,
  mahjongAtlasCellIndex,
  renderMahjongAtlasCanvas,
} from '../view/mahjong-tiles.ts';
import type { DiscardEntry, Meld, TileInstance, TileType } from '../game/mahjong/index.ts';

export type MahjongTable3DSeatSnapshot = {
  readonly seat: number;
  readonly seatWind: number; // 0=东 1=南 2=西 3=北
  readonly score: number;
  readonly concealedCount: number;
  readonly hasDrawnTile: boolean;
  readonly isRiichi: boolean;
  readonly melds: readonly Meld[];
  readonly discards: readonly DiscardEntry[];
  readonly kita: readonly TileInstance[];
};

export type MahjongTable3DState = {
  readonly playerCount: 3 | 4;
  readonly roundWind: number;
  readonly roundNumber: number;
  readonly roundText: string;
  readonly wallText: string;
  readonly windLabels: readonly [string, string, string, string];
  readonly turnSeat: number;
  readonly riichiSticks: number;
  readonly seats: readonly MahjongTable3DSeatSnapshot[];
  readonly lastDiscard: { seat: number; discardIndex: number } | null;
  readonly highlightType: TileType | null;
};

export type MahjongTable3DViewport = {
  readonly width: number;
  readonly height: number;
  readonly topReserved: number;
  readonly bottomReserved: number;
  readonly leftInset: number;
  readonly rightInset: number;
};

export type MahjongTable3DAnchor = {
  readonly x: number;
  readonly y: number;
  readonly visible: boolean;
};

export type MahjongTable3DAnchors = {
  readonly top: MahjongTable3DAnchor | null;
  readonly left: MahjongTable3DAnchor;
  readonly right: MahjongTable3DAnchor;
  readonly center: MahjongTable3DAnchor;
};

type TableSide = 'bottom' | 'right' | 'top' | 'left';

const TABLE_SIDES: readonly TableSide[] = ['bottom', 'right', 'top', 'left'];

// Table architectural dimensions (world units, table felt surface at y = 0)
const FELT_SIZE = 16.0;
const FELT_HALF = FELT_SIZE * 0.5; // 8.0
const FRAME_WIDTH = 1.45;
const FRAME_HEIGHT = 0.42;
const FRAME_OUTER_HALF = FELT_HALF + FRAME_WIDTH; // 9.45
const SURROUND_SIZE = 96.0; // ±48 prevents any background void on extreme aspect ratios

// Center LCD console & riichi stick dimensions
const CONSOLE_SIZE = 4.3;
const CONSOLE_HALF = CONSOLE_SIZE * 0.5; // 2.15
const CONSOLE_HEIGHT = 0.14;
const RIICHI_STICK_Z = 2.45;
const RIICHI_STICK_W = 2.1;
const RIICHI_STICK_D = 0.16;
const RIICHI_STICK_H = 0.09;

// 3D Mahjong tile dimensions (flat lying on XZ plane: width X, length Z, thickness Y)
const TILE_W = 0.78;
const TILE_L = 1.06;
const TILE_H = 0.50;
const TILE_JADE_H = 0.14;
const TILE_IVORY_H = TILE_H - TILE_JADE_H; // 0.36
const ATLAS_CELL_COUNT = 38;
const INDEX_BACK = 37;

// Discard river layout in seat-local coordinates (seat sits at +Z looking toward -Z)
const RIVER_COLS = 6;
const RIVER_COL_GAP = 0.035;
const RIVER_ROW_GAP = 0.06;
const RIVER_ROW_STEP = TILE_L + RIVER_ROW_GAP;
const RIVER_START_Z = 2.85;
const RIVER_START_X = -(RIVER_COLS * TILE_W + (RIVER_COLS - 1) * RIVER_COL_GAP) * 0.5;

// Opponent standing hand, open melds & 3P kita layout
const STANDING_HAND_Z = 7.05;
const STANDING_HAND_STEP = TILE_W + 0.025;
const DRAWN_TILE_GAP = 0.36;
const MELD_START_RIGHT_X = 7.15;
const MELD_BOTTOM_Z = 7.45;
const MELD_TILE_GAP = 0.03;
const MELD_GROUP_GAP = 0.24;
const KITA_CENTER_Z = 5.65;

// Drop animation timing
const DROP_ANIM_MS = 150;
const DROP_ANIM_HEIGHT = 0.62;

// World-space anchor positions for 2D opponent avatar plates & table center
const ANCHOR_LEFT = new T.Vector3(-8.8, 0.5, -0.4);
const ANCHOR_RIGHT = new T.Vector3(8.8, 0.5, -0.4);
const ANCHOR_TOP = new T.Vector3(4.4, 0.5, -8.3);
const ANCHOR_CENTER = new T.Vector3(0, 0, 0);

// Critical 3D table bounding points that must remain inside the safe viewport
const CAMERA_FIT_POINTS: readonly T.Vector3[] = [
  // Left & right standing hands outer edges (ground & top of standing tiles)
  new T.Vector3(-7.85, 0, -5.8),
  new T.Vector3(7.85, 0, -5.8),
  new T.Vector3(-7.85, 1.1, -5.8),
  new T.Vector3(7.85, 1.1, -5.8),
  new T.Vector3(-7.85, 0, 5.8),
  new T.Vector3(7.85, 0, 5.8),
  new T.Vector3(-7.85, 1.1, 5.8),
  new T.Vector3(7.85, 1.1, 5.8),
  // Top opponent standing hand outer edge
  new T.Vector3(-5.6, 1.1, -7.6),
  new T.Vector3(5.6, 1.1, -7.6),
  // Bottom (self) discard river near edge
  new T.Vector3(-3.6, 0.55, 6.6),
  new T.Vector3(3.6, 0.55, 6.6),
];

const CENTER_CANVAS_SIZE = 512;
const CENTER_FONT_STACK =
  '"Noto Serif JP", "Hiragino Mincho ProN", "Source Han Serif SC", "PingFang SC", "Microsoft YaHei", sans-serif';
const LED_FONT_STACK =
  '"DIN Alternate", "Bahnschrift", "Segoe UI", "PingFang SC", "Helvetica Neue", Arial, sans-serif';

type ColoredBoxPart = {
  readonly w: number;
  readonly h: number;
  readonly d: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly color: number;
};

type TurnBarEntry = {
  readonly group: T.Group;
  readonly coreMat: T.MeshBasicMaterial;
  readonly glowMat: T.MeshBasicMaterial;
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function sideRotationY(side: TableSide): number {
  switch (side) {
    case 'bottom':
      return 0;
    case 'right':
      return Math.PI * 0.5;
    case 'top':
      return Math.PI;
    case 'left':
      return -Math.PI * 0.5;
  }
}

function seatToSide(seat: number, playerCount: 3 | 4): TableSide | null {
  if (seat === 0) return 'bottom';
  if (seat === 1) return 'right';
  if (playerCount === 3) {
    return seat === 2 ? 'left' : null;
  }
  if (seat === 2) return 'top';
  if (seat === 3) return 'left';
  return null;
}

/**
 * Merges multiple axis-aligned boxes with per-box vertex colors into a single indexed BufferGeometry.
 * Eliminates internal draw-call overhead while keeping sharp jade-back / ivory-body transitions.
 */
function mergeColoredBoxes(parts: readonly ColoredBoxPart[]): T.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const colorTmp = new T.Color();
  let vertexOffset = 0;

  for (const part of parts) {
    const box = new T.BoxGeometry(part.w, part.h, part.d);
    box.translate(part.x, part.y, part.z);
    const posAttr = box.getAttribute('position');
    const normAttr = box.getAttribute('normal');
    const idxAttr = box.getIndex();

    colorTmp.setHex(part.color);
    const count = posAttr.count;
    for (let i = 0; i < count; i++) {
      positions.push(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
      normals.push(normAttr.getX(i), normAttr.getY(i), normAttr.getZ(i));
      colors.push(colorTmp.r, colorTmp.g, colorTmp.b);
    }

    if (idxAttr) {
      for (let i = 0; i < idxAttr.count; i++) {
        indices.push(idxAttr.getX(i) + vertexOffset);
      }
    } else {
      for (let i = 0; i < count; i++) {
        indices.push(vertexOffset + i);
      }
    }

    vertexOffset += count;
    box.dispose();
  }

  const merged = new T.BufferGeometry();
  merged.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  merged.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  merged.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  merged.setIndex(indices);
  merged.computeBoundingSphere();
  return merged;
}

/**
 * Remaps a PlaneGeometry's UVs onto the clean interior face (or jade back) of a tile atlas cell.
 * Cropping out the 2D fake thickness lip and outer stroke lets the real 3D jade/ivory tile body
 * carry the depth while keeping the tile symbol centered, sharp, and bright.
 */
function remapPlaneUvToAtlasCell(geo: T.PlaneGeometry, cellIndex: number): void {
  const col = cellIndex % MAHJONG_ATLAS_COLS;
  const row = Math.floor(cellIndex / MAHJONG_ATLAS_COLS);
  const isBack = cellIndex === INDEX_BACK;

  // Sub-cell normalized bounds inside 80x112 tile cell
  const fx0 = isBack ? 3.5 / 80 : 3.4 / 80;
  const fx1 = isBack ? 76.5 / 80 : 76.6 / 80;
  const fy0 = isBack ? 3.5 / 112 : 12.0 / 112;
  const fy1 = isBack ? 101.5 / 112 : 108.0 / 112;

  const u0 = (col + fx0) / MAHJONG_ATLAS_COLS;
  const u1 = (col + fx1) / MAHJONG_ATLAS_COLS;
  // CanvasTexture uses flipY = true: v = 1 is canvas top, v = 0 is canvas bottom
  const vTop = 1 - (row + fy0) / MAHJONG_ATLAS_ROWS;
  const vBot = 1 - (row + fy1) / MAHJONG_ATLAS_ROWS;

  const uv = geo.getAttribute('uv');
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    uv.setXY(i, u0 + u * (u1 - u0), vBot + v * (vTop - vBot));
  }
  uv.needsUpdate = true;
}

/**
 * Creates a warm dark-walnut tatami/parlor wood-plank canvas texture for the outer surround floor.
 */
function createSurroundWoodTexture(): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#241811';
    ctx.fillRect(0, 0, 256, 256);

    const plankH = 64;
    const tones = ['#261912', '#21160f', '#291c14', '#1f140e'];
    for (let row = 0; row < 4; row++) {
      const y = row * plankH;
      ctx.fillStyle = tones[row % tones.length];
      ctx.fillRect(0, y, 256, plankH);

      // Subtle wood grain streaks
      for (let g = 0; g < 18; g++) {
        const gy = y + ((g * 7 + row * 11) % plankH);
        ctx.fillStyle = g % 2 === 0 ? 'rgba(255, 215, 170, 0.025)' : 'rgba(8, 4, 2, 0.08)';
        ctx.fillRect(0, gy, 256, 1.5);
      }

      // Plank seam
      ctx.fillStyle = 'rgba(10, 5, 3, 0.42)';
      ctx.fillRect(0, y, 256, 2);
      const jointX = ((row * 97 + 44) % 210) + 20;
      ctx.fillRect(jointX, y, 2, plankH);
    }
  }

  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = T.RepeatWrapping;
  texture.wrapT = T.RepeatWrapping;
  texture.repeat.set(10, 10);
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  return { canvas, texture };
}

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

function buildCenterSignature(state: MahjongTable3DState): string {
  let sig = `${state.playerCount}|${state.roundWind}|${state.roundNumber}|${state.roundText}|${state.wallText}|${state.turnSeat}|${state.riichiSticks}|${state.windLabels.join(',')}`;
  for (let i = 0; i < state.seats.length; i++) {
    const s = state.seats[i];
    sig += `;${s.seat}:${s.seatWind}:${s.score}`;
  }
  return sig;
}

function buildTilesSignature(state: MahjongTable3DState): string {
  const ld = state.lastDiscard ? `${state.lastDiscard.seat}:${state.lastDiscard.discardIndex}` : '-';
  let sig = `${state.playerCount}|${state.highlightType ?? -1}|${ld}`;
  for (let i = 0; i < state.seats.length; i++) {
    const s = state.seats[i];
    sig += `|S${s.seat}:${s.concealedCount}:${s.hasDrawnTile ? 1 : 0}:${s.isRiichi ? 1 : 0}`;
    sig += ':D';
    for (let j = 0; j < s.discards.length; j++) {
      const d = s.discards[j];
      sig += `${d.tile.type}${d.tile.red ? 'r' : ''}${d.isRiichi ? 'R' : ''}${d.called ? 'c' : ''},`;
    }
    sig += ':M';
    for (let j = 0; j < s.melds.length; j++) {
      const m = s.melds[j];
      sig += `${m.kind}(${m.calledTile?.id ?? -1})`;
      for (let k = 0; k < m.tiles.length; k++) {
        const mt = m.tiles[k];
        sig += `${mt.id}:${mt.type}${mt.red ? 'r' : ''},`;
      }
      sig += '/';
    }
    sig += ':K';
    for (let j = 0; j < s.kita.length; j++) {
      const kt = s.kita[j];
      sig += `${kt.type}${kt.red ? 'r' : ''},`;
    }
  }
  return sig;
}

export class MahjongTable3DScene {
  private readonly host: SharedThreeHost;
  private readonly uiCanvas: HTMLCanvasElement;
  private renderer: T.WebGLRenderer;
  private contextLost: boolean;
  private unsubscribeHost: (() => void) | null = null;

  private readonly scene = new T.Scene();
  private readonly camera = new T.PerspectiveCamera(33, 16 / 9, 0.5, 220);
  private readonly clearColor = new T.Color(0x1a110c);

  // Owned GPU asset lists for deterministic zero-leak disposal
  private readonly ownedGeometries: T.BufferGeometry[] = [];
  private readonly ownedMaterials: T.Material[] = [];

  // Textures & offscreen canvases
  private readonly atlasCanvas: HTMLCanvasElement;
  private readonly atlasTexture: T.CanvasTexture;
  private readonly centerCanvas: HTMLCanvasElement;
  private readonly centerTexture: T.CanvasTexture;
  private readonly surroundCanvas: HTMLCanvasElement;
  private readonly surroundTexture: T.CanvasTexture;
  private feltTexture: T.Texture | null = null;
  private readonly feltMaterial: T.MeshStandardMaterial;

  // Shared 3D tile geometry & material pool (allocated once, reused across all tiles)
  private readonly geoFlatFaceUpBody: T.BufferGeometry;
  private readonly geoFlatFaceDownBody: T.BufferGeometry;
  private readonly geoStandingBody: T.BufferGeometry;
  private readonly geoStandingBackPlate: T.BufferGeometry;
  private readonly facePlateGeos: readonly T.BufferGeometry[];
  private readonly geoFlatShadow: T.BufferGeometry;
  private readonly geoStandingShadow: T.BufferGeometry;
  private readonly geoFlatHighlight: T.BufferGeometry;

  private readonly matTileBody: T.MeshStandardMaterial;
  private readonly matTileFace: T.MeshStandardMaterial;
  private readonly matTileShadow: T.MeshBasicMaterial;
  private readonly matTileHighlight: T.MeshBasicMaterial;

  // Dynamic scene graph nodes
  private readonly tilesGroup = new T.Group();
  private readonly riichiSticks = new Map<TableSide, T.Group>();
  private readonly turnBars = new Map<TableSide, TurnBarEntry>();
  private readonly discardCursorGroup = new T.Group();

  // Animation & state tracking
  private viewport: MahjongTable3DViewport = {
    width: 1280,
    height: 720,
    topReserved: 56,
    bottomReserved: 120,
    leftInset: 0,
    rightInset: 0,
  };
  private visible = false;
  private disposed = false;
  private needsRender = true;
  private lastPlayerCount: 3 | 4 = 4;
  private activeTurnSide: TableSide | null = null;
  private lastCenterSig = '';
  private lastTilesSig = '';
  private lastDiscardKey: string | null = null;
  private lastDiscardGroup: T.Group | null = null;
  private dropAnimStart = 0;
  private dropAnimActive = false;
  private hasDiscardCursor = false;
  private cursorBaseX = 0;
  private cursorBaseZ = 0;

  // Scratch vectors to avoid per-frame allocations
  private readonly tmpProj = new T.Vector3();

  constructor(host: SharedThreeHost, uiCanvas: HTMLCanvasElement) {
    this.host = host;
    this.uiCanvas = uiCanvas;
    this.renderer = host.renderer;
    this.contextLost = host.contextLost;

    this.host.mountCanvas(uiCanvas);
    this.scene.background = this.clearColor;

    // 1. Warm bright parlor lighting (no harsh black shadows so tile faces stay crisp)
    const hemiLight = new T.HemisphereLight(0xfffaf0, 0x264438, 1.15);
    const keyLight = new T.DirectionalLight(0xfff6e6, 0.95);
    keyLight.position.set(5, 22, 11);
    const fillLight = new T.DirectionalLight(0xd9e8ff, 0.32);
    fillLight.position.set(-10, 14, -9);
    this.scene.add(hemiLight, keyLight, fillLight);

    // 2. Shared high-res tile atlas texture (single CanvasTexture for all 38 tile cells)
    this.atlasCanvas = renderMahjongAtlasCanvas();
    this.atlasTexture = new T.CanvasTexture(this.atlasCanvas);
    this.atlasTexture.colorSpace = T.SRGBColorSpace;
    this.atlasTexture.generateMipmaps = true;
    this.atlasTexture.minFilter = T.LinearMipmapLinearFilter;
    this.atlasTexture.magFilter = T.LinearFilter;
    this.atlasTexture.anisotropy = this.maxAnisotropy();
    this.atlasTexture.needsUpdate = true;

    // 3. Shared tile materials
    this.matTileBody = this.trackMat(
      new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.34,
        metalness: 0.03,
      }),
    );
    this.matTileFace = this.trackMat(
      new T.MeshStandardMaterial({
        map: this.atlasTexture,
        color: 0xffffff,
        roughness: 0.28,
        metalness: 0.02,
      }),
    );
    this.matTileShadow = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0x04120b,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      }),
    );
    this.matTileHighlight = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0x45e6ff,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      }),
    );

    // 4. Shared 3D tile geometries (allocated once, reused across entire session)
    this.geoFlatFaceUpBody = this.trackGeo(
      mergeColoredBoxes([
        {
          w: TILE_W,
          h: TILE_JADE_H,
          d: TILE_L,
          x: 0,
          y: TILE_JADE_H * 0.5,
          z: 0,
          color: 0x167850,
        },
        {
          w: TILE_W,
          h: TILE_IVORY_H,
          d: TILE_L,
          x: 0,
          y: TILE_JADE_H + TILE_IVORY_H * 0.5,
          z: 0,
          color: 0xf6ecd6,
        },
      ]),
    );

    this.geoFlatFaceDownBody = this.trackGeo(
      mergeColoredBoxes([
        {
          w: TILE_W,
          h: TILE_IVORY_H,
          d: TILE_L,
          x: 0,
          y: TILE_IVORY_H * 0.5,
          z: 0,
          color: 0xf0e3c6,
        },
        {
          w: TILE_W,
          h: TILE_JADE_H,
          d: TILE_L,
          x: 0,
          y: TILE_IVORY_H + TILE_JADE_H * 0.5,
          z: 0,
          color: 0x167850,
        },
      ]),
    );

    // Standing opponent tile: jade back toward -Z (table center/camera), ivory body toward +Z (opponent)
    this.geoStandingBody = this.trackGeo(
      mergeColoredBoxes([
        {
          w: TILE_W,
          h: TILE_L,
          d: TILE_JADE_H,
          x: 0,
          y: TILE_L * 0.5,
          z: -TILE_H * 0.5 + TILE_JADE_H * 0.5,
          color: 0x167850,
        },
        {
          w: TILE_W,
          h: TILE_L,
          d: TILE_IVORY_H,
          x: 0,
          y: TILE_L * 0.5,
          z: -TILE_H * 0.5 + TILE_JADE_H + TILE_IVORY_H * 0.5,
          color: 0xf7eed8,
        },
      ]),
    );

    const standingBackGeo = new T.PlaneGeometry(TILE_W - 0.03, TILE_L - 0.03);
    remapPlaneUvToAtlasCell(standingBackGeo, INDEX_BACK);
    standingBackGeo.rotateY(Math.PI); // faces -Z (toward table center)
    standingBackGeo.translate(0, TILE_L * 0.5, -TILE_H * 0.5 - 0.004);
    this.geoStandingBackPlate = this.trackGeo(standingBackGeo);

    const plates: T.BufferGeometry[] = new Array(ATLAS_CELL_COUNT);
    for (let cell = 0; cell < ATLAS_CELL_COUNT; cell++) {
      const plane = new T.PlaneGeometry(TILE_W - 0.03, TILE_L - 0.03);
      remapPlaneUvToAtlasCell(plane, cell);
      plane.rotateX(-Math.PI * 0.5);
      plane.translate(0, TILE_H + 0.004, 0);
      plates[cell] = this.trackGeo(plane);
    }
    this.facePlateGeos = plates;

    const flatShadowGeo = new T.PlaneGeometry(TILE_W + 0.09, TILE_L + 0.09);
    flatShadowGeo.rotateX(-Math.PI * 0.5);
    flatShadowGeo.translate(0.02, 0.004, 0.02);
    this.geoFlatShadow = this.trackGeo(flatShadowGeo);

    const standingShadowGeo = new T.PlaneGeometry(TILE_W + 0.08, TILE_H + 0.14);
    standingShadowGeo.rotateX(-Math.PI * 0.5);
    standingShadowGeo.translate(0, 0.004, 0);
    this.geoStandingShadow = this.trackGeo(standingShadowGeo);

    const flatHighlightGeo = new T.PlaneGeometry(TILE_W + 0.04, TILE_L + 0.04);
    flatHighlightGeo.rotateX(-Math.PI * 0.5);
    flatHighlightGeo.translate(0, TILE_H + 0.012, 0);
    this.geoFlatHighlight = this.trackGeo(flatHighlightGeo);

    // 5. Parlor surround wood floor, felt, mahogany + gold frame
    const surround = createSurroundWoodTexture();
    this.surroundCanvas = surround.canvas;
    this.surroundTexture = surround.texture;
    this.surroundTexture.anisotropy = this.maxAnisotropy();

    this.feltMaterial = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0x165a40,
        roughness: 0.9,
        metalness: 0.02,
      }),
    );

    this.buildTableArchitecture();

    // 6. Central 3D LCD console + golden turn bars + 4 physical 3D riichi sticks
    this.centerCanvas = document.createElement('canvas');
    this.centerCanvas.width = CENTER_CANVAS_SIZE;
    this.centerCanvas.height = CENTER_CANVAS_SIZE;
    this.centerTexture = new T.CanvasTexture(this.centerCanvas);
    this.centerTexture.colorSpace = T.SRGBColorSpace;
    this.centerTexture.generateMipmaps = true;
    this.centerTexture.minFilter = T.LinearMipmapLinearFilter;
    this.centerTexture.magFilter = T.LinearFilter;
    this.centerTexture.anisotropy = this.maxAnisotropy();

    this.buildCenterConsole();
    this.buildRiichiSticks();
    this.buildDiscardCursor();

    this.tilesGroup.name = 'mahjong-dynamic-tiles';
    this.scene.add(this.tilesGroup);

    // 7. Async load high-res felt texture
    this.loadFeltTexture();

    // 8. Subscribe to shared WebGL renderer replacement & context loss/restore
    this.unsubscribeHost = this.host.subscribe({
      onBeforeRendererReplace: () => {
        if (this.disposed) return;
        this.needsRender = true;
      },
      onRendererReplaced: (newRenderer) => {
        if (this.disposed) return;
        this.renderer = newRenderer;
        this.contextLost = false;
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
        this.refreshTexturesForRenderer();
        if (this.visible) {
          this.fitBuffer();
        }
        this.needsRender = true;
      },
    });

    this.updateCamera();
  }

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
    } else if (this.visible) {
      this.visible = false;
      this.host.hideCanvas();
    }
  }

  resize(viewport: MahjongTable3DViewport): void {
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

  syncState(state: MahjongTable3DState, now: number): void {
    if (this.disposed) return;

    this.lastPlayerCount = state.playerCount;
    const turnSide = seatToSide(state.turnSeat, state.playerCount);
    this.activeTurnSide = turnSide;

    // Update turn indicator bars visibility
    for (const side of TABLE_SIDES) {
      const bar = this.turnBars.get(side);
      if (bar) {
        bar.group.visible = side === turnSide;
      }
    }

    // Update physical 3D riichi sticks visibility
    for (const side of TABLE_SIDES) {
      const stick = this.riichiSticks.get(side);
      if (stick) stick.visible = false;
    }
    for (let i = 0; i < state.seats.length; i++) {
      const seat = state.seats[i];
      if (!seat.isRiichi) continue;
      const side = seatToSide(seat.seat, state.playerCount);
      if (!side) continue;
      const stick = this.riichiSticks.get(side);
      if (stick) stick.visible = true;
    }

    // Repaint central LCD display only when its displayed content changes
    const centerSig = buildCenterSignature(state);
    if (centerSig !== this.lastCenterSig) {
      this.lastCenterSig = centerSig;
      this.paintCenterConsole(state);
      this.needsRender = true;
    }

    // Rebuild dynamic tile meshes only when tile layout or highlight changes
    const tilesSig = buildTilesSignature(state);
    if (tilesSig !== this.lastTilesSig) {
      const nextDiscardKey = state.lastDiscard
        ? `${state.lastDiscard.seat}:${state.lastDiscard.discardIndex}`
        : null;
      const isNewDiscard = nextDiscardKey !== null && nextDiscardKey !== this.lastDiscardKey;
      this.lastDiscardKey = nextDiscardKey;
      this.lastTilesSig = tilesSig;

      this.rebuildDynamicTiles(state);

      if (isNewDiscard && this.lastDiscardGroup) {
        this.dropAnimStart = now;
        this.dropAnimActive = true;
        this.lastDiscardGroup.position.y = DROP_ANIM_HEIGHT;
      } else {
        this.dropAnimActive = false;
      }

      this.needsRender = true;
    }
  }

  getSeatAnchors(): MahjongTable3DAnchors {
    this.camera.updateMatrixWorld();
    return {
      top: this.lastPlayerCount === 4 ? this.projectWorldPoint(ANCHOR_TOP) : null,
      left: this.projectWorldPoint(ANCHOR_LEFT),
      right: this.projectWorldPoint(ANCHOR_RIGHT),
      center: this.projectWorldPoint(ANCHOR_CENTER),
    };
  }

  update(now: number, active: boolean): boolean {
    if (this.disposed || !this.visible || !active) return false;

    this.host.syncGraphicsIfNeeded();
    if (this.contextLost || this.host.contextLost || this.renderer.getContext().isContextLost()) {
      return false;
    }
    if (this.viewport.width <= 0 || this.viewport.height <= 0) return false;

    const hasAnimatedEffects =
      this.dropAnimActive || this.hasDiscardCursor || this.activeTurnSide !== null;

    if (!this.needsRender && !hasAnimatedEffects) {
      return false;
    }

    // 1. Latest discard smooth drop animation (150ms cubic ease-out)
    if (this.dropAnimActive && this.lastDiscardGroup) {
      const elapsed = Math.max(0, now - this.dropAnimStart);
      const t = Math.min(1, elapsed / DROP_ANIM_MS);
      const eased = 1 - (1 - t) * (1 - t) * (1 - t);
      this.lastDiscardGroup.position.y = (1 - eased) * DROP_ANIM_HEIGHT;
      if (t >= 1) {
        this.lastDiscardGroup.position.y = 0;
        this.dropAnimActive = false;
      }
    }

    // 2. Floating 3D inverted cone cursor bob & gentle spin above latest discard
    if (this.hasDiscardCursor) {
      this.discardCursorGroup.visible = true;
      const bob = Math.sin(now * 0.0065) * 0.14;
      this.discardCursorGroup.position.set(this.cursorBaseX, TILE_H + 0.58 + bob, this.cursorBaseZ);
      this.discardCursorGroup.rotation.y = now * 0.0022;
    } else {
      this.discardCursorGroup.visible = false;
    }

    // 3. Active turn golden indicator bar breathing pulse
    if (this.activeTurnSide) {
      const bar = this.turnBars.get(this.activeTurnSide);
      if (bar) {
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.0055);
        bar.coreMat.opacity = 0.68 + 0.30 * pulse;
        bar.glowMat.opacity = 0.22 + 0.26 * pulse;
      }
    }

    // 4. Render via shared WebGLRenderer without mutating other scenes' assumptions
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

    r.toneMapping = prevToneMapping;
    r.toneMappingExposure = prevExposure;
    r.shadowMap.enabled = prevShadowEnabled;
    r.autoClear = prevAutoClear;
    r.outputColorSpace = prevColorSpace;

    this.needsRender = false;
    return true;
  }

  releaseBackgroundResources(): void {
    if (this.disposed) return;
    this.needsRender = true;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    if (this.visible) {
      this.visible = false;
      this.host.hideCanvas();
    }

    this.unsubscribeHost?.();
    this.unsubscribeHost = null;

    this.tilesGroup.clear();
    this.lastDiscardGroup = null;

    for (const geo of this.ownedGeometries) {
      geo.dispose();
    }
    this.ownedGeometries.length = 0;

    for (const mat of this.ownedMaterials) {
      mat.dispose();
    }
    this.ownedMaterials.length = 0;

    this.atlasTexture.dispose();
    this.centerTexture.dispose();
    this.surroundTexture.dispose();
    if (this.feltTexture) {
      this.feltTexture.dispose();
      this.feltTexture = null;
    }

    this.atlasCanvas.width = 0;
    this.atlasCanvas.height = 0;
    this.centerCanvas.width = 0;
    this.centerCanvas.height = 0;
    this.surroundCanvas.width = 0;
    this.surroundCanvas.height = 0;

    this.riichiSticks.clear();
    this.turnBars.clear();
    this.scene.clear();
  }

  // ── Internal scene builders ────────────────────────────────────────────────

  private trackGeo<G extends T.BufferGeometry>(geo: G): G {
    this.ownedGeometries.push(geo);
    return geo;
  }

  private trackMat<M extends T.Material>(mat: M): M {
    this.ownedMaterials.push(mat);
    return mat;
  }

  private maxAnisotropy(): number {
    return Math.min(8, Math.max(1, this.renderer.capabilities.getMaxAnisotropy()));
  }

  private refreshTexturesForRenderer(): void {
    const aniso = this.maxAnisotropy();
    this.atlasTexture.anisotropy = aniso;
    this.atlasTexture.needsUpdate = true;
    this.centerTexture.anisotropy = aniso;
    this.centerTexture.needsUpdate = true;
    this.surroundTexture.anisotropy = aniso;
    this.surroundTexture.needsUpdate = true;
    if (this.feltTexture) {
      this.feltTexture.anisotropy = aniso;
      this.feltTexture.needsUpdate = true;
    }
  }

  private fitBuffer(): void {
    const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
    const bw = Math.max(1, Math.round(this.viewport.width * dpr));
    const bh = Math.max(1, Math.round(this.viewport.height * dpr));
    if (this.renderer.domElement.width !== bw || this.renderer.domElement.height !== bh) {
      this.renderer.setPixelRatio(1);
      this.renderer.setSize(bw, bh, false);
    }
  }

  private loadFeltTexture(): void {
    let url: string;
    try {
      url = assetUrl('art/mahjong/table-felt.webp');
    } catch {
      return;
    }

    const loader = new T.TextureLoader();
    loader.load(
      url,
      (tex) => {
        if (this.disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = T.SRGBColorSpace;
        tex.wrapS = T.ClampToEdgeWrapping;
        tex.wrapT = T.ClampToEdgeWrapping;
        tex.anisotropy = this.maxAnisotropy();
        tex.needsUpdate = true;

        this.feltTexture?.dispose();
        this.feltTexture = tex;
        this.feltMaterial.color.setHex(0xffffff);
        this.feltMaterial.map = tex;
        this.feltMaterial.needsUpdate = true;
        this.needsRender = true;
      },
      undefined,
      () => {
        // Keep the deep emerald green fallback color if texture loading fails
      },
    );
  }

  private buildTableArchitecture(): void {
    // 1. Large warm dark-wood Japanese parlor surround below the table
    const surroundGeo = this.trackGeo(new T.PlaneGeometry(SURROUND_SIZE, SURROUND_SIZE));
    surroundGeo.rotateX(-Math.PI * 0.5);
    const surroundMat = this.trackMat(
      new T.MeshStandardMaterial({
        map: this.surroundTexture,
        color: 0xffffff,
        roughness: 0.85,
        metalness: 0.04,
      }),
    );
    const surroundMesh = new T.Mesh(surroundGeo, surroundMat);
    surroundMesh.position.y = -0.18;
    this.scene.add(surroundMesh);

    // Subtle soft drop shadow directly beneath the wooden frame onto the parlor floor
    const tableBaseShadowGeo = this.trackGeo(
      new T.PlaneGeometry(FRAME_OUTER_HALF * 2 + 1.4, FRAME_OUTER_HALF * 2 + 1.4),
    );
    tableBaseShadowGeo.rotateX(-Math.PI * 0.5);
    const tableBaseShadowMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0x090503,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      }),
    );
    const tableBaseShadow = new T.Mesh(tableBaseShadowGeo, tableBaseShadowMat);
    tableBaseShadow.position.y = -0.175;
    this.scene.add(tableBaseShadow);

    // 2. Playing felt surface (16 x 16 at y = 0)
    const feltGeo = this.trackGeo(new T.PlaneGeometry(FELT_SIZE, FELT_SIZE));
    feltGeo.rotateX(-Math.PI * 0.5);
    const feltMesh = new T.Mesh(feltGeo, this.feltMaterial);
    feltMesh.position.y = 0;
    this.scene.add(feltMesh);

    // Subtle recessed inner contact shadow along the 4 edges of the felt next to the wooden rails
    const innerEdgeMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0x04120c,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      }),
    );
    const edgeShadeW = 0.24;
    const hShadeGeo = this.trackGeo(new T.PlaneGeometry(FELT_SIZE, edgeShadeW));
    hShadeGeo.rotateX(-Math.PI * 0.5);
    const vShadeGeo = this.trackGeo(new T.PlaneGeometry(edgeShadeW, FELT_SIZE - edgeShadeW * 2));
    vShadeGeo.rotateX(-Math.PI * 0.5);

    for (const sz of [-1, 1]) {
      const m = new T.Mesh(hShadeGeo, innerEdgeMat);
      m.position.set(0, 0.002, sz * (FELT_HALF - edgeShadeW * 0.5));
      this.scene.add(m);
    }
    for (const sx of [-1, 1]) {
      const m = new T.Mesh(vShadeGeo, innerEdgeMat);
      m.position.set(sx * (FELT_HALF - edgeShadeW * 0.5), 0.002, 0);
      this.scene.add(m);
    }

    // 3. Rosewood / Mahogany 4-side raised wooden frame with stepped brass gold inlay
    const mahoganyMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0x4c2416,
        roughness: 0.42,
        metalness: 0.08,
      }),
    );
    const mahoganyDarkMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0x33160c,
        roughness: 0.48,
        metalness: 0.08,
      }),
    );
    const brassMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0xd9a84c,
        roughness: 0.30,
        metalness: 0.68,
      }),
    );

    const railMid = FELT_HALF + FRAME_WIDTH * 0.5; // 8.725
    const fullOuterSpan = FRAME_OUTER_HALF * 2; // 18.90

    // Main mahogany rails (North/South span full outer width; East/West span felt length)
    const nsRailGeo = this.trackGeo(new T.BoxGeometry(fullOuterSpan, FRAME_HEIGHT, FRAME_WIDTH));
    const ewRailGeo = this.trackGeo(new T.BoxGeometry(FRAME_WIDTH, FRAME_HEIGHT, FELT_SIZE));
    for (const sz of [-1, 1]) {
      const rail = new T.Mesh(nsRailGeo, mahoganyMat);
      rail.position.set(0, FRAME_HEIGHT * 0.5 - 0.02, sz * railMid);
      this.scene.add(rail);
    }
    for (const sx of [-1, 1]) {
      const rail = new T.Mesh(ewRailGeo, mahoganyMat);
      rail.position.set(sx * railMid, FRAME_HEIGHT * 0.5 - 0.02, 0);
      this.scene.add(rail);
    }

    // Dark sculpted inner bumper lip along the felt boundary
    const lipW = 0.16;
    const lipH = FRAME_HEIGHT + 0.03;
    const nsLipGeo = this.trackGeo(new T.BoxGeometry(FELT_SIZE + lipW * 2, lipH, lipW));
    const ewLipGeo = this.trackGeo(new T.BoxGeometry(lipW, lipH, FELT_SIZE));
    for (const sz of [-1, 1]) {
      const lip = new T.Mesh(nsLipGeo, mahoganyDarkMat);
      lip.position.set(0, lipH * 0.5 - 0.02, sz * (FELT_HALF + lipW * 0.5));
      this.scene.add(lip);
    }
    for (const sx of [-1, 1]) {
      const lip = new T.Mesh(ewLipGeo, mahoganyDarkMat);
      lip.position.set(sx * (FELT_HALF + lipW * 0.5), lipH * 0.5 - 0.02, 0);
      this.scene.add(lip);
    }

    // Brushed gold inlay strip recessed along the inner crest of the mahogany frame
    const goldStripW = 0.075;
    const goldStripH = 0.028;
    const goldOffset = FELT_HALF + 0.34;
    const goldSpan = goldOffset * 2 + goldStripW;
    const nsGoldGeo = this.trackGeo(new T.BoxGeometry(goldSpan, goldStripH, goldStripW));
    const ewGoldGeo = this.trackGeo(new T.BoxGeometry(goldStripW, goldStripH, goldOffset * 2 - goldStripW));
    const goldY = FRAME_HEIGHT - 0.008;

    for (const sz of [-1, 1]) {
      const strip = new T.Mesh(nsGoldGeo, brassMat);
      strip.position.set(0, goldY, sz * goldOffset);
      this.scene.add(strip);
    }
    for (const sx of [-1, 1]) {
      const strip = new T.Mesh(ewGoldGeo, brassMat);
      strip.position.set(sx * goldOffset, goldY, 0);
      this.scene.add(strip);
    }

    // Four brushed brass corner brackets
    const cornerCapGeo = this.trackGeo(new T.BoxGeometry(0.46, 0.032, 0.46));
    const cornerDist = FRAME_OUTER_HALF - 0.24;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cap = new T.Mesh(cornerCapGeo, brassMat);
        cap.position.set(sx * cornerDist, goldY, sz * cornerDist);
        this.scene.add(cap);
      }
    }
  }

  private buildCenterConsole(): void {
    const consoleGroup = new T.Group();
    consoleGroup.name = 'mahjong-center-console';

    // Soft contact shadow around the pedestal base
    const baseShadowGeo = this.trackGeo(new T.PlaneGeometry(CONSOLE_SIZE + 0.38, CONSOLE_SIZE + 0.38));
    baseShadowGeo.rotateX(-Math.PI * 0.5);
    const baseShadowMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0x030e09,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
      }),
    );
    const baseShadow = new T.Mesh(baseShadowGeo, baseShadowMat);
    baseShadow.position.y = 0.003;
    consoleGroup.add(baseShadow);

    // Lower beveled dark-gunmetal plinth
    const plinthMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0x1b212a,
        roughness: 0.36,
        metalness: 0.56,
      }),
    );
    const housingMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0x121820,
        roughness: 0.32,
        metalness: 0.45,
      }),
    );
    const goldRimMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0xd9a84e,
        roughness: 0.28,
        metalness: 0.72,
      }),
    );

    const plinthGeo = this.trackGeo(new T.BoxGeometry(CONSOLE_SIZE + 0.16, 0.075, CONSOLE_SIZE + 0.16));
    const plinth = new T.Mesh(plinthGeo, plinthMat);
    plinth.position.y = 0.0375;
    consoleGroup.add(plinth);

    const bodyGeo = this.trackGeo(new T.BoxGeometry(CONSOLE_SIZE, CONSOLE_HEIGHT, CONSOLE_SIZE));
    const body = new T.Mesh(bodyGeo, housingMat);
    body.position.y = CONSOLE_HEIGHT * 0.5;
    consoleGroup.add(body);

    // Fine gold bezel border framing the top LCD glass
    const rimT = 0.065;
    const rimH = 0.022;
    const rimY = CONSOLE_HEIGHT + rimH * 0.5;
    const nsRimGeo = this.trackGeo(new T.BoxGeometry(CONSOLE_SIZE + 0.02, rimH, rimT));
    const ewRimGeo = this.trackGeo(new T.BoxGeometry(rimT, rimH, CONSOLE_SIZE - rimT * 2 + 0.02));

    for (const sz of [-1, 1]) {
      const rim = new T.Mesh(nsRimGeo, goldRimMat);
      rim.position.set(0, rimY, sz * (CONSOLE_HALF - rimT * 0.5));
      consoleGroup.add(rim);
    }
    for (const sx of [-1, 1]) {
      const rim = new T.Mesh(ewRimGeo, goldRimMat);
      rim.position.set(sx * (CONSOLE_HALF - rimT * 0.5), rimY, 0);
      consoleGroup.add(rim);
    }

    // Dynamic 512x512 LCD glass top plane
    const screenSize = CONSOLE_SIZE - rimT * 2 - 0.08;
    const screenGeo = this.trackGeo(new T.PlaneGeometry(screenSize, screenSize));
    screenGeo.rotateX(-Math.PI * 0.5);
    const screenMat = this.trackMat(
      new T.MeshBasicMaterial({
        map: this.centerTexture,
        toneMapped: false,
      }),
    );
    const screenMesh = new T.Mesh(screenGeo, screenMat);
    screenMesh.position.y = CONSOLE_HEIGHT + 0.012;
    consoleGroup.add(screenMesh);

    // 4 independent golden turn indicator bars (one per side, pulsed in update)
    const barCoreGeo = this.trackGeo(new T.PlaneGeometry(2.85, 0.13));
    barCoreGeo.rotateX(-Math.PI * 0.5);
    const barGlowGeo = this.trackGeo(new T.PlaneGeometry(3.25, 0.30));
    barGlowGeo.rotateX(-Math.PI * 0.5);

    for (const side of TABLE_SIDES) {
      const barGroup = new T.Group();
      barGroup.rotation.y = sideRotationY(side);
      barGroup.visible = false;

      const coreMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: 0xffe066,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      const glowMat = this.trackMat(
        new T.MeshBasicMaterial({
          color: 0xffb830,
          transparent: true,
          opacity: 0.36,
          depthWrite: false,
          toneMapped: false,
        }),
      );

      const glowMesh = new T.Mesh(barGlowGeo, glowMat);
      glowMesh.position.set(0, CONSOLE_HEIGHT + 0.018, CONSOLE_HALF - 0.12);
      const coreMesh = new T.Mesh(barCoreGeo, coreMat);
      coreMesh.position.set(0, CONSOLE_HEIGHT + 0.024, CONSOLE_HALF - 0.12);

      barGroup.add(glowMesh, coreMesh);
      consoleGroup.add(barGroup);
      this.turnBars.set(side, { group: barGroup, coreMat, glowMat });
    }

    this.scene.add(consoleGroup);
  }

  private buildRiichiSticks(): void {
    const rodGeo = this.trackGeo(new T.BoxGeometry(RIICHI_STICK_W, RIICHI_STICK_H, RIICHI_STICK_D));
    const dotGeo = this.trackGeo(new T.CylinderGeometry(0.052, 0.052, 0.014, 16));
    const shadowGeo = this.trackGeo(new T.PlaneGeometry(RIICHI_STICK_W + 0.12, RIICHI_STICK_D + 0.12));
    shadowGeo.rotateX(-Math.PI * 0.5);

    const rodMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0xfbf4e4,
        roughness: 0.25,
        metalness: 0.04,
      }),
    );
    const dotMat = this.trackMat(
      new T.MeshStandardMaterial({
        color: 0xc91c22,
        roughness: 0.30,
        metalness: 0.05,
      }),
    );

    for (const side of TABLE_SIDES) {
      const group = new T.Group();
      group.rotation.y = sideRotationY(side);
      group.visible = false;

      const shadow = new T.Mesh(shadowGeo, this.matTileShadow);
      shadow.position.set(0.02, 0.004, RIICHI_STICK_Z + 0.02);

      const rod = new T.Mesh(rodGeo, rodMat);
      rod.position.set(0, RIICHI_STICK_H * 0.5, RIICHI_STICK_Z);

      const dot = new T.Mesh(dotGeo, dotMat);
      dot.position.set(0, RIICHI_STICK_H + 0.005, RIICHI_STICK_Z);

      group.add(shadow, rod, dot);
      this.scene.add(group);
      this.riichiSticks.set(side, group);
    }
  }

  private buildDiscardCursor(): void {
    // Inverted hexagonal pyramid cone (tip pointing downward toward the latest discard)
    const coneGeo = this.trackGeo(new T.ConeGeometry(0.20, 0.44, 6));
    coneGeo.rotateX(Math.PI); // apex points down (-Y)

    const ringGeo = this.trackGeo(new T.TorusGeometry(0.19, 0.032, 8, 20));
    ringGeo.rotateX(Math.PI * 0.5);

    const coneMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0x66f0ff,
        transparent: true,
        opacity: 0.92,
        toneMapped: false,
      }),
    );
    const ringMat = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0xffe066,
        transparent: true,
        opacity: 0.95,
        toneMapped: false,
      }),
    );

    const cone = new T.Mesh(coneGeo, coneMat);
    const ring = new T.Mesh(ringGeo, ringMat);
    ring.position.y = 0.22;

    this.discardCursorGroup.add(cone, ring);
    this.discardCursorGroup.visible = false;
    this.scene.add(this.discardCursorGroup);
  }

  // ── Center LCD canvas rendering ────────────────────────────────────────────

  private paintCenterConsole(state: MahjongTable3DState): void {
    const ctx = this.centerCanvas.getContext('2d');
    if (!ctx) return;

    const S = CENTER_CANVAS_SIZE;
    const half = S * 0.5;

    // Deep obsidian LCD glass background
    const bgGrad = ctx.createRadialGradient(half, half, 24, half, half, S * 0.7);
    bgGrad.addColorStop(0, '#182330');
    bgGrad.addColorStop(0.65, '#101822');
    bgGrad.addColorStop(1, '#0a1017');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, S, S);

    // Subtle inner golden tech border & corner dividers
    ctx.strokeStyle = 'rgba(218, 174, 86, 0.34)';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 16, 16, S - 32, S - 32, 18);
    ctx.stroke();

    // Inner center display medallion
    ctx.fillStyle = 'rgba(8, 14, 20, 0.72)';
    ctx.strokeStyle = 'rgba(218, 174, 86, 0.42)';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, 126, 126, S - 252, S - 252, 20);
    ctx.fill();
    ctx.stroke();

    // Center Round Title (bright gold)
    const hasSticks = state.riichiSticks > 0;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const roundY = hasSticks ? 214 : 228;
    ctx.font = `700 46px ${CENTER_FONT_STACK}`;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillText(state.roundText, half + 2, roundY + 3, 232);
    ctx.fillStyle = '#ffe37c';
    ctx.fillText(state.roundText, half, roundY, 232);

    // Remaining wall count (crisp ice-cyan)
    const wallY = hasSticks ? 268 : 284;
    ctx.font = `700 31px ${LED_FONT_STACK}`;
    ctx.fillStyle = '#7bf2ff';
    ctx.fillText(state.wallText, half, wallY, 210);

    // Riichi pot indicator if > 0
    if (hasSticks) {
      const potY = 318;
      // Mini riichi stick graphic
      drawRoundedRect(ctx, half - 52, potY - 7, 46, 14, 7);
      ctx.fillStyle = '#f8f0dc';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(half - 29, potY, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = '#d11e24';
      ctx.fill();

      ctx.font = `700 24px ${LED_FONT_STACK}`;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#ffd56b';
      ctx.fillText(`×${state.riichiSticks}`, half + 4, potY + 1);
    }
    ctx.restore();

    // Seat score readouts & corner wind badges facing each seat
    for (let i = 0; i < state.seats.length; i++) {
      const seat = state.seats[i];
      const side = seatToSide(seat.seat, state.playerCount);
      if (!side) continue;

      const isTurn = seat.seat === state.turnSeat;
      const isDealer = seat.seatWind === 0;
      const windIdx = ((seat.seatWind % 4) + 4) % 4;
      const windChar = state.windLabels[windIdx] ?? '';
      const scoreStr = String(seat.score);

      // Rotate canvas around center so each seat's edge is drawn in its own upright bottom orientation
      ctx.save();
      ctx.translate(half, half);
      if (side === 'right') ctx.rotate(-Math.PI * 0.5);
      else if (side === 'top') ctx.rotate(Math.PI);
      else if (side === 'left') ctx.rotate(Math.PI * 0.5);

      // Score readout centered along the bottom edge (local y = +186)
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 36px ${LED_FONT_STACK}`;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.fillText(scoreStr, 2, 188, 200);
      ctx.fillStyle =
        seat.score < 0 ? '#ff7c72' : isTurn ? '#fff099' : '#f0cf70';
      ctx.fillText(scoreStr, 0, 186, 200);

      // Corner wind badge at seat's bottom-left corner (local x = -188, y = +188)
      const badgeSize = 54;
      const bx = -188 - badgeSize * 0.5;
      const by = 188 - badgeSize * 0.5;
      drawRoundedRect(ctx, bx, by, badgeSize, badgeSize, 10);
      ctx.fillStyle = isDealer ? '#b81d24' : '#2a3442';
      ctx.fill();
      ctx.strokeStyle = isDealer ? '#ffd966' : '#586a80';
      ctx.lineWidth = isDealer ? 3 : 2;
      ctx.stroke();

      ctx.font = `800 32px ${CENTER_FONT_STACK}`;
      ctx.fillStyle = isDealer ? '#fff2aa' : '#e4ecf5';
      ctx.fillText(windChar, -188, 190, badgeSize - 10);

      ctx.restore();
    }

    this.centerTexture.needsUpdate = true;
  }

  // ── Dynamic 3D tile construction ───────────────────────────────────────────

  private createFlatTileGroup(
    type: TileType | -1,
    red: boolean | undefined,
    faceDown: boolean,
    highlighted: boolean,
  ): T.Group {
    const group = new T.Group();

    const shadow = new T.Mesh(this.geoFlatShadow, this.matTileShadow);
    const body = new T.Mesh(
      faceDown ? this.geoFlatFaceDownBody : this.geoFlatFaceUpBody,
      this.matTileBody,
    );
    const cellIdx = faceDown ? INDEX_BACK : mahjongAtlasCellIndex(type, red);
    const face = new T.Mesh(this.facePlateGeos[cellIdx], this.matTileFace);

    group.add(shadow, body, face);

    if (highlighted && !faceDown) {
      const glow = new T.Mesh(this.geoFlatHighlight, this.matTileHighlight);
      group.add(glow);
    }

    return group;
  }

  private createStandingTileGroup(): T.Group {
    const group = new T.Group();
    const shadow = new T.Mesh(this.geoStandingShadow, this.matTileShadow);
    const body = new T.Mesh(this.geoStandingBody, this.matTileBody);
    const backPlate = new T.Mesh(this.geoStandingBackPlate, this.matTileFace);
    group.add(shadow, body, backPlate);
    return group;
  }

  private rebuildDynamicTiles(state: MahjongTable3DState): void {
    // Only remove Mesh/Group references; shared geometries & materials stay alive until dispose()
    this.tilesGroup.clear();
    this.lastDiscardGroup = null;
    this.hasDiscardCursor = false;

    for (let i = 0; i < state.seats.length; i++) {
      const seat = state.seats[i];
      const side = seatToSide(seat.seat, state.playerCount);
      if (!side) continue;

      const rotY = sideRotationY(side);
      const seatGroup = new T.Group();
      seatGroup.rotation.y = rotY;

      this.buildSeatDiscards(seatGroup, seat, rotY, state.lastDiscard, state.highlightType);

      if (seat.seat !== 0) {
        const meldLeftEdge = this.buildSeatMelds(seatGroup, seat.melds, state.highlightType);
        this.buildSeatStandingHand(seatGroup, seat.concealedCount, seat.hasDrawnTile, meldLeftEdge);
        if (seat.kita.length > 0) {
          this.buildSeatKita(seatGroup, seat.kita, state.highlightType);
        }
      }

      this.tilesGroup.add(seatGroup);
    }
  }

  private buildSeatDiscards(
    seatGroup: T.Group,
    seat: MahjongTable3DSeatSnapshot,
    rotY: number,
    lastDiscard: { seat: number; discardIndex: number } | null,
    highlightType: TileType | null,
  ): void {
    // Filter out called discards while propagating riichi sideways placement if the riichi tile was called
    const visibleEntries: Array<{
      readonly entry: DiscardEntry;
      readonly origIndex: number;
      readonly rotated: boolean;
    }> = [];
    let pendingRiichiSideways = false;
    let riichiSidewaysPlaced = false;

    for (let i = 0; i < seat.discards.length; i++) {
      const d = seat.discards[i];
      if (d.isRiichi) pendingRiichiSideways = true;
      if (d.called) continue;

      let rotated = false;
      if (pendingRiichiSideways && !riichiSidewaysPlaced) {
        rotated = true;
        riichiSidewaysPlaced = true;
      }
      visibleEntries.push({ entry: d, origIndex: i, rotated });
    }

    if (visibleEntries.length === 0) return;

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    // 3 rows of 6 tiles; tiles beyond 18 continue neatly along row 2
    const rowBuckets: Array<typeof visibleEntries> = [[], [], []];
    for (let i = 0; i < visibleEntries.length; i++) {
      const row = i < RIVER_COLS ? 0 : i < RIVER_COLS * 2 ? 1 : 2;
      rowBuckets[row].push(visibleEntries[i]);
    }

    for (let row = 0; row < rowBuckets.length; row++) {
      const items = rowBuckets[row];
      if (items.length === 0) continue;

      let cursorX = RIVER_START_X;
      const rowTopZ = RIVER_START_Z + row * RIVER_ROW_STEP;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const tile = item.entry.tile;
        const highlighted = highlightType !== null && tile.type === highlightType;
        const tileGroup = this.createFlatTileGroup(tile.type, tile.red, false, highlighted);

        let cx: number;
        let cz: number;
        if (item.rotated) {
          // 90° clockwise around +Y when viewed from above
          tileGroup.rotation.y = -Math.PI * 0.5;
          cx = cursorX + TILE_L * 0.5;
          cz = rowTopZ + TILE_L - TILE_W * 0.5;
          cursorX += TILE_L + RIVER_COL_GAP;
        } else {
          cx = cursorX + TILE_W * 0.5;
          cz = rowTopZ + TILE_L * 0.5;
          cursorX += TILE_W + RIVER_COL_GAP;
        }

        tileGroup.position.set(cx, 0, cz);
        seatGroup.add(tileGroup);

        if (
          lastDiscard !== null &&
          lastDiscard.seat === seat.seat &&
          lastDiscard.discardIndex === item.origIndex
        ) {
          this.lastDiscardGroup = tileGroup;
          this.cursorBaseX = cx * cosY + cz * sinY;
          this.cursorBaseZ = -cx * sinY + cz * cosY;
          this.hasDiscardCursor = true;
        }
      }
    }
  }

  private buildSeatMelds(
    seatGroup: T.Group,
    melds: readonly Meld[],
    highlightType: TileType | null,
  ): number {
    if (melds.length === 0) return Infinity;

    let cursorRightX = MELD_START_RIGHT_X;
    let rowBottomZ = MELD_BOTTOM_Z;
    let firstRowLeftMost = MELD_START_RIGHT_X;

    for (let mIdx = 0; mIdx < melds.length; mIdx++) {
      const meld = melds[mIdx];
      if (meld.tiles.length === 0) continue;

      // Measure meld width before placing right-to-left
      let meldWidth = 0;
      const tileLayouts: Array<{
        readonly tile: TileInstance;
        readonly isFaceDown: boolean;
        readonly isCalled: boolean;
        readonly spanW: number;
      }> = [];

      for (let i = 0; i < meld.tiles.length; i++) {
        const tile = meld.tiles[i];
        const isFaceDown = meld.kind === 'ankan' && (i === 0 || i === 3);
        const isCalled =
          meld.kind !== 'ankan' &&
          meld.calledTile !== undefined &&
          tile.id === meld.calledTile.id;
        const spanW = isCalled ? TILE_L : TILE_W;
        tileLayouts.push({ tile, isFaceDown, isCalled, spanW });
        meldWidth += spanW + (i > 0 ? MELD_TILE_GAP : 0);
      }

      // Wrap to an inner second row only if 3-4 wide kans would otherwise collide with left edge
      if (cursorRightX - meldWidth < -4.8 && mIdx > 0) {
        rowBottomZ -= TILE_L + 0.16;
        cursorRightX = MELD_START_RIGHT_X;
      }

      let curX = cursorRightX - meldWidth;
      for (let i = 0; i < tileLayouts.length; i++) {
        const item = tileLayouts[i];
        const highlighted =
          !item.isFaceDown && highlightType !== null && item.tile.type === highlightType;
        const tileGroup = this.createFlatTileGroup(
          item.tile.type,
          item.tile.red,
          item.isFaceDown,
          highlighted,
        );

        const cx = curX + item.spanW * 0.5;
        let cz: number;
        if (item.isCalled) {
          tileGroup.rotation.y = -Math.PI * 0.5;
          cz = rowBottomZ - TILE_W * 0.5;
        } else {
          cz = rowBottomZ - TILE_L * 0.5;
        }

        tileGroup.position.set(cx, 0, cz);
        seatGroup.add(tileGroup);
        curX += item.spanW + MELD_TILE_GAP;
      }

      if (rowBottomZ === MELD_BOTTOM_Z) {
        firstRowLeftMost = Math.min(firstRowLeftMost, cursorRightX - meldWidth);
      }
      cursorRightX -= meldWidth + MELD_GROUP_GAP;
    }

    return firstRowLeftMost;
  }

  private buildSeatStandingHand(
    seatGroup: T.Group,
    concealedCount: number,
    hasDrawnTile: boolean,
    meldLeftEdge: number,
  ): void {
    const count = Math.max(0, Math.min(14, Math.floor(concealedCount)));
    if (count === 0) return;

    const showGap = hasDrawnTile && count > 1;
    const totalW = (count - 1) * STANDING_HAND_STEP + TILE_W + (showGap ? DRAWN_TILE_GAP : 0);

    // Center normally; shift leftward cleanly when open melds occupy the seat's right corner
    let startX = -totalW * 0.5;
    if (Number.isFinite(meldLeftEdge)) {
      const maxRight = meldLeftEdge - 0.52;
      if (startX + totalW > maxRight) {
        startX = Math.max(-7.15, maxRight - totalW);
      }
    }

    for (let i = 0; i < count; i++) {
      const isDrawnSlot = showGap && i === count - 1;
      const cx = startX + TILE_W * 0.5 + i * STANDING_HAND_STEP + (isDrawnSlot ? DRAWN_TILE_GAP : 0);
      const tileGroup = this.createStandingTileGroup();
      tileGroup.position.set(cx, 0, STANDING_HAND_Z);
      seatGroup.add(tileGroup);
    }
  }

  private buildSeatKita(
    seatGroup: T.Group,
    kita: readonly TileInstance[],
    highlightType: TileType | null,
  ): void {
    let cursorRightX = MELD_START_RIGHT_X;
    for (let i = 0; i < kita.length; i++) {
      const tile = kita[i];
      const highlighted = highlightType !== null && tile.type === highlightType;
      const tileGroup = this.createFlatTileGroup(tile.type, tile.red, false, highlighted);
      const cx = cursorRightX - TILE_W * 0.5;
      tileGroup.position.set(cx, 0, KITA_CENTER_Z);
      seatGroup.add(tileGroup);
      cursorRightX -= TILE_W + MELD_TILE_GAP;
    }
  }

  // ── Continuous responsive Majsoul perspective camera solver ────────────────

  private updateCamera(): void {
    const { width, height, topReserved, bottomReserved, leftInset, rightInset } = this.viewport;
    if (width <= 0 || height <= 0) return;

    const effAvailW = Math.max(1, width - leftInset - rightInset);
    const effAvailH = Math.max(1, height - topReserved - bottomReserved);
    const aspect = width / height;

    // Smooth continuous transition from landscape (54.5° pitch, 33° FOV) to portrait (63.5° pitch, 37.5° FOV)
    const portraitT = smoothstep(1.1, 0.45, aspect);
    const pitchRad = T.MathUtils.degToRad(54.5 + portraitT * 9.0);
    const fovDeg = 33.0 + portraitT * 4.5;

    // Shift frustum center so world origin (0, 0, 0) projects precisely to the safe viewport center
    const targetX = leftInset + effAvailW * 0.5;
    const targetY = topReserved + effAvailH * 0.5;
    const viewOffsetX = width * 0.5 - targetX;
    const viewOffsetY = height * 0.5 - targetY;

    this.camera.fov = fovDeg;
    this.camera.aspect = aspect;
    this.camera.setViewOffset(width, height, viewOffsetX, viewOffsetY, width, height);

    // Convert safe playable rect (with subtle breathing margin) into NDC bounds
    const marginX = Math.min(effAvailW * 0.1, Math.max(6, effAvailW * 0.025));
    const marginY = Math.min(effAvailH * 0.1, Math.max(6, effAvailH * 0.025));
    const safeLeft = leftInset + marginX;
    const safeRight = leftInset + effAvailW - marginX;
    const safeTop = topReserved + marginY;
    const safeBottom = topReserved + effAvailH - marginY;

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

    // Iteratively solve minimum clipping-free camera distance (converges to <0.1% in 4 steps)
    let dist = 26;
    for (let iter = 0; iter < 4; iter++) {
      this.camera.position.set(0, dist * sinP, dist * cosP);
      this.camera.lookAt(0, 0, 0);
      this.camera.updateMatrixWorld();

      let maxRatio = 0;
      for (let i = 0; i < CAMERA_FIT_POINTS.length; i++) {
        this.tmpProj.copy(CAMERA_FIT_POINTS[i]).project(this.camera);
        const rx = Math.abs(this.tmpProj.x - ndcCenterX) / ndcHalfW;
        const ry = Math.abs(this.tmpProj.y - ndcCenterY) / ndcHalfH;
        if (rx > maxRatio) maxRatio = rx;
        if (ry > maxRatio) maxRatio = ry;
      }

      if (maxRatio > 0.01) {
        dist = clamp(dist * maxRatio, 14, 85);
      }
    }

    this.camera.position.set(0, dist * sinP, dist * cosP);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateMatrixWorld();
  }

  private projectWorldPoint(point: T.Vector3): MahjongTable3DAnchor {
    this.tmpProj.copy(point).project(this.camera);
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

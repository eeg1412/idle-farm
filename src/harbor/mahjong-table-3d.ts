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
const CONSOLE_SIZE = 3.90;
const CONSOLE_HALF = CONSOLE_SIZE * 0.5; // 1.95
const CONSOLE_HEIGHT = 0.14;
const RIICHI_STICK_Z = 2.22;
const RIICHI_STICK_W = 1.92;
const RIICHI_STICK_D = 0.14;
const RIICHI_STICK_H = 0.08;

// 3D Mahjong tile dimensions (flat lying on XZ plane: width X, length Z, thickness Y)
const TILE_W = 0.64;
const TILE_L = 0.88;
const TILE_H = 0.42;
const TILE_JADE_H = 0.12;
const TILE_IVORY_H = TILE_H - TILE_JADE_H; // 0.30
const TILE_FACE_INSET = 0.025;
const LAST_DISCARD_HALO_PAD = 0.20;
const ATLAS_CELL_COUNT = 38;
const INDEX_BACK = 37;
const MAX_TILES = 136; // a full four-player set, all of it on the table at once

// Discard river layout in seat-local coordinates (seat sits at +Z looking toward -Z)
const RIVER_COLS = 6;
const RIVER_COL_GAP = 0.025;
const RIVER_ROW_GAP = 0.045;
const RIVER_ROW_STEP = TILE_L + RIVER_ROW_GAP; // 0.925
const RIVER_START_Z = 2.48; // 4 rows: 2.48..3.36 / 3.405..4.285 / 4.33..5.21 / 5.255..6.135
const RIVER_START_X = -(RIVER_COLS * TILE_W + (RIVER_COLS - 1) * RIVER_COL_GAP) * 0.5; // -1.9825

// Opponent standing hand, open melds & 3P kita layout
const STANDING_HAND_Z = 7.42; // inner edge 7.21, 1.07+ clearance from 4th river row (6.14)
const STANDING_HAND_STEP = TILE_W + 0.02;
const DRAWN_TILE_GAP = 0.30;
const MELD_START_RIGHT_X = 7.42;
const MELD_BOTTOM_Z = 7.62;
const MELD_TILE_GAP = 0.024;
const MELD_GROUP_GAP = 0.20;
const KITA_CENTER_Z = 6.95; // outer corner when no melds (z: 6.51..7.39), well clear of 45° corner avatars
const KITA_WITH_MELD_CENTER_Z = 6.26; // sits cleanly inside meld row (6.70 < meld inner edge 6.74)

// Drop animation & latest discard glow timing
const DROP_ANIM_MS = 150;
const DROP_ANIM_HEIGHT = 0.62;
const LAST_DISCARD_PULSE_RAD_MS = (Math.PI * 2) / 1600; // 1.6s smooth breathing cycle

// World-space anchor positions for 2D opponent avatar plates & table center
// Landscape: tuned to Majsoul 16:9 close perspective (left/right outside standing hands, top in upper-right felt corner)
const ANCHOR_LEFT = new T.Vector3(-9.0, 0.45, -1.0);
const ANCHOR_RIGHT = new T.Vector3(9.0, 0.45, -1.0);
const ANCHOR_TOP = new T.Vector3(5.4, 0.45, -6.5);
// Portrait: placed in the 45° diagonal empty emerald-felt corners outside the 4-row discard rivers
const PORTRAIT_ANCHOR_LEFT = new T.Vector3(-5.45, 0.25, -5.35);
const PORTRAIT_ANCHOR_TOP = new T.Vector3(5.45, 0.25, -5.35);
const PORTRAIT_ANCHOR_RIGHT = new T.Vector3(5.45, 0.25, 5.35);
const ANCHOR_CENTER = new T.Vector3(0, 0, 0);

// Critical 3D table bounding points for landscape (Majsoul 16:9 full-bleed perspective)
const LANDSCAPE_FIT_POINTS: readonly T.Vector3[] = [
  // Left & right standing hands outer envelope (x = ±7.68, z ∈ [-5.6, +5.6], y ∈ [0, 0.90])
  new T.Vector3(-7.68, 0, -5.6),
  new T.Vector3(7.68, 0, -5.6),
  new T.Vector3(-7.68, 0.90, -5.6),
  new T.Vector3(7.68, 0.90, -5.6),
  new T.Vector3(-7.68, 0, 5.6),
  new T.Vector3(7.68, 0, 5.6),
  new T.Vector3(-7.68, 0.90, 5.6),
  new T.Vector3(7.68, 0.90, 5.6),
  // Top opponent standing hand outer edge
  new T.Vector3(-5.0, 0.90, -7.68),
  new T.Vector3(5.0, 0.90, -7.68),
  // Bottom (self) 4-row discard river near edge
  new T.Vector3(-2.6, 0.44, 6.25),
  new T.Vector3(2.6, 0.44, 6.25),
];

// Critical 3D table bounding points for portrait (keeps rails hugging edges & all 4-row rivers crisp)
const PORTRAIT_FIT_POINTS: readonly T.Vector3[] = [
  // Left & right standing hands & open melds outer envelope
  new T.Vector3(-7.68, 0.90, -5.8),
  new T.Vector3(7.68, 0.90, -5.8),
  new T.Vector3(-7.68, 0.90, 5.8),
  new T.Vector3(7.68, 0.90, 5.8),
  // Left & right mahogany inner rail lip (keeps rails hugging screen edges on portrait)
  new T.Vector3(-7.82, 0.42, -5.8),
  new T.Vector3(7.82, 0.42, -5.8),
  new T.Vector3(-7.82, 0.42, 5.8),
  new T.Vector3(7.82, 0.42, 5.8),
  // Top opponent standing hand outer edge
  new T.Vector3(-5.2, 0.90, -7.68),
  new T.Vector3(5.2, 0.90, -7.68),
  // Bottom (self) 4-row discard river near edge
  new T.Vector3(-2.8, 0.44, 6.25),
  new T.Vector3(2.8, 0.44, 6.25),
];

const CENTER_CANVAS_SIZE = 512;
const CENTER_FONT_STACK =
  '"Noto Serif JP", "Hiragino Mincho ProN", "Source Han Serif SC", "PingFang SC", "Microsoft YaHei", sans-serif';
const LED_FONT_STACK =
  '"DIN Alternate", "Bahnschrift", "Segoe UI", "PingFang SC", "Helvetica Neue", Arial, sans-serif';

type BoxPart = {
  readonly w: number;
  readonly h: number;
  readonly d: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
};

type ColoredBoxPart = BoxPart & {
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
 * UV origin and size (u, v, width, height) of the clean interior face (or jade back) of a tile atlas cell.
 * Cropping out the 2D fake thickness lip and outer stroke lets the real 3D jade/ivory tile body
 * carry the depth while keeping the tile symbol centered, sharp, and bright.
 */
function atlasCellRect(cellIndex: number): readonly [number, number, number, number] {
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
  return [u0, vBot, u1 - u0, vTop - vBot];
}

const ATLAS_CELL_RECTS = Array.from({ length: ATLAS_CELL_COUNT }, (_, cell) => atlasCellRect(cell));

/** Maps a face plate's 0..1 UVs into the atlas cell of its instance. */
function sampleAtlasCell(shader: { vertexShader: string }): void {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute vec4 atlasCell;')
    .replace(
      '#include <uv_vertex>',
      '#include <uv_vertex>\n  vMapUv = atlasCell.xy + uv * atlasCell.zw;',
    );
}

/** Adds the per-instance atlas cells that `sampleAtlasCell` reads to a face plate geometry. */
function addAtlasCells(geo: T.BufferGeometry, count: number): T.InstancedBufferAttribute {
  const cells = new T.InstancedBufferAttribute(new Float32Array(count * 4), 4);
  geo.setAttribute('atlasCell', cells);
  return cells;
}

/** All resting copies of one tile part, drawn in a single call. */
class TileBatch {
  readonly mesh: T.InstancedMesh;
  private readonly cells: T.InstancedBufferAttribute | null;

  constructor(geometry: T.BufferGeometry, material: T.Material, hasFace = false) {
    this.cells = hasFace ? addAtlasCells(geometry, MAX_TILES) : null;
    this.mesh = new T.InstancedMesh(geometry, material, MAX_TILES);
    // The culling sphere is computed once and would go stale with the next rebuild
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.mesh.visible = false;
  }

  clear(): void {
    this.mesh.count = 0;
  }

  add(matrix: T.Matrix4, atlasCell = 0): void {
    const index = this.mesh.count++;
    this.mesh.setMatrixAt(index, matrix);
    this.cells?.set(ATLAS_CELL_RECTS[atlasCell], index * 4);
  }

  commit(): void {
    this.mesh.visible = this.mesh.count > 0;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.cells) this.cells.needsUpdate = true;
  }
}

/**
 * Merges multiple axis-aligned boxes into a single indexed BufferGeometry (without vertex colors).
 */
function mergePlainBoxes(parts: readonly BoxPart[]): T.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  let vertexOffset = 0;

  for (const part of parts) {
    const box = new T.BoxGeometry(part.w, part.h, part.d);
    box.translate(part.x, part.y, part.z);
    const posAttr = box.getAttribute('position');
    const normAttr = box.getAttribute('normal');
    const idxAttr = box.getIndex();

    const count = posAttr.count;
    for (let i = 0; i < count; i++) {
      positions.push(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
      normals.push(normAttr.getX(i), normAttr.getY(i), normAttr.getZ(i));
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
  merged.setIndex(indices);
  merged.computeBoundingSphere();
  return merged;
}

/**
 * Creates a soft feathered warm-gold halo CanvasTexture hugging a mahjong tile's rectangular footprint.
 */
function createLastDiscardHaloTexture(): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = persistentContext2D(canvas);
  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    // Tile footprint proportions inside the (TILE_W + 2*pad) x (TILE_L + 2*pad) halo plane
    const padX = (LAST_DISCARD_HALO_PAD / (TILE_W + LAST_DISCARD_HALO_PAD * 2)) * size;
    const padY = (LAST_DISCARD_HALO_PAD / (TILE_L + LAST_DISCARD_HALO_PAD * 2)) * size;
    const rw = size - padX * 2;
    const rh = size - padY * 2;

    // Outer feathered warm-gold bloom
    ctx.save();
    ctx.shadowColor = '#ffd452';
    ctx.shadowBlur = 16;
    ctx.strokeStyle = 'rgba(255, 212, 82, 0.85)';
    ctx.lineWidth = 7;
    drawRoundedRect(ctx, padX - 1, padY - 1, rw + 2, rh + 2, 8);
    ctx.stroke();

    // Mid warm-gold glow ring
    ctx.shadowColor = '#ffe484';
    ctx.shadowBlur = 9;
    ctx.strokeStyle = 'rgba(255, 232, 138, 0.95)';
    ctx.lineWidth = 4.5;
    drawRoundedRect(ctx, padX, padY, rw, rh, 7);
    ctx.stroke();

    // Tight bright warm-white inner collar hugging the tile base
    ctx.shadowColor = '#fff3b0';
    ctx.shadowBlur = 4;
    ctx.strokeStyle = 'rgba(255, 243, 176, 1)';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, padX + 1, padY + 1, rw - 2, rh - 2, 6);
    ctx.stroke();
    ctx.restore();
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
 * Creates a warm dark-walnut tatami/parlor wood-plank canvas texture for the outer surround floor.
 */
function createSurroundWoodTexture(): { canvas: HTMLCanvasElement; texture: T.CanvasTexture } {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = persistentContext2D(canvas);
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
  private graphics: GraphicsProfile = graphicsProfile();
  private unsubscribeGraphics: (() => void) | null = null;

  private readonly scene = new T.Scene();
  private readonly camera = new T.PerspectiveCamera(35, 16 / 9, 0.5, 220);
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
  private readonly lastDiscardHaloCanvas: HTMLCanvasElement;
  private readonly lastDiscardHaloTexture: T.CanvasTexture;
  private feltTexture: T.Texture | null = null;
  private readonly feltMaterial: T.MeshStandardMaterial;

  // Shared 3D tile geometry & material pool (allocated once, reused across all tiles)
  private readonly geoFlatFaceUpBody: T.BufferGeometry;
  private readonly geoFlatFaceDownBody: T.BufferGeometry;
  private readonly geoStandingBody: T.BufferGeometry;
  private readonly geoStandingBackPlate: T.BufferGeometry;
  private readonly geoFacePlate: T.BufferGeometry;
  private readonly geoFlatShadow: T.BufferGeometry;
  private readonly geoStandingShadow: T.BufferGeometry;
  private readonly geoFlatHighlight: T.BufferGeometry;
  private readonly geoLastDiscardBaseHalo: T.BufferGeometry;
  private readonly geoLastDiscardOuterRim: T.BufferGeometry;
  private readonly geoLastDiscardInnerRim: T.BufferGeometry;
  private readonly geoLastDiscardFaceGlow: T.BufferGeometry;

  private readonly matTileBody: T.MeshStandardMaterial;
  private readonly matTileFace: T.MeshStandardMaterial;
  private readonly matTileShadow: T.MeshBasicMaterial;
  private readonly matTileHighlight: T.MeshBasicMaterial;
  private readonly matLastDiscardBase: T.MeshBasicMaterial;
  private readonly matLastDiscardOuter: T.MeshBasicMaterial;
  private readonly matLastDiscardInner: T.MeshBasicMaterial;
  private readonly matLastDiscardFace: T.MeshBasicMaterial;

  // Dynamic scene graph nodes
  private readonly landscapeFrameGroup = new T.Group();
  private readonly tilesGroup = new T.Group();
  private readonly tileBatches: {
    readonly flatShadow: TileBatch;
    readonly standingShadow: TileBatch;
    readonly faceUpBody: TileBatch;
    readonly faceDownBody: TileBatch;
    readonly standingBody: TileBatch;
    readonly face: TileBatch;
    readonly standingBack: TileBatch;
    readonly highlight: TileBatch;
  };
  // The latest discard moves and glows on its own, so it stays out of the batches
  private readonly lastDiscardSeat = new T.Group();
  private readonly lastDiscardTile = new T.Group();
  private readonly lastDiscardCell: T.InstancedBufferAttribute;
  private readonly lastDiscardHighlight: T.InstancedMesh;
  private readonly instancedMeshes: T.InstancedMesh[] = [];
  private readonly riichiSticks = new Map<TableSide, T.Group>();
  private readonly turnBars = new Map<TableSide, TurnBarEntry>();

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
  private lastDiscardWorldPos: T.Vector3 | null = null;
  private dropAnimStart = 0;
  private dropAnimActive = false;
  private readonly idlePulse = new IdlePulse();
  // Idle glow clock = real time minus every paused span
  private idlePauseStartMs = -1;
  private idlePausedTotalMs = 0;

  // Scratch vectors to avoid per-frame allocations
  private readonly tmpProj = new T.Vector3();
  private readonly tmpSeatMatrix = new T.Matrix4();
  private readonly tmpTileMatrix = new T.Matrix4();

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

    // 3. Shared tile materials. Drawn only by InstancedMesh, the single latest discard included:
    // a material shared with plain meshes would need a second program and switch between them every frame.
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
    this.matTileFace.onBeforeCompile = sampleAtlasCell;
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

    // Warm-gold breathing glow materials for the latest discarded tile (distinct from cyan same-tile highlight)
    const lastDiscardHalo = createLastDiscardHaloTexture();
    this.lastDiscardHaloCanvas = lastDiscardHalo.canvas;
    this.lastDiscardHaloTexture = lastDiscardHalo.texture;
    this.lastDiscardHaloTexture.anisotropy = this.maxAnisotropy();

    this.matLastDiscardBase = this.trackMat(
      new T.MeshBasicMaterial({
        map: this.lastDiscardHaloTexture,
        color: 0xffd452,
        transparent: true,
        opacity: 0.72,
        blending: T.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    this.matLastDiscardOuter = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0xffd452,
        transparent: true,
        opacity: 0.50,
        blending: T.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    this.matLastDiscardInner = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0xfff3b0,
        transparent: true,
        opacity: 0.76,
        blending: T.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    this.matLastDiscardFace = this.trackMat(
      new T.MeshBasicMaterial({
        color: 0xfff3b0,
        transparent: true,
        opacity: 0.14,
        blending: T.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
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

    const standingBackGeo = new T.PlaneGeometry(TILE_W - TILE_FACE_INSET, TILE_L - TILE_FACE_INSET);
    standingBackGeo.rotateY(Math.PI); // faces -Z (toward table center)
    standingBackGeo.translate(0, TILE_L * 0.5, -TILE_H * 0.5 - 0.004);
    this.geoStandingBackPlate = this.trackGeo(standingBackGeo);

    const facePlateGeo = new T.PlaneGeometry(TILE_W - TILE_FACE_INSET, TILE_L - TILE_FACE_INSET);
    facePlateGeo.rotateX(-Math.PI * 0.5);
    facePlateGeo.translate(0, TILE_H + 0.004, 0);
    this.geoFacePlate = this.trackGeo(facePlateGeo);

    const flatShadowGeo = new T.PlaneGeometry(TILE_W + 0.075, TILE_L + 0.075);
    flatShadowGeo.rotateX(-Math.PI * 0.5);
    flatShadowGeo.translate(0.016, 0.004, 0.016);
    this.geoFlatShadow = this.trackGeo(flatShadowGeo);

    const standingShadowGeo = new T.PlaneGeometry(TILE_W + 0.065, TILE_H + 0.11);
    standingShadowGeo.rotateX(-Math.PI * 0.5);
    standingShadowGeo.translate(0, 0.004, 0);
    this.geoStandingShadow = this.trackGeo(standingShadowGeo);

    const flatHighlightGeo = new T.PlaneGeometry(TILE_W + 0.035, TILE_L + 0.035);
    flatHighlightGeo.rotateX(-Math.PI * 0.5);
    flatHighlightGeo.translate(0, TILE_H + 0.014, 0);
    this.geoFlatHighlight = this.trackGeo(flatHighlightGeo);

    // Latest discard tile self-glow geometries (feathered felt aura + 3D outer/inner rim + gentle face sheen)
    const lastBaseHaloGeo = new T.PlaneGeometry(
      TILE_W + LAST_DISCARD_HALO_PAD * 2,
      TILE_L + LAST_DISCARD_HALO_PAD * 2,
    );
    lastBaseHaloGeo.rotateX(-Math.PI * 0.5);
    lastBaseHaloGeo.translate(0, 0.010, 0);
    this.geoLastDiscardBaseHalo = this.trackGeo(lastBaseHaloGeo);

    const halfW = TILE_W * 0.5;
    const halfL = TILE_L * 0.5;
    const outerOff = 0.007;
    const outerT = 0.044;
    const outerH = TILE_H + 0.004;
    const outerY = outerH * 0.5 + 0.014;
    const outerSideLen = TILE_L + (outerOff + outerT) * 2;
    const outerEndLen = TILE_W + outerOff * 2;
    this.geoLastDiscardOuterRim = this.trackGeo(
      mergePlainBoxes([
        { w: outerT, h: outerH, d: outerSideLen, x: -(halfW + outerOff + outerT * 0.5), y: outerY, z: 0 },
        { w: outerT, h: outerH, d: outerSideLen, x: +(halfW + outerOff + outerT * 0.5), y: outerY, z: 0 },
        { w: outerEndLen, h: outerH, d: outerT, x: 0, y: outerY, z: -(halfL + outerOff + outerT * 0.5) },
        { w: outerEndLen, h: outerH, d: outerT, x: 0, y: outerY, z: +(halfL + outerOff + outerT * 0.5) },
      ]),
    );

    // Tight bright warm-white rim framing the top perimeter strictly outside the face glyph plate
    const innerT = 0.030;
    const innerH = 0.020;
    const innerY = TILE_H + 0.009;
    const innerCenterShift = 0.004; // inner face sits at halfW - 0.011 (outside face plate halfW - 0.0125)
    const innerOuterPad = innerCenterShift + innerT * 0.5; // 0.019
    const innerInnerPad = innerT * 0.5 - innerCenterShift; // 0.011
    this.geoLastDiscardInnerRim = this.trackGeo(
      mergePlainBoxes([
        { w: innerT, h: innerH, d: TILE_L + innerOuterPad * 2, x: -(halfW + innerCenterShift), y: innerY, z: 0 },
        { w: innerT, h: innerH, d: TILE_L + innerOuterPad * 2, x: +(halfW + innerCenterShift), y: innerY, z: 0 },
        { w: TILE_W - innerInnerPad * 2, h: innerH, d: innerT, x: 0, y: innerY, z: -(halfL + innerCenterShift) },
        { w: TILE_W - innerInnerPad * 2, h: innerH, d: innerT, x: 0, y: innerY, z: +(halfL + innerCenterShift) },
      ]),
    );

    const lastFaceGlowGeo = new T.PlaneGeometry(TILE_W - TILE_FACE_INSET, TILE_L - TILE_FACE_INSET);
    lastFaceGlowGeo.rotateX(-Math.PI * 0.5);
    lastFaceGlowGeo.translate(0, TILE_H + 0.008, 0);
    this.geoLastDiscardFaceGlow = this.trackGeo(lastFaceGlowGeo);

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

    this.tilesGroup.name = 'mahjong-dynamic-tiles';
    this.scene.add(this.tilesGroup);

    const lastDiscardFaceGeo = this.trackGeo(this.geoFacePlate.clone());
    this.lastDiscardCell = addAtlasCells(lastDiscardFaceGeo, 1);
    this.tileBatches = {
      flatShadow: this.createTileBatch(this.geoFlatShadow, this.matTileShadow),
      standingShadow: this.createTileBatch(this.geoStandingShadow, this.matTileShadow),
      faceUpBody: this.createTileBatch(this.geoFlatFaceUpBody, this.matTileBody),
      faceDownBody: this.createTileBatch(this.geoFlatFaceDownBody, this.matTileBody),
      standingBody: this.createTileBatch(this.geoStandingBody, this.matTileBody),
      face: this.createTileBatch(this.geoFacePlate, this.matTileFace, true),
      standingBack: this.createTileBatch(this.geoStandingBackPlate, this.matTileFace, true),
      highlight: this.createTileBatch(this.geoFlatHighlight, this.matTileHighlight),
    };
    this.tileBatches.highlight.mesh.renderOrder = 5;
    this.lastDiscardHighlight = this.buildLastDiscardTile(lastDiscardFaceGeo);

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

    // 9. Follow graphics tier changes; GPU preference changes go through onRendererReplaced
    this.unsubscribeGraphics = onGraphicsChange(() => {
      const prevAnisotropy = this.maxAnisotropy();
      this.graphics = graphicsProfile();
      if (this.maxAnisotropy() !== prevAnisotropy) this.refreshTexturesForRenderer();
      this.needsRender = true;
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
    if (turnSide !== this.activeTurnSide) {
      this.activeTurnSide = turnSide;
      this.needsRender = true;
    }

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
      if (!stick) continue;
      const visible = state.seats.some(
        (seat) => seat.isRiichi && seatToSide(seat.seat, state.playerCount) === side,
      );
      if (stick.visible !== visible) {
        stick.visible = visible;
        this.needsRender = true;
      }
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
    const isPortrait = this.isPortraitViewport();
    const leftPt = isPortrait ? PORTRAIT_ANCHOR_LEFT : ANCHOR_LEFT;
    const rightPt = isPortrait ? PORTRAIT_ANCHOR_RIGHT : ANCHOR_RIGHT;
    const topPt = isPortrait ? PORTRAIT_ANCHOR_TOP : ANCHOR_TOP;
    return {
      top: this.lastPlayerCount === 4 ? this.projectWorldPoint(topPt) : null,
      left: this.projectWorldPoint(leftPt),
      right: this.projectWorldPoint(rightPt),
      center: this.projectWorldPoint(ANCHOR_CENTER),
    };
  }

  getLastDiscardAnchor(): MahjongTable3DAnchor | null {
    if (!this.lastDiscardWorldPos) return null;
    this.camera.updateMatrixWorld();
    return this.projectWorldPoint(this.lastDiscardWorldPos);
  }

  /** `idlePaused` freezes only the breathing glows; the discard drop keeps running. */
  update(now: number, active: boolean, idlePaused = false): boolean {
    if (this.disposed) return false;

    // Runs before the hidden and inactive early returns so pauses toggled meanwhile are still counted
    if (idlePaused) {
      if (this.idlePauseStartMs < 0) this.idlePauseStartMs = now;
    } else if (this.idlePauseStartMs >= 0) {
      this.idlePausedTotalMs += now - this.idlePauseStartMs;
      this.idlePauseStartMs = -1;
    }
    const idleNow = (idlePaused ? this.idlePauseStartMs : now) - this.idlePausedTotalMs;

    if (!this.visible || !active) return false;

    this.host.syncGraphicsIfNeeded();
    if (this.contextLost || this.host.contextLost || this.renderer.getContext().isContextLost()) {
      return false;
    }
    if (this.viewport.width <= 0 || this.viewport.height <= 0) return false;

    const pulseFps = this.graphics.mahjongPulseFps;
    const pulseDue =
      !idlePaused &&
      (this.lastDiscardGroup !== null || this.activeTurnSide !== null) &&
      this.idlePulse.due(idleNow, pulseFps);

    if (!this.needsRender && !this.dropAnimActive && !pulseDue && this.bufferFits()) {
      return false;
    }
    this.idlePulse.commit(idleNow, pulseFps);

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

    // 2. Latest discard tile warm-golden breathing glow pulse (1.6s smooth cycle)
    if (this.lastDiscardGroup !== null) {
      const pulse = pulseFps > 0 ? 0.5 + 0.5 * Math.sin(idleNow * LAST_DISCARD_PULSE_RAD_MS) : 1;
      this.matLastDiscardBase.opacity = 0.52 + 0.40 * pulse;
      this.matLastDiscardOuter.opacity = 0.34 + 0.32 * pulse;
      this.matLastDiscardInner.opacity = 0.58 + 0.34 * pulse;
      this.matLastDiscardFace.opacity = 0.10 + 0.08 * pulse;
    }

    // 3. Active turn golden indicator bar breathing pulse
    if (this.activeTurnSide) {
      const bar = this.turnBars.get(this.activeTurnSide);
      if (bar) {
        const pulse = pulseFps > 0 ? 0.5 + 0.5 * Math.sin(idleNow * 0.0055) : 1;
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
    canvasPresented('scene', r.getContext());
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
    this.unsubscribeGraphics?.();
    this.unsubscribeGraphics = null;

    this.tilesGroup.clear();
    this.lastDiscardGroup = null;
    for (const mesh of this.instancedMeshes) {
      mesh.dispose();
    }
    this.instancedMeshes.length = 0;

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
    this.lastDiscardHaloTexture.dispose();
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
    this.lastDiscardHaloCanvas.width = 0;
    this.lastDiscardHaloCanvas.height = 0;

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
    this.atlasTexture.anisotropy = aniso;
    this.atlasTexture.needsUpdate = true;
    this.centerTexture.anisotropy = aniso;
    this.centerTexture.needsUpdate = true;
    this.surroundTexture.anisotropy = aniso;
    this.surroundTexture.needsUpdate = true;
    this.lastDiscardHaloTexture.anisotropy = aniso;
    this.lastDiscardHaloTexture.needsUpdate = true;
    if (this.feltTexture) {
      this.feltTexture.anisotropy = aniso;
      this.feltTexture.needsUpdate = true;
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

  private loadFeltTexture(): void {
    // The deep emerald green color stays until the texture is loaded.
    const tex = loadTexture('art/mahjong/table-felt.webp', () => {
      if (this.disposed) return;
      this.feltMaterial.color.setHex(0xffffff);
      this.feltMaterial.map = tex;
      this.feltMaterial.needsUpdate = true;
      this.needsRender = true;
    });
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy();
    this.feltTexture = tex;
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

    // Complete 4-sided mahogany + brass-inlay square frame (always visible in both landscape and portrait)
    this.landscapeFrameGroup.name = 'mahjong-landscape-frame';
    this.scene.add(this.landscapeFrameGroup);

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
    this.landscapeFrameGroup.add(tableBaseShadow);

    // 2. Playing felt surface (single 16 x 16 square table felt at y = 0)
    const feltGeo = this.trackGeo(new T.PlaneGeometry(FELT_SIZE, FELT_SIZE));
    feltGeo.rotateX(-Math.PI * 0.5);
    const feltMesh = new T.Mesh(feltGeo, this.feltMaterial);
    feltMesh.position.y = 0;
    this.scene.add(feltMesh);

    // Subtle recessed inner contact shadow along the edges of the felt next to the wooden rails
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
      this.landscapeFrameGroup.add(m);
    }
    for (const sx of [-1, 1]) {
      const m = new T.Mesh(vShadeGeo, innerEdgeMat);
      m.position.set(sx * (FELT_HALF - edgeShadeW * 0.5), 0.002, 0);
      this.landscapeFrameGroup.add(m);
    }

    // 3. Rosewood / Mahogany raised wooden frame with stepped brass gold inlay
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

    // Main mahogany rails (4-side square frame)
    const nsRailGeo = this.trackGeo(new T.BoxGeometry(fullOuterSpan, FRAME_HEIGHT, FRAME_WIDTH));
    const ewRailGeo = this.trackGeo(new T.BoxGeometry(FRAME_WIDTH, FRAME_HEIGHT, FELT_SIZE));
    for (const sz of [-1, 1]) {
      const rail = new T.Mesh(nsRailGeo, mahoganyMat);
      rail.position.set(0, FRAME_HEIGHT * 0.5 - 0.02, sz * railMid);
      this.landscapeFrameGroup.add(rail);
    }
    for (const sx of [-1, 1]) {
      const rail = new T.Mesh(ewRailGeo, mahoganyMat);
      rail.position.set(sx * railMid, FRAME_HEIGHT * 0.5 - 0.02, 0);
      this.landscapeFrameGroup.add(rail);
    }

    // Dark sculpted inner bumper lip along the felt boundary
    const lipW = 0.16;
    const lipH = FRAME_HEIGHT + 0.03;
    const nsLipGeo = this.trackGeo(new T.BoxGeometry(FELT_SIZE + lipW * 2, lipH, lipW));
    const ewLipGeo = this.trackGeo(new T.BoxGeometry(lipW, lipH, FELT_SIZE));
    for (const sz of [-1, 1]) {
      const lip = new T.Mesh(nsLipGeo, mahoganyDarkMat);
      lip.position.set(0, lipH * 0.5 - 0.02, sz * (FELT_HALF + lipW * 0.5));
      this.landscapeFrameGroup.add(lip);
    }
    for (const sx of [-1, 1]) {
      const lip = new T.Mesh(ewLipGeo, mahoganyDarkMat);
      lip.position.set(sx * (FELT_HALF + lipW * 0.5), lipH * 0.5 - 0.02, 0);
      this.landscapeFrameGroup.add(lip);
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
      this.landscapeFrameGroup.add(strip);
    }
    for (const sx of [-1, 1]) {
      const strip = new T.Mesh(ewGoldGeo, brassMat);
      strip.position.set(sx * goldOffset, goldY, 0);
      this.landscapeFrameGroup.add(strip);
    }

    // Four brushed brass corner brackets
    const cornerCapGeo = this.trackGeo(new T.BoxGeometry(0.46, 0.032, 0.46));
    const cornerDist = FRAME_OUTER_HALF - 0.24;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cap = new T.Mesh(cornerCapGeo, brassMat);
        cap.position.set(sx * cornerDist, goldY, sz * cornerDist);
        this.landscapeFrameGroup.add(cap);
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

    // 4 independent golden turn indicator bars aligned with each seat's side slot
    const barCoreGeo = this.trackGeo(new T.PlaneGeometry(CONSOLE_SIZE * 0.61, 0.13));
    barCoreGeo.rotateX(-Math.PI * 0.5);
    const barGlowGeo = this.trackGeo(new T.PlaneGeometry(CONSOLE_SIZE * 0.71, 0.31));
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
    // Same look as the tile shadows, but these plain meshes need the program without instancing
    const shadowMat = this.trackMat(this.matTileShadow.clone());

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

      const shadow = new T.Mesh(shadowGeo, shadowMat);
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

  // ── Center LCD canvas rendering ────────────────────────────────────────────

  private paintCenterConsole(state: MahjongTable3DState): void {
    const ctx = persistentContext2D(this.centerCanvas);
    if (!ctx) return;

    const S = CENTER_CANVAS_SIZE;
    const half = S * 0.5;

    // Deep dark ink-blue-black LCD glass background for maximum text contrast
    const bgGrad = ctx.createRadialGradient(half, half, 24, half, half, S * 0.72);
    bgGrad.addColorStop(0, '#101926');
    bgGrad.addColorStop(0.6, '#0b111a');
    bgGrad.addColorStop(1, '#070b12');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, S, S);

    // Fine dark-gold outer recessed frame border
    ctx.strokeStyle = 'rgba(212, 166, 76, 0.52)';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 10, 10, S - 20, S - 20, 16);
    ctx.stroke();

    // Inner center display medallion (deep #0b111a well with fine dark-gold framing)
    ctx.fillStyle = '#0b111a';
    ctx.strokeStyle = 'rgba(218, 174, 86, 0.58)';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 104, 104, S - 208, S - 208, 20);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(218, 174, 86, 0.18)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 110, 110, S - 220, S - 220, 15);
    ctx.stroke();

    // Subtle dark-gold L-accents in the 4 outer corners framing the 4 seat edge slots
    ctx.strokeStyle = 'rgba(218, 174, 86, 0.34)';
    ctx.lineWidth = 2.5;
    const cornerOff = 28;
    const cornerLen = 30;
    for (const [cx, cy, dx, dy] of [
      [cornerOff, cornerOff, 1, 1],
      [S - cornerOff, cornerOff, -1, 1],
      [S - cornerOff, S - cornerOff, -1, -1],
      [cornerOff, S - cornerOff, 1, -1],
    ] as const) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * cornerLen, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + dy * cornerLen);
      ctx.stroke();
    }

    // Center Round Title + Remaining Wall Count
    const hasSticks = state.riichiSticks > 0;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';

    const roundY = hasSticks ? 192 : 216;
    ctx.font = `900 ${hasSticks ? 58 : 62}px ${CENTER_FONT_STACK}`;
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.88)';
    ctx.lineWidth = 7;
    ctx.strokeText(state.roundText, half, roundY, 278);
    ctx.fillStyle = '#ffe68a';
    ctx.fillText(state.roundText, half, roundY, 278);

    const wallY = hasSticks ? 266 : 296;
    ctx.font = `800 ${hasSticks ? 42 : 44}px ${LED_FONT_STACK}`;
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.82)';
    ctx.lineWidth = 5.5;
    ctx.strokeText(state.wallText, half, wallY, 272);
    ctx.fillStyle = '#8ceeff';
    ctx.fillText(state.wallText, half, wallY, 272);

    // Compact high-contrast riichi pot stick + bold count when > 0
    if (hasSticks) {
      const potY = 334;
      drawRoundedRect(ctx, half - 64, potY - 9, 58, 18, 9);
      ctx.fillStyle = '#faf2df';
      ctx.fill();
      ctx.strokeStyle = 'rgba(180, 156, 108, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(half - 35, potY, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = '#d61f26';
      ctx.fill();

      ctx.font = `800 32px ${LED_FONT_STACK}`;
      ctx.textAlign = 'left';
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
      ctx.lineWidth = 4.5;
      ctx.strokeText(`×${state.riichiSticks}`, half + 6, potY + 1);
      ctx.fillStyle = '#ffe066';
      ctx.fillText(`×${state.riichiSticks}`, half + 6, potY + 1);
    }
    ctx.restore();

    // Seat side slots: side-by-side [Wind Badge] + [Score] along each inner edge with warm-gold active turn glow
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

      const slotW = 312;
      const slotH = 70;
      const slotY = 166;
      const slotCenterY = slotY + slotH * 0.5; // +201

      // Side slot recessed well; active turn seat glows warmly in gold
      drawRoundedRect(ctx, -slotW * 0.5, slotY, slotW, slotH, 12);
      if (isTurn) {
        const turnGrad = ctx.createLinearGradient(0, slotY, 0, slotY + slotH);
        turnGrad.addColorStop(0, 'rgba(255, 212, 86, 0.24)');
        turnGrad.addColorStop(1, 'rgba(255, 178, 42, 0.36)');
        ctx.fillStyle = turnGrad;
        ctx.fill();

        ctx.save();
        ctx.shadowColor = 'rgba(255, 212, 82, 0.9)';
        ctx.shadowBlur = 12;
        ctx.strokeStyle = '#ffde68';
        ctx.lineWidth = 3.5;
        drawRoundedRect(ctx, -slotW * 0.5, slotY, slotW, slotH, 12);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = 'rgba(13, 21, 33, 0.86)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(155, 178, 206, 0.24)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Measure score width so [Wind Badge] + [Score] pair centers cleanly inside the side slot
      const badgeSize = 58;
      const gap = 14;
      const maxScoreW = slotW - badgeSize - gap - 22;
      ctx.font = `800 46px ${LED_FONT_STACK}`;
      const scoreW = Math.min(maxScoreW, ctx.measureText(scoreStr).width);
      const pairW = badgeSize + gap + scoreW;
      const startX = -pairW * 0.5;

      // Side-by-side wind badge (left of score)
      const bx = startX;
      const by = slotCenterY - badgeSize * 0.5;
      drawRoundedRect(ctx, bx, by, badgeSize, badgeSize, 10);
      ctx.fillStyle = isDealer ? '#c92a2a' : '#263242';
      ctx.fill();
      ctx.strokeStyle = isDealer ? '#ffd966' : isTurn ? '#d6be7a' : '#7f93ab';
      ctx.lineWidth = isDealer ? 3 : 2.2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';
      ctx.font = `900 40px ${CENTER_FONT_STACK}`;
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.68)';
      ctx.lineWidth = 4;
      ctx.strokeText(windChar, bx + badgeSize * 0.5, slotCenterY + 2, badgeSize - 8);
      ctx.fillStyle = isDealer ? '#fff8dc' : '#f5f9ff';
      ctx.fillText(windChar, bx + badgeSize * 0.5, slotCenterY + 2, badgeSize - 8);

      // Enlarged bold score readout immediately right of wind badge
      ctx.textAlign = 'left';
      ctx.font = `800 46px ${LED_FONT_STACK}`;
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.88)';
      ctx.lineWidth = 5.5;
      const scoreX = startX + badgeSize + gap;
      ctx.strokeText(scoreStr, scoreX, slotCenterY + 1, maxScoreW);
      ctx.fillStyle =
        seat.score < 0 ? '#ff7c72' : isTurn ? '#ffe26a' : '#fff4c8';
      ctx.fillText(scoreStr, scoreX, slotCenterY + 1, maxScoreW);

      ctx.restore();
    }

    this.centerTexture.needsUpdate = true;
  }

  // ── Dynamic 3D tile construction ───────────────────────────────────────────

  private createTileBatch(
    geometry: T.BufferGeometry,
    material: T.Material,
    hasFace = false,
  ): TileBatch {
    const batch = new TileBatch(geometry, material, hasFace);
    this.instancedMeshes.push(batch.mesh);
    this.tilesGroup.add(batch.mesh);
    return batch;
  }

  /** Builds the reusable latest-discard tile with its glow and returns its same-tile highlight. */
  private buildLastDiscardTile(faceGeo: T.BufferGeometry): T.InstancedMesh {
    const single = (geometry: T.BufferGeometry, material: T.Material): T.InstancedMesh => {
      const mesh = new T.InstancedMesh(geometry, material, 1);
      this.instancedMeshes.push(mesh);
      return mesh;
    };
    const highlight = single(this.geoFlatHighlight, this.matTileHighlight);
    highlight.renderOrder = 5;
    const baseHalo = new T.Mesh(this.geoLastDiscardBaseHalo, this.matLastDiscardBase);
    const outerRim = new T.Mesh(this.geoLastDiscardOuterRim, this.matLastDiscardOuter);
    const innerRim = new T.Mesh(this.geoLastDiscardInnerRim, this.matLastDiscardInner);
    const faceGlow = new T.Mesh(this.geoLastDiscardFaceGlow, this.matLastDiscardFace);
    baseHalo.renderOrder = 2;
    outerRim.renderOrder = 3;
    innerRim.renderOrder = 4;
    faceGlow.renderOrder = 4;
    this.lastDiscardTile.add(
      single(this.geoFlatShadow, this.matTileShadow),
      single(this.geoFlatFaceUpBody, this.matTileBody),
      single(faceGeo, this.matTileFace),
      highlight,
      baseHalo,
      outerRim,
      innerRim,
      faceGlow,
    );
    this.lastDiscardSeat.visible = false;
    this.lastDiscardSeat.add(this.lastDiscardTile);
    this.tilesGroup.add(this.lastDiscardSeat);
    return highlight;
  }

  /** Places a tile of the seat in `tmpSeatMatrix`; `sideways` turns it 90° clockwise seen from above. */
  private tileMatrix(x: number, z: number, sideways: boolean): T.Matrix4 {
    return this.tmpTileMatrix
      .makeRotationY(sideways ? -Math.PI * 0.5 : 0)
      .setPosition(x, 0, z)
      .premultiply(this.tmpSeatMatrix);
  }

  private placeFlatTile(
    tile: TileInstance,
    faceDown: boolean,
    highlighted: boolean,
    x: number,
    z: number,
    sideways: boolean,
  ): void {
    const matrix = this.tileMatrix(x, z, sideways);
    const batches = this.tileBatches;
    batches.flatShadow.add(matrix);
    (faceDown ? batches.faceDownBody : batches.faceUpBody).add(matrix);
    batches.face.add(matrix, faceDown ? INDEX_BACK : mahjongAtlasCellIndex(tile.type, tile.red));
    if (highlighted && !faceDown) batches.highlight.add(matrix);
  }

  private placeStandingTile(x: number): void {
    const matrix = this.tileMatrix(x, STANDING_HAND_Z, false);
    this.tileBatches.standingShadow.add(matrix);
    this.tileBatches.standingBody.add(matrix);
    this.tileBatches.standingBack.add(matrix, INDEX_BACK);
  }

  private placeLastDiscard(
    tile: TileInstance,
    highlighted: boolean,
    x: number,
    z: number,
    sideways: boolean,
    side: TableSide,
  ): void {
    this.lastDiscardSeat.rotation.y = sideRotationY(side);
    this.lastDiscardSeat.visible = true;
    this.lastDiscardTile.rotation.y = sideways ? -Math.PI * 0.5 : 0;
    this.lastDiscardTile.position.set(x, 0, z);
    this.lastDiscardHighlight.visible = highlighted;
    this.lastDiscardCell.set(ATLAS_CELL_RECTS[mahjongAtlasCellIndex(tile.type, tile.red)]);
    this.lastDiscardCell.needsUpdate = true;
    this.lastDiscardGroup = this.lastDiscardTile;
    this.lastDiscardWorldPos = new T.Vector3(x, TILE_H * 0.5, z).applyMatrix4(this.tmpSeatMatrix);
  }

  private rebuildDynamicTiles(state: MahjongTable3DState): void {
    const batches = Object.values(this.tileBatches);
    for (const batch of batches) batch.clear();
    this.lastDiscardSeat.visible = false;
    this.lastDiscardGroup = null;
    this.lastDiscardWorldPos = null;

    for (let i = 0; i < state.seats.length; i++) {
      const seat = state.seats[i];
      const side = seatToSide(seat.seat, state.playerCount);
      if (!side) continue;

      this.tmpSeatMatrix.makeRotationY(sideRotationY(side));
      this.buildSeatDiscards(side, seat, state.lastDiscard, state.highlightType);

      if (seat.seat !== 0) {
        const meldLeftEdge = this.buildSeatMelds(seat.melds, state.highlightType);
        this.buildSeatStandingHand(seat.concealedCount, seat.hasDrawnTile, meldLeftEdge);
        if (seat.kita.length > 0) {
          this.buildSeatKita(seat.kita, state.highlightType, seat.melds.length > 0);
        }
      }
    }

    for (const batch of batches) batch.commit();
  }

  private buildSeatDiscards(
    side: TableSide,
    seat: MahjongTable3DSeatSnapshot,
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

    // 4 rows of 6 tiles (24 tiles cleanly locked in center cross); tiles beyond 24 continue along row 3
    const rowBuckets: Array<typeof visibleEntries> = [[], [], [], []];
    for (let i = 0; i < visibleEntries.length; i++) {
      const row = Math.min(3, Math.floor(i / RIVER_COLS));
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

        let cx: number;
        let cz: number;
        if (item.rotated) {
          cx = cursorX + TILE_L * 0.5;
          cz = rowTopZ + TILE_L - TILE_W * 0.5;
          cursorX += TILE_L + RIVER_COL_GAP;
        } else {
          cx = cursorX + TILE_W * 0.5;
          cz = rowTopZ + TILE_L * 0.5;
          cursorX += TILE_W + RIVER_COL_GAP;
        }

        const isLast =
          lastDiscard !== null &&
          lastDiscard.seat === seat.seat &&
          lastDiscard.discardIndex === item.origIndex;
        if (isLast) {
          this.placeLastDiscard(tile, highlighted, cx, cz, item.rotated, side);
        } else {
          this.placeFlatTile(tile, false, highlighted, cx, cz, item.rotated);
        }
      }
    }
  }

  private buildSeatMelds(melds: readonly Meld[], highlightType: TileType | null): number {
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
        const cx = curX + item.spanW * 0.5;
        const cz = rowBottomZ - (item.isCalled ? TILE_W : TILE_L) * 0.5;
        this.placeFlatTile(item.tile, item.isFaceDown, highlighted, cx, cz, item.isCalled);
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
      const maxRight = meldLeftEdge - 0.42;
      if (startX + totalW > maxRight) {
        startX = Math.max(-MELD_START_RIGHT_X, maxRight - totalW);
      }
    }

    for (let i = 0; i < count; i++) {
      const isDrawnSlot = showGap && i === count - 1;
      const cx = startX + TILE_W * 0.5 + i * STANDING_HAND_STEP + (isDrawnSlot ? DRAWN_TILE_GAP : 0);
      this.placeStandingTile(cx);
    }
  }

  private buildSeatKita(
    kita: readonly TileInstance[],
    highlightType: TileType | null,
    hasMelds: boolean,
  ): void {
    const kitaZ = hasMelds ? KITA_WITH_MELD_CENTER_Z : KITA_CENTER_Z;
    let cursorRightX = MELD_START_RIGHT_X;
    for (let i = 0; i < kita.length; i++) {
      const tile = kita[i];
      const highlighted = highlightType !== null && tile.type === highlightType;
      const cx = cursorRightX - TILE_W * 0.5;
      this.placeFlatTile(tile, false, highlighted, cx, kitaZ, false);
      cursorRightX -= TILE_W + MELD_TILE_GAP;
    }
  }

  // ── Responsive Majsoul perspective camera solver (landscape vs portrait) ──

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
      // Portrait: high-clarity centered framing enclosing standing hands & all 4 rivers
      pitchDeg = 61.0;
      fovDeg = 35.0;
      const effAvailH = Math.max(1, height - topReserved - bottomReserved);
      const marginX = 3;
      const marginY = 6;
      safeLeft = leftInset + marginX;
      safeRight = leftInset + effAvailW - marginX;
      safeTop = topReserved + marginY;
      safeBottom = topReserved + effAvailH - marginY;
      fitPoints = PORTRAIT_FIT_POINTS;
    } else {
      // Landscape (aspect >= 1.0 && width >= 680): Majsoul 16:9 close steep-pitch full-bleed framing
      // Allows near felt edge to extend naturally behind self hand while keeping self 4th river above raised hand
      pitchDeg = 51.5;
      fovDeg = 35.0;
      const baseTop = topReserved * 0.45;
      const baseBottom = height - Math.round(bottomReserved * 0.78);
      const effAvailH = Math.max(1, baseBottom - baseTop);
      const marginX = Math.max(8, effAvailW * 0.03);
      const marginY = Math.max(4, effAvailH * 0.015);
      safeLeft = leftInset + marginX;
      safeRight = leftInset + effAvailW - marginX;
      safeTop = baseTop + marginY;
      safeBottom = baseBottom - marginY;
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

    // Shift frustum center so world origin (0, 0, 0) projects precisely to the safe viewport center
    const targetX = (safeLeft + safeRight) * 0.5;
    const targetY = (safeTop + safeBottom) * 0.5;
    const viewOffsetX = width * 0.5 - targetX;
    const viewOffsetY = height * 0.5 - targetY;

    this.camera.fov = fovDeg;
    this.camera.aspect = aspect;
    this.camera.setViewOffset(width, height, viewOffsetX, viewOffsetY, width, height);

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
      for (let i = 0; i < fitPoints.length; i++) {
        this.tmpProj.copy(fitPoints[i]).project(this.camera);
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

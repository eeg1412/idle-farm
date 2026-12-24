import { CanvasSource, Rectangle, Texture } from '../gl-ui/index.ts';
import type { TileType } from '../game/mahjong/tiles.ts';

const TILE_W = 80;
const TILE_H = 112;
const ATLAS_COLS = 8;
const ATLAS_ROWS = 5;
const ATLAS_SCALE = 2;

const INDEX_RED_5M = 34;
const INDEX_RED_5P = 35;
const INDEX_RED_5S = 36;
const INDEX_BACK = 37;

export const MAHJONG_TILE_RATIO = TILE_W / TILE_H;

export type MahjongTileAtlas = {
  readonly tileWidth: number;
  readonly tileHeight: number;
  textureFor(type: TileType, red?: boolean): Texture;
  readonly backTexture: Texture;
  dispose(): void;
};

const PALETTE = {
  border: '#4a3420',
  backBorder: '#284034',
  jadeTopLight: '#249c69',
  jadeMid: '#167850',
  jadeDeep: '#0d5336',
  ivoryTop: '#fffbf0',
  ivoryMid: '#f9f0db',
  ivoryBottom: '#ebdcb9',
  ivoryBevel: '#d4c097',
  ink: '#1c2230',
  windInk: '#1a202c',
  manRed: '#b82222',
  red: '#c41e22',
  redDark: '#821116',
  akaRed: '#d4191e',
  akaDark: '#8a0d12',
  gold: '#f2b824',
  goldBright: '#ffe47a',
  goldDark: '#9e6809',
  navy: '#183b6b',
  navyDark: '#0e2445',
  green: '#147a42',
  greenDark: '#0a4a26',
  greenLight: '#3db36e',
  hakuBlue: '#2c5a7a',
  hakuInner: '#5688a8',
} as const;

const KANJI_FONT_STACK =
  '"Noto Serif JP", "Hiragino Mincho ProN", "Yu Mincho", "Source Han Serif SC", "Songti SC", "STZhongsong", "STSong", "SimSun", Georgia, serif';

const MAN_NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'] as const;
const WIND_KANJI = ['東', '南', '西', '北'] as const;

type PinVariant = 'navy' | 'green' | 'red' | 'goldRed';
type BambooVariant = 'green' | 'red' | 'goldRed';

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.max(0, Math.min(r, w * 0.5, h * 0.5));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.arcTo(x + w, y, x + w, y + radius, radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius);
  ctx.lineTo(x + radius, y + h);
  ctx.arcTo(x, y + h, x, y + h - radius, radius);
  ctx.lineTo(x, y + radius);
  ctx.arcTo(x, y, x + radius, y, radius);
  ctx.closePath();
}

function drawFaceUpBase(ctx: CanvasRenderingContext2D): void {
  const x = 1.5;
  const y = 1.5;
  const w = 77;
  const h = 109;
  const outerR = 9;

  ctx.save();
  roundedRectPath(ctx, x, y, w, h, outerR);
  ctx.clip();

  // Emerald-jade top thickness lip showing authentic Japanese tile depth.
  const jadeGrad = ctx.createLinearGradient(0, y, 0, y + 14);
  jadeGrad.addColorStop(0, PALETTE.jadeTopLight);
  jadeGrad.addColorStop(0.55, PALETTE.jadeMid);
  jadeGrad.addColorStop(1, PALETTE.jadeDeep);
  ctx.fillStyle = jadeGrad;
  ctx.fillRect(x, y, w, 16);

  // Glossy specular strip along the jade top ridge.
  const topSheen = ctx.createLinearGradient(x, y + 1, x, y + 6);
  topSheen.addColorStop(0, 'rgba(255, 255, 255, 0.30)');
  topSheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = topSheen;
  ctx.fillRect(x + 4, y + 1, w - 8, 5);

  // Warm ivory-cream front face shifted down ~8.5px to expose jade top lip.
  const faceY = 10;
  const faceH = h - (faceY - y);
  const faceR = 8;

  const faceGrad = ctx.createLinearGradient(0, faceY, 0, y + h);
  faceGrad.addColorStop(0, PALETTE.ivoryTop);
  faceGrad.addColorStop(0.58, PALETTE.ivoryMid);
  faceGrad.addColorStop(0.91, PALETTE.ivoryBottom);
  faceGrad.addColorStop(1, PALETTE.ivoryBevel);
  roundedRectPath(ctx, x, faceY, w, faceH, faceR);
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Gentle bottom bevel shadow for sculpted 3D weight.
  const bevelGrad = ctx.createLinearGradient(0, y + h - 9, 0, y + h);
  bevelGrad.addColorStop(0, 'rgba(176, 148, 100, 0)');
  bevelGrad.addColorStop(1, 'rgba(154, 126, 80, 0.36)');
  ctx.fillStyle = bevelGrad;
  ctx.fillRect(x, y + h - 9, w, 9);

  // Crisp seam between jade back and ivory face.
  roundedRectPath(ctx, x + 0.5, faceY + 0.4, w - 1, faceH - 0.8, faceR);
  ctx.strokeStyle = 'rgba(14, 72, 46, 0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Subtle porcelain inner highlight rim on the ivory face.
  roundedRectPath(ctx, x + 2.6, faceY + 2.2, w - 5.2, faceH - 5.2, 6);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.restore();

  // Crisp warm-brown outer border around the full tile body.
  roundedRectPath(ctx, x, y, w, h, outerR);
  ctx.strokeStyle = PALETTE.border;
  ctx.lineWidth = 1.8;
  ctx.stroke();
}

function drawTileBack(ctx: CanvasRenderingContext2D): void {
  const x = 1.5;
  const y = 1.5;
  const w = 77;
  const h = 109;
  const outerR = 9;

  ctx.save();
  roundedRectPath(ctx, x, y, w, h, outerR);
  ctx.clip();

  // Ivory bottom edge lip showing flipped tile thickness.
  const lipGrad = ctx.createLinearGradient(0, y + h - 12, 0, y + h);
  lipGrad.addColorStop(0, '#f8efda');
  lipGrad.addColorStop(0.55, '#e8d7b4');
  lipGrad.addColorStop(1, '#c9b48a');
  ctx.fillStyle = lipGrad;
  ctx.fillRect(x, y, w, h);

  // Glossy emerald-jade backing slab.
  const backH = h - 7.5;
  const jadeGrad = ctx.createLinearGradient(x + 4, y + 2, x + w - 4, y + backH);
  jadeGrad.addColorStop(0, '#229967');
  jadeGrad.addColorStop(0.45, PALETTE.jadeMid);
  jadeGrad.addColorStop(1, '#0e5739');
  roundedRectPath(ctx, x, y, w, backH, 8.5);
  ctx.fillStyle = jadeGrad;
  ctx.fill();

  // Soft glossy upper-left sheen across the jade face.
  const sheenGrad = ctx.createLinearGradient(x + 4, y + 4, x + w * 0.72, y + backH * 0.65);
  sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.20)');
  sheenGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.04)');
  sheenGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sheenGrad;
  ctx.fillRect(x, y, w, backH);

  // Subtle jade-to-ivory bottom crease.
  roundedRectPath(ctx, x + 0.5, y + 0.5, w - 1, backH - 0.5, 8);
  ctx.strokeStyle = 'rgba(8, 52, 33, 0.55)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Lighter jade bevel rim inset.
  roundedRectPath(ctx, x + 5.2, y + 5.2, w - 10.4, backH - 10.4, 5.5);
  ctx.strokeStyle = 'rgba(116, 224, 174, 0.48)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Subtle dark inner engraved hairline.
  roundedRectPath(ctx, x + 7.6, y + 7.6, w - 15.2, backH - 15.2, 4);
  ctx.strokeStyle = 'rgba(7, 46, 30, 0.28)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.restore();

  // Crisp outer contour.
  roundedRectPath(ctx, x, y, w, h, outerR);
  ctx.strokeStyle = PALETTE.backBorder;
  ctx.lineWidth = 1.8;
  ctx.stroke();
}

function drawAkaGem(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 0.9, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.akaDark;
  ctx.fill();

  const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.15, cx, cy, r);
  grad.addColorStop(0, '#fff7c2');
  grad.addColorStop(0.55, PALETTE.gold);
  grad.addColorStop(1, '#c97e0a');
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx - r * 0.28, cy - r * 0.28, r * 0.28, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();
}

function drawKanji(
  ctx: CanvasRenderingContext2D,
  glyph: string,
  cx: number,
  cy: number,
  fontSize: number,
  color: string,
  extraStroke = 1.25,
): void {
  ctx.save();
  ctx.font = `900 ${fontSize}px ${KANJI_FONT_STACK}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;

  // Subtle carved ivory recess highlight below-right.
  ctx.fillStyle = 'rgba(255, 253, 244, 0.65)';
  ctx.fillText(glyph, cx + 0.6, cy + 0.9);

  if (extraStroke > 0) {
    ctx.strokeStyle = color;
    ctx.lineWidth = extraStroke;
    ctx.strokeText(glyph, cx, cy);
  }
  ctx.fillStyle = color;
  ctx.fillText(glyph, cx, cy);
  ctx.restore();
}

function drawManzu(ctx: CanvasRenderingContext2D, rank: number, red: boolean): void {
  const numeral = MAN_NUMERALS[rank - 1];
  const topColor = red ? PALETTE.akaRed : PALETTE.ink;
  const wanColor = red ? PALETTE.akaRed : PALETTE.manRed;
  const topSize = rank === 1 ? 40 : 36;

  drawKanji(ctx, numeral, 40, 38.5, topSize, topColor, 1.3);
  drawKanji(ctx, '萬', 40, 79, 39, wanColor, 1.35);

  if (red) {
    drawAkaGem(ctx, 64.5, 21.5, 3.3);
  }
}

function drawPinCircle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  variant: PinVariant,
): void {
  const main =
    variant === 'navy'
      ? PALETTE.navy
      : variant === 'green'
        ? PALETTE.green
        : variant === 'goldRed'
          ? PALETTE.akaRed
          : PALETTE.red;
  const rim =
    variant === 'navy'
      ? PALETTE.navyDark
      : variant === 'green'
        ? PALETTE.greenDark
        : variant === 'goldRed'
          ? PALETTE.akaDark
          : PALETTE.redDark;

  ctx.save();

  // Subtle engraved recess glint.
  ctx.beginPath();
  ctx.arc(cx, cy + 0.7, r + 0.4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 252, 240, 0.75)';
  ctx.fill();

  // Outer coin ring.
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = main;
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 1.05;
  ctx.stroke();

  // Crisp ivory (or golden for 0p) inner separator ring.
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
  ctx.fillStyle = variant === 'goldRed' ? PALETTE.goldBright : PALETTE.ivoryTop;
  ctx.fill();

  // Inner colored floral medallion.
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
  ctx.fillStyle = main;
  ctx.fill();

  // Six delicate radial petal notches for traditional carved coin detail.
  const petalCount = 6;
  const petalDist = r * 0.40;
  const petalR = Math.max(1.05, r * 0.125);
  ctx.fillStyle = variant === 'goldRed' ? PALETTE.goldBright : PALETTE.ivoryTop;
  for (let i = 0; i < petalCount; i++) {
    const a = (i * Math.PI * 2) / petalCount;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * petalDist, cy + Math.sin(a) * petalDist, petalR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center dot.
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = variant === 'goldRed' ? PALETTE.gold : PALETTE.ivoryTop;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
  ctx.fillStyle = variant === 'goldRed' ? '#fff9d6' : main;
  ctx.fill();

  ctx.restore();
}

function drawOnePin(ctx: CanvasRenderingContext2D): void {
  const cx = 40;
  const cy = 59.5;

  ctx.save();

  // Scalloped emerald-green outer flower medallion (12 petals).
  const outerPetals = 12;
  ctx.beginPath();
  for (let i = 0; i < outerPetals; i++) {
    const a = (i * Math.PI * 2) / outerPetals;
    const px = cx + Math.cos(a) * 21.2;
    const py = cy + Math.sin(a) * 21.2;
    ctx.moveTo(px + 5.5, py);
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
  }
  ctx.strokeStyle = PALETTE.greenDark;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.green;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 23.6, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.green;
  ctx.fill();

  // Crisp ivory ring.
  ctx.beginPath();
  ctx.arc(cx, cy, 20.5, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.ivoryTop;
  ctx.fill();

  // Traditional navy-blue ornate wheel.
  ctx.beginPath();
  ctx.arc(cx, cy, 18.2, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.navy;
  ctx.fill();
  ctx.strokeStyle = PALETTE.navyDark;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Eight ivory floral dots around the navy band.
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8 + Math.PI / 8;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 14.4, cy + Math.sin(a) * 14.4, 2.25, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.ivoryTop;
    ctx.fill();
  }

  // Crimson inner blossom.
  ctx.beginPath();
  ctx.arc(cx, cy, 11.4, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.ivoryTop;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 10.2, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.red;
  ctx.fill();

  // Six ivory flower petals inside the crimson core.
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * 6.4, cy + Math.sin(a) * 6.4);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.ellipse(0, 0, 2.7, 1.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.ivoryTop;
    ctx.fill();
    ctx.restore();
  }

  // Golden ring + crimson center jewel.
  ctx.beginPath();
  ctx.arc(cx, cy, 4.1, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.gold;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 2.0, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.redDark;
  ctx.fill();

  ctx.restore();
}

function drawPinzu(ctx: CanvasRenderingContext2D, rank: number, red: boolean): void {
  switch (rank) {
    case 1:
      drawOnePin(ctx);
      return;
    case 2:
      drawPinCircle(ctx, 40, 38, 14.5, 'green');
      drawPinCircle(ctx, 40, 81, 14.5, 'green');
      return;
    case 3:
      drawPinCircle(ctx, 22.5, 31, 11.2, 'navy');
      drawPinCircle(ctx, 40, 59.5, 11.2, 'red');
      drawPinCircle(ctx, 57.5, 88, 11.2, 'green');
      return;
    case 4:
      drawPinCircle(ctx, 25.5, 37.5, 12.2, 'navy');
      drawPinCircle(ctx, 54.5, 37.5, 12.2, 'navy');
      drawPinCircle(ctx, 25.5, 81.5, 12.2, 'navy');
      drawPinCircle(ctx, 54.5, 81.5, 12.2, 'navy');
      return;
    case 5: {
      const corner: PinVariant = red ? 'goldRed' : 'navy';
      const center: PinVariant = red ? 'goldRed' : 'red';
      drawPinCircle(ctx, 23, 32, 10.6, corner);
      drawPinCircle(ctx, 57, 32, 10.6, corner);
      drawPinCircle(ctx, 40, 59.5, 10.6, center);
      drawPinCircle(ctx, 23, 87, 10.6, corner);
      drawPinCircle(ctx, 57, 87, 10.6, corner);
      return;
    }
    case 6:
      drawPinCircle(ctx, 25.5, 31, 10.6, 'green');
      drawPinCircle(ctx, 54.5, 31, 10.6, 'green');
      drawPinCircle(ctx, 25.5, 62.5, 10.6, 'red');
      drawPinCircle(ctx, 54.5, 62.5, 10.6, 'red');
      drawPinCircle(ctx, 25.5, 88.5, 10.6, 'red');
      drawPinCircle(ctx, 54.5, 88.5, 10.6, 'red');
      return;
    case 7:
      drawPinCircle(ctx, 20.5, 27, 9.2, 'green');
      drawPinCircle(ctx, 40, 35, 9.2, 'green');
      drawPinCircle(ctx, 59.5, 43, 9.2, 'green');
      drawPinCircle(ctx, 25, 66.5, 9.5, 'red');
      drawPinCircle(ctx, 55, 66.5, 9.5, 'red');
      drawPinCircle(ctx, 25, 90, 9.5, 'red');
      drawPinCircle(ctx, 55, 90, 9.5, 'red');
      return;
    case 8: {
      const ys = [26, 48.2, 70.4, 92.6];
      for (const py of ys) {
        drawPinCircle(ctx, 25.5, py, 9.5, 'navy');
        drawPinCircle(ctx, 54.5, py, 9.5, 'navy');
      }
      return;
    }
    case 9: {
      const xs = [19, 40, 61];
      const rows: readonly { y: number; variant: PinVariant }[] = [
        { y: 30, variant: 'navy' },
        { y: 59.5, variant: 'red' },
        { y: 89, variant: 'green' },
      ];
      for (const row of rows) {
        for (const px of xs) {
          drawPinCircle(ctx, px, row.y, 9.1, row.variant);
        }
      }
      return;
    }
  }
}

function drawBambooStalk(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  len: number,
  width: number,
  variant: BambooVariant,
  angle = 0,
): void {
  const main =
    variant === 'green'
      ? PALETTE.green
      : variant === 'goldRed'
        ? PALETTE.akaRed
        : PALETTE.red;
  const dark =
    variant === 'green'
      ? PALETTE.greenDark
      : variant === 'goldRed'
        ? PALETTE.akaDark
        : PALETTE.redDark;

  const halfL = len * 0.5;
  const halfW = width * 0.5;
  const capW = halfW * 1.12;
  const waistW = halfW * 0.82;
  const nodeW = halfW * 1.18;

  ctx.save();
  ctx.translate(cx, cy);
  if (angle !== 0) ctx.rotate(angle);

  // Sculpted bamboo silhouette with rounded flared ends and pinched waist.
  ctx.beginPath();
  ctx.moveTo(0, -halfL);
  ctx.quadraticCurveTo(capW, -halfL, capW, -halfL + halfW * 1.15);
  ctx.quadraticCurveTo(waistW, -halfL * 0.3, nodeW, 0);
  ctx.quadraticCurveTo(waistW, halfL * 0.3, capW, halfL - halfW * 1.15);
  ctx.quadraticCurveTo(capW, halfL, 0, halfL);
  ctx.quadraticCurveTo(-capW, halfL, -capW, halfL - halfW * 1.15);
  ctx.quadraticCurveTo(-waistW, halfL * 0.3, -nodeW, 0);
  ctx.quadraticCurveTo(-waistW, -halfL * 0.3, -capW, -halfL + halfW * 1.15);
  ctx.quadraticCurveTo(-capW, -halfL, 0, -halfL);
  ctx.closePath();

  ctx.fillStyle = main;
  ctx.fill();
  ctx.strokeStyle = dark;
  ctx.lineWidth = 1.05;
  ctx.stroke();

  // Crisp vertical ivory engraving grooves on top and bottom halves.
  const grooveW = Math.max(1.4, width * 0.19);
  const grooveTopStart = -halfL + Math.max(3.2, len * 0.14);
  const grooveTopEnd = -Math.max(2.6, len * 0.10);
  const grooveBotStart = Math.max(2.6, len * 0.10);
  const grooveBotEnd = halfL - Math.max(3.2, len * 0.14);

  ctx.strokeStyle = PALETTE.ivoryTop;
  ctx.lineCap = 'round';
  ctx.lineWidth = grooveW;

  ctx.beginPath();
  ctx.moveTo(0, grooveTopStart);
  ctx.lineTo(0, grooveTopEnd);
  ctx.moveTo(0, grooveBotStart);
  ctx.lineTo(0, grooveBotEnd);
  ctx.stroke();

  // Center bamboo node ring (golden band on 0s, crisp ivory notch on standard stalks).
  ctx.beginPath();
  ctx.moveTo(-nodeW * 0.84, 0);
  ctx.lineTo(nodeW * 0.84, 0);
  ctx.strokeStyle = variant === 'goldRed' ? PALETTE.goldBright : PALETTE.ivoryTop;
  ctx.lineWidth = Math.max(1.5, len * 0.065);
  ctx.stroke();

  ctx.restore();
}

function drawOneSouBird(ctx: CanvasRenderingContext2D): void {
  ctx.save();

  // 1. Ornate 5-feather peacock tail cascading downward.
  const tailFeathers: readonly { x: number; y: number; ctrlX: number; ctrlY: number }[] = [
    { x: 20, y: 90, ctrlX: 24, ctrlY: 75 },
    { x: 29.5, y: 95.5, ctrlX: 32, ctrlY: 79 },
    { x: 40, y: 97.5, ctrlX: 40, ctrlY: 81 },
    { x: 50.5, y: 95.5, ctrlX: 48, ctrlY: 79 },
    { x: 60, y: 90, ctrlX: 56, ctrlY: 75 },
  ];

  for (const f of tailFeathers) {
    ctx.beginPath();
    ctx.moveTo(41, 63);
    ctx.quadraticCurveTo(f.ctrlX, f.ctrlY, f.x, f.y);
    ctx.lineCap = 'round';
    ctx.strokeStyle = PALETTE.greenDark;
    ctx.lineWidth = 6.8;
    ctx.stroke();

    ctx.strokeStyle = PALETTE.green;
    ctx.lineWidth = 4.6;
    ctx.stroke();

    ctx.strokeStyle = PALETTE.greenLight;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Feather tip medallion (emerald halo + crimson eye + golden sparkle).
    ctx.beginPath();
    ctx.arc(f.x, f.y, 4.3, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.green;
    ctx.fill();
    ctx.strokeStyle = PALETTE.greenDark;
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(f.x, f.y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.red;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(f.x, f.y, 1.15, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.goldBright;
    ctx.fill();
  }

  // 2. Delicate crimson-gold feet/perch strokes beneath body.
  ctx.strokeStyle = PALETTE.red;
  ctx.lineWidth = 2.0;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(32, 68);
  ctx.lineTo(25, 75);
  ctx.moveTo(36, 69);
  ctx.lineTo(31, 77);
  ctx.stroke();

  // 3. Emerald torso and arched neck.
  ctx.beginPath();
  ctx.moveTo(39, 24);
  ctx.bezierCurveTo(49, 25, 51, 35, 48, 43);
  ctx.bezierCurveTo(59, 48, 60, 66, 44, 71);
  ctx.bezierCurveTo(30, 74, 24, 62, 28, 50);
  ctx.bezierCurveTo(31, 42, 33, 38, 32, 32);
  ctx.bezierCurveTo(31.5, 27, 34, 24, 39, 24);
  ctx.closePath();
  ctx.fillStyle = PALETTE.green;
  ctx.fill();
  ctx.strokeStyle = PALETTE.greenDark;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // 4. Warm crimson breast plumage on front chest.
  ctx.beginPath();
  ctx.moveTo(32.5, 44.5);
  ctx.bezierCurveTo(27.5, 52, 28.5, 65, 39.5, 68.5);
  ctx.bezierCurveTo(36, 61, 36.5, 52, 39.5, 46);
  ctx.closePath();
  ctx.fillStyle = PALETTE.red;
  ctx.fill();

  // Golden feather accents on breast.
  ctx.strokeStyle = PALETTE.goldBright;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.arc(35.5, 55, 4.2, Math.PI * 0.78, Math.PI * 1.28);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(37.5, 61, 4.0, Math.PI * 0.78, Math.PI * 1.25);
  ctx.stroke();

  // 5. Layered folded wing on right side with crisp ivory feather ribs.
  ctx.beginPath();
  ctx.moveTo(41, 45.5);
  ctx.bezierCurveTo(54, 44, 58, 56, 51, 66.5);
  ctx.bezierCurveTo(43, 66, 39, 57, 41, 45.5);
  ctx.closePath();
  ctx.fillStyle = '#188f4d';
  ctx.fill();
  ctx.strokeStyle = PALETTE.greenDark;
  ctx.lineWidth = 1.15;
  ctx.stroke();

  ctx.strokeStyle = PALETTE.ivoryTop;
  ctx.lineWidth = 1.35;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(43.5, 49.5);
  ctx.quadraticCurveTo(51, 50.5, 52.5, 56);
  ctx.moveTo(43, 54.5);
  ctx.quadraticCurveTo(49.5, 56, 50.5, 61.5);
  ctx.moveTo(43, 59.5);
  ctx.quadraticCurveTo(47, 61, 48, 64.5);
  ctx.stroke();

  // 6. Three-plume crown crest atop head.
  const crestTips: readonly { x: number; y: number }[] = [
    { x: 44.5, y: 18 },
    { x: 49.5, y: 20.5 },
    { x: 52.5, y: 25 },
  ];
  for (const tip of crestTips) {
    ctx.beginPath();
    ctx.moveTo(42.5, 26);
    ctx.lineTo(tip.x, tip.y);
    ctx.strokeStyle = PALETTE.greenDark;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(tip.x, tip.y, 2.1, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.red;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, 0.85, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.goldBright;
    ctx.fill();
  }

  // 7. Golden beak pointing left.
  ctx.beginPath();
  ctx.moveTo(32.5, 29);
  ctx.lineTo(21.5, 32.5);
  ctx.lineTo(32.5, 34.5);
  ctx.closePath();
  ctx.fillStyle = PALETTE.gold;
  ctx.fill();
  ctx.strokeStyle = PALETTE.goldDark;
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // 8. Bright alert eye.
  ctx.beginPath();
  ctx.arc(37.2, 30.2, 2.7, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(36.8, 30.2, 1.45, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.ink;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(36.3, 29.5, 0.55, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.restore();
}

function drawSouzu(ctx: CanvasRenderingContext2D, rank: number, red: boolean): void {
  switch (rank) {
    case 1:
      drawOneSouBird(ctx);
      return;
    case 2:
      drawBambooStalk(ctx, 40, 38.5, 34, 10.5, 'green');
      drawBambooStalk(ctx, 40, 80.5, 34, 10.5, 'green');
      return;
    case 3:
      drawBambooStalk(ctx, 40, 38, 33, 10, 'green');
      drawBambooStalk(ctx, 25.5, 80.5, 33, 10, 'green');
      drawBambooStalk(ctx, 54.5, 80.5, 33, 10, 'green');
      return;
    case 4:
      drawBambooStalk(ctx, 25.5, 38.5, 33, 10, 'green');
      drawBambooStalk(ctx, 54.5, 38.5, 33, 10, 'green');
      drawBambooStalk(ctx, 25.5, 80.5, 33, 10, 'green');
      drawBambooStalk(ctx, 54.5, 80.5, 33, 10, 'green');
      return;
    case 5: {
      const corner: BambooVariant = red ? 'goldRed' : 'green';
      const center: BambooVariant = red ? 'goldRed' : 'red';
      drawBambooStalk(ctx, 21, 38.5, 33, 9.5, corner);
      drawBambooStalk(ctx, 59, 38.5, 33, 9.5, corner);
      drawBambooStalk(ctx, 40, 59.5, 34, 9.8, center);
      drawBambooStalk(ctx, 21, 80.5, 33, 9.5, corner);
      drawBambooStalk(ctx, 59, 80.5, 33, 9.5, corner);
      if (red) {
        drawAkaGem(ctx, 66, 20.5, 2.8);
      }
      return;
    }
    case 6: {
      const xs = [21, 40, 59];
      for (const bx of xs) {
        drawBambooStalk(ctx, bx, 38.5, 33, 9.5, 'green');
        drawBambooStalk(ctx, bx, 80.5, 33, 9.5, 'green');
      }
      return;
    }
    case 7: {
      drawBambooStalk(ctx, 40, 29.5, 22.5, 8.8, 'red');
      const xs = [21, 40, 59];
      for (const bx of xs) {
        drawBambooStalk(ctx, bx, 59.5, 23, 8.8, 'green');
        drawBambooStalk(ctx, bx, 88.5, 23, 8.8, 'green');
      }
      return;
    }
    case 8: {
      // Classic M/W 8-sou pattern: 2 pairs of vertical outer stalks + 4 angled inner stalks.
      drawBambooStalk(ctx, 17.5, 38.5, 32, 8.2, 'green', 0);
      drawBambooStalk(ctx, 62.5, 38.5, 32, 8.2, 'green', 0);
      drawBambooStalk(ctx, 32.5, 38.5, 30, 8.0, 'green', 0.32);
      drawBambooStalk(ctx, 47.5, 38.5, 30, 8.0, 'green', -0.32);

      drawBambooStalk(ctx, 17.5, 80.5, 32, 8.2, 'green', 0);
      drawBambooStalk(ctx, 62.5, 80.5, 32, 8.2, 'green', 0);
      drawBambooStalk(ctx, 32.5, 80.5, 30, 8.0, 'green', -0.32);
      drawBambooStalk(ctx, 47.5, 80.5, 30, 8.0, 'green', 0.32);
      return;
    }
    case 9: {
      const cols: readonly { x: number; variant: BambooVariant }[] = [
        { x: 20.5, variant: 'green' },
        { x: 40, variant: 'red' },
        { x: 59.5, variant: 'green' },
      ];
      const ys = [29.5, 59.5, 89.5];
      for (const by of ys) {
        for (const col of cols) {
          drawBambooStalk(ctx, col.x, by, 23, 8.8, col.variant);
        }
      }
      return;
    }
  }
}

function drawHaku(ctx: CanvasRenderingContext2D): void {
  const x = 14.5;
  const y = 24;
  const w = 51;
  const h = 71;

  ctx.save();

  // Soft recessed center tint.
  roundedRectPath(ctx, x, y, w, h, 4.5);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
  ctx.fill();

  // Primary jade-blue outer frame.
  ctx.strokeStyle = PALETTE.hakuBlue;
  ctx.lineWidth = 2.8;
  ctx.stroke();

  // Secondary inner hairline frame.
  roundedRectPath(ctx, x + 4.5, y + 4.5, w - 9, h - 9, 2.5);
  ctx.strokeStyle = PALETTE.hakuInner;
  ctx.lineWidth = 1.35;
  ctx.stroke();

  // Traditional stepped corner ticks inside all 4 corners.
  const tick = 8.5;
  const inX0 = x + 4.5;
  const inY0 = y + 4.5;
  const inX1 = x + w - 4.5;
  const inY1 = y + h - 4.5;

  ctx.strokeStyle = PALETTE.hakuBlue;
  ctx.lineWidth = 2.1;
  ctx.lineCap = 'square';
  ctx.beginPath();
  // Top-left double bracket.
  ctx.moveTo(inX0 + tick, inY0);
  ctx.lineTo(inX0 + tick, inY0 + 4.2);
  ctx.lineTo(inX0 + 4.2, inY0 + 4.2);
  ctx.lineTo(inX0 + 4.2, inY0 + tick);
  ctx.lineTo(inX0, inY0 + tick);
  // Top-right double bracket.
  ctx.moveTo(inX1 - tick, inY0);
  ctx.lineTo(inX1 - tick, inY0 + 4.2);
  ctx.lineTo(inX1 - 4.2, inY0 + 4.2);
  ctx.lineTo(inX1 - 4.2, inY0 + tick);
  ctx.lineTo(inX1, inY0 + tick);
  // Bottom-left double bracket.
  ctx.moveTo(inX0 + tick, inY1);
  ctx.lineTo(inX0 + tick, inY1 - 4.2);
  ctx.lineTo(inX0 + 4.2, inY1 - 4.2);
  ctx.lineTo(inX0 + 4.2, inY1 - tick);
  ctx.lineTo(inX0, inY1 - tick);
  // Bottom-right double bracket.
  ctx.moveTo(inX1 - tick, inY1);
  ctx.lineTo(inX1 - tick, inY1 - 4.2);
  ctx.lineTo(inX1 - 4.2, inY1 - 4.2);
  ctx.lineTo(inX1 - 4.2, inY1 - tick);
  ctx.lineTo(inX1, inY1 - tick);
  ctx.stroke();

  ctx.restore();
}

function drawHonor(ctx: CanvasRenderingContext2D, type: TileType): void {
  if (type >= 27 && type <= 30) {
    drawKanji(ctx, WIND_KANJI[type - 27], 40, 60.5, 54, PALETTE.windInk, 1.5);
    return;
  }
  if (type === 31) {
    drawHaku(ctx);
    return;
  }
  if (type === 32) {
    drawKanji(ctx, '發', 40, 60.5, 54, PALETTE.green, 1.5);
    return;
  }
  if (type === 33) {
    drawKanji(ctx, '中', 40, 60.5, 56, PALETTE.red, 1.55);
  }
}

function drawTileFace(ctx: CanvasRenderingContext2D, type: TileType, red: boolean): void {
  drawFaceUpBase(ctx);
  if (type < 9) {
    drawManzu(ctx, type + 1, red);
  } else if (type < 18) {
    drawPinzu(ctx, type - 9 + 1, red);
  } else if (type < 27) {
    drawSouzu(ctx, type - 18 + 1, red);
  } else {
    drawHonor(ctx, type);
  }
}

function drawCell(
  ctx: CanvasRenderingContext2D,
  cellIndex: number,
  paint: (cellCtx: CanvasRenderingContext2D) => void,
): void {
  const col = cellIndex % ATLAS_COLS;
  const row = Math.floor(cellIndex / ATLAS_COLS);
  ctx.save();
  ctx.translate(col * TILE_W * ATLAS_SCALE, row * TILE_H * ATLAS_SCALE);
  ctx.scale(ATLAS_SCALE, ATLAS_SCALE);
  ctx.beginPath();
  ctx.rect(0, 0, TILE_W, TILE_H);
  ctx.clip();
  paint(ctx);
  ctx.restore();
}

function createCellTexture(source: CanvasSource, cellIndex: number, label: string): Texture {
  const col = cellIndex % ATLAS_COLS;
  const row = Math.floor(cellIndex / ATLAS_COLS);
  return new Texture({
    source,
    frame: new Rectangle(col * TILE_W, row * TILE_H, TILE_W, TILE_H),
    label,
  });
}

export function createMahjongTileAtlas(): MahjongTileAtlas {
  const source = new CanvasSource({
    width: ATLAS_COLS * TILE_W,
    height: ATLAS_ROWS * TILE_H,
    resolution: ATLAS_SCALE,
    transparent: true,
    scaleMode: 'linear',
    autoGenerateMipmaps: true,
    label: 'mahjong-tile-atlas',
  });

  const ctx = source.context2D;
  ctx.clearRect(0, 0, source.pixelWidth, source.pixelHeight);

  for (let type = 0; type < 34; type++) {
    drawCell(ctx, type, (cellCtx) => drawTileFace(cellCtx, type, false));
  }
  drawCell(ctx, INDEX_RED_5M, (cellCtx) => drawTileFace(cellCtx, 4, true));
  drawCell(ctx, INDEX_RED_5P, (cellCtx) => drawTileFace(cellCtx, 13, true));
  drawCell(ctx, INDEX_RED_5S, (cellCtx) => drawTileFace(cellCtx, 22, true));
  drawCell(ctx, INDEX_BACK, (cellCtx) => drawTileBack(cellCtx));

  source.update();

  const faceTextures: Texture[] = new Array(34);
  for (let type = 0; type < 34; type++) {
    faceTextures[type] = createCellTexture(source, type, `mahjong-tile-${type}`);
  }
  const red5mTexture = createCellTexture(source, INDEX_RED_5M, 'mahjong-tile-0m');
  const red5pTexture = createCellTexture(source, INDEX_RED_5P, 'mahjong-tile-0p');
  const red5sTexture = createCellTexture(source, INDEX_RED_5S, 'mahjong-tile-0s');
  const backTexture = createCellTexture(source, INDEX_BACK, 'mahjong-tile-back');

  const allTextures: readonly Texture[] = [
    ...faceTextures,
    red5mTexture,
    red5pTexture,
    red5sTexture,
    backTexture,
  ];

  let disposed = false;

  return {
    tileWidth: TILE_W,
    tileHeight: TILE_H,
    backTexture,
    textureFor(type: TileType, red?: boolean): Texture {
      if (red) {
        if (type === 4) return red5mTexture;
        if (type === 13) return red5pTexture;
        if (type === 22) return red5sTexture;
      }
      if (type >= 0 && type < faceTextures.length) {
        return faceTextures[type];
      }
      return backTexture;
    },
    dispose(): void {
      if (disposed) return;
      disposed = true;
      for (const tex of allTextures) {
        tex.destroy(false);
      }
      const canvas = source.resource as HTMLCanvasElement | null;
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
      source.destroy();
    },
  };
}

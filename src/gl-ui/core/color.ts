/*
 * Ported from pixi.js 8.23.0:
 *   lib/scene/container/utils/multiplyHexColors.mjs, lib/scene/container/utils/multiplyColors.mjs,
 *   lib/scene/container/container-mixins/getGlobalMixin.mjs (bgr2rgb)
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Color packing used everywhere in gl-ui (same as pixi.js):
 *   - "BGR"  : 0xBBGGRR, the layout of Container.localColor / groupColor.
 *   - "ABGR" : 0xAABBGGRR as an unsigned 32-bit number, straight (not premultiplied) alpha.
 *              Written into a Uint32Array on a little-endian machine its bytes are R,G,B,A, so a
 *              normalized UNSIGNED_BYTE vec4 attribute reads (r, g, b, a). The shader premultiplies.
 */

export const WHITE_BGR = 0xffffff

/** Swaps the R and B channels (RGB <-> BGR). */
export function bgr2rgb(color: number): number {
  return ((color & 255) << 16) + (color & 65280) + (color >> 16 & 255)
}

export function multiplyHexColors(color1: number, color2: number): number {
  if (color1 === 0xffffff || !color2) return color2
  if (color2 === 0xffffff || !color1) return color1
  const r1 = color1 >> 16 & 255
  const g1 = color1 >> 8 & 255
  const b1 = color1 & 255
  const r2 = color2 >> 16 & 255
  const g2 = color2 >> 8 & 255
  const b2 = color2 & 255
  const r = r1 * r2 / 255 | 0
  const g = g1 * g2 / 255 | 0
  const b = b1 * b2 / 255 | 0
  return (r << 16) + (g << 8) + b
}

export function multiplyColors(localBGRColor: number, parentBGRColor: number): number {
  if (localBGRColor === WHITE_BGR) return parentBGRColor
  if (parentBGRColor === WHITE_BGR) return localBGRColor
  return multiplyHexColors(localBGRColor, parentBGRColor)
}

/**
 * Packs BGR + alpha (0..1) into ABGR exactly like pixi.js:
 * `bgr + ((alpha * 255 | 0) << 24)`. The result may be negative for alpha >= 128/255 because of `<<`;
 * writing it into a Uint32Array stores the intended bit pattern. Compare with `>>> 0` if needed.
 */
export function packColorAlpha(bgr: number, alpha: number): number {
  return bgr + ((alpha * 255 | 0) << 24)
}

/*
 * Ported from pixi.js 8.23.0: lib/scene/text/canvas/utils/fontStringFromTextStyle.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 */

const genericFontFamilies = [
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
]

/** CSS font string for a style. Like pixi.js, an array fontFamily is quoted in place. */
export function fontStringFromTextStyle(style: any): string {
  const fontSizeString = typeof style.fontSize === 'number' ? `${style.fontSize}px` : style.fontSize
  let fontFamilies = style.fontFamily
  if (!Array.isArray(style.fontFamily)) fontFamilies = style.fontFamily.split(',')
  for (let i = fontFamilies.length - 1; i >= 0; i--) {
    let fontFamily = fontFamilies[i].trim()
    if (!/([\"\'])[^\'\"]+\1/.test(fontFamily) && !genericFontFamilies.includes(fontFamily)) {
      fontFamily = `"${fontFamily}"`
    }
    fontFamilies[i] = fontFamily
  }
  return `${style.fontStyle} ${style.fontVariant} ${style.fontWeight} ${fontSizeString} ${fontFamilies.join(',')}`
}

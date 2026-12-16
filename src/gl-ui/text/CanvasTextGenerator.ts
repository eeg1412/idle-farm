/*
 * Ported from pixi.js 8.23.0: lib/scene/text/canvas/CanvasTextGenerator.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * Draws a text into a pooled canvas exactly like pixi.js: scale by resolution, stroke then fill per
 * line, alignment offsets, padding, justify word spacing and manual letter spacing.
 * Not ported (no live style uses them): the drop-shadow pass, tagged text runs and `trim`.
 */
import { Rectangle } from '../core/math.ts'
import { CanvasPool } from './CanvasPool.ts'
import type { CanvasAndContext } from './CanvasPool.ts'
import { CanvasTextMetrics } from './CanvasTextMetrics.ts'
import { fontStringFromTextStyle } from './fontStringFromTextStyle.ts'
import { getCanvasFillStyle } from './fillStyle.ts'
import type { TextStyle } from './TextStyle.ts'

const tempRect = new Rectangle()

function countSpaces(text: string): number {
  let count = 0
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) === 32) count++
  }
  return count
}

export class CanvasTextGeneratorClass {
  /**
   * Measures and draws `text`; returns the pooled canvas and the drawn pixel frame (0, 0, width, height).
   * The frame rectangle is shared and overwritten by the next call.
   */
  getCanvasAndContext(options: { text: string, style: TextStyle, resolution?: number }): { canvasAndContext: CanvasAndContext, frame: Rectangle } {
    const { text, style, resolution = 1 } = options
    const padding = style._getFinalPadding()
    const measured = CanvasTextMetrics.measureText(text || ' ', style)
    const width = Math.ceil(Math.ceil(Math.max(1, measured.width) + padding * 2) * resolution)
    const height = Math.ceil(Math.ceil(Math.max(1, measured.height) + padding * 2) * resolution)
    const canvasAndContext = CanvasPool.getOptimalCanvasAndContext(width, height)
    this._renderTextToCanvas(style, padding, resolution, canvasAndContext, measured)
    const frame = tempRect.set(0, 0, width, height)
    return { canvasAndContext, frame }
  }

  returnCanvasAndContext(canvasAndContext: CanvasAndContext) {
    CanvasPool.returnCanvasAndContext(canvasAndContext)
  }

  _renderTextToCanvas(style: TextStyle, padding: number, resolution: number, canvasAndContext: CanvasAndContext,
    measured: CanvasTextMetrics) {
    const { context } = canvasAndContext
    const font = fontStringFromTextStyle(style)
    const lines = measured.lines
    const lineHeight = measured.lineHeight
    const lineWidths = measured.lineWidths
    const maxLineWidth = measured.maxLineWidth
    const fontProperties = measured.fontProperties
    context.resetTransform()
    context.scale(resolution, resolution)
    context.textBaseline = style.textBaseline
    if (style._stroke?.width) {
      const strokeStyle = style._stroke
      context.lineWidth = strokeStyle.width
      context.miterLimit = strokeStyle.miterLimit
      context.lineJoin = strokeStyle.join
      context.lineCap = strokeStyle.cap
    }
    context.font = font
    let linePositionX: number
    let linePositionY: number
    const strokeWidth = style._stroke?.width ?? 0
    const halfStroke = strokeWidth / 2
    let linePositionYShift = (lineHeight - fontProperties.fontSize) / 2
    if (lineHeight - fontProperties.fontSize < 0) linePositionYShift = 0
    // pixi.js runs a drop-shadow pass first when style.dropShadow is set; gl-ui draws only the text pass.
    const dsOffsetText = 0
    const gradientBounds = style._gradientBounds
    const gradientOffset = style._gradientOffset
    if (gradientBounds) {
      const gradientMetrics = {
        width: gradientBounds.width,
        height: gradientBounds.height,
        lineHeight: gradientBounds.height,
        lines: measured.lines,
      }
      this._setFillAndStrokeStyles(context, style, gradientMetrics, padding, halfStroke,
        gradientOffset?.x ?? 0, gradientOffset?.y ?? 0)
    } else if (gradientOffset) {
      this._setFillAndStrokeStyles(context, style, measured, padding, halfStroke, gradientOffset.x, gradientOffset.y)
    } else {
      this._setFillAndStrokeStyles(context, style, measured, padding, halfStroke)
    }
    context.shadowColor = 'rgba(0,0,0,0)'
    for (let j = 0; j < lines.length; j++) {
      linePositionX = halfStroke
      linePositionY = halfStroke + j * lineHeight + fontProperties.ascent + linePositionYShift
      linePositionX += this._getAlignmentOffset(lineWidths[j], maxLineWidth, style.align)
      let wordSpacing = 0
      if (style.align === 'justify' && style.wordWrap && j < lines.length - 1) {
        const spaces = countSpaces(lines[j])
        if (spaces > 0) wordSpacing = (maxLineWidth - lineWidths[j]) / spaces
      }
      if (style._stroke?.width) {
        this._drawLetterSpacing(lines[j], style, canvasAndContext, linePositionX + padding,
          linePositionY + padding - dsOffsetText, true, wordSpacing)
      }
      if (style._fill !== undefined) {
        this._drawLetterSpacing(lines[j], style, canvasAndContext, linePositionX + padding,
          linePositionY + padding - dsOffsetText, false, wordSpacing)
      }
    }
  }

  _setFillAndStrokeStyles(context: any, style: TextStyle, metrics: any, padding: number, halfStroke: number,
    offsetX = 0, offsetY = 0) {
    context.fillStyle = style._fill ? getCanvasFillStyle(style._fill, context, metrics, padding * 2, offsetX, offsetY) : null
    if (style._stroke?.width) {
      const strokePadding = halfStroke + padding * 2
      context.strokeStyle = getCanvasFillStyle(style._stroke, context, metrics, strokePadding, offsetX, offsetY)
    }
  }

  _getAlignmentOffset(lineWidth: number, alignWidth: number, align: string): number {
    if (align === 'right') return alignWidth - lineWidth
    if (align === 'center') return (alignWidth - lineWidth) / 2
    return 0
  }

  _drawLetterSpacing(text: string, style: TextStyle, canvasAndContext: CanvasAndContext, x: number, y: number,
    isStroke = false, wordSpacing = 0) {
    const { context } = canvasAndContext
    const letterSpacing = style.letterSpacing
    let useExperimentalLetterSpacing = false
    if (CanvasTextMetrics.experimentalLetterSpacingSupported) {
      if (CanvasTextMetrics.experimentalLetterSpacing) {
        context.letterSpacing = `${letterSpacing}px`
        context.textLetterSpacing = `${letterSpacing}px`
        useExperimentalLetterSpacing = true
      } else {
        context.letterSpacing = '0px'
        context.textLetterSpacing = '0px'
      }
    }
    if ((letterSpacing === 0 || useExperimentalLetterSpacing) && wordSpacing === 0) {
      if (isStroke) context.strokeText(text, x, y)
      else context.fillText(text, x, y)
      return
    }
    if (wordSpacing !== 0 && (letterSpacing === 0 || useExperimentalLetterSpacing)) {
      const words = text.split(' ')
      let currentPosition2 = x
      const spaceWidth = context.measureText(' ').width
      for (let i = 0; i < words.length; i++) {
        if (isStroke) context.strokeText(words[i], currentPosition2, y)
        else context.fillText(words[i], currentPosition2, y)
        currentPosition2 += context.measureText(words[i]).width + spaceWidth + wordSpacing
      }
      return
    }
    let currentPosition = x
    const stringArray = CanvasTextMetrics.graphemeSegmenter(text)
    let previousWidth = context.measureText(text).width
    let currentWidth = 0
    for (let i = 0; i < stringArray.length; ++i) {
      const currentChar = stringArray[i]
      if (isStroke) context.strokeText(currentChar, currentPosition, y)
      else context.fillText(currentChar, currentPosition, y)
      let textStr = ''
      for (let j = i + 1; j < stringArray.length; ++j) textStr += stringArray[j]
      currentWidth = context.measureText(textStr).width
      currentPosition += previousWidth - currentWidth + letterSpacing
      if (currentChar === ' ') currentPosition += wordSpacing
      previousWidth = currentWidth
    }
  }
}

export const CanvasTextGenerator = new CanvasTextGeneratorClass()

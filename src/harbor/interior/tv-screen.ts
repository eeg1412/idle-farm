import * as T from 'three'

const { PI, floor, max, min, sin, cos } = Math
const TAU = PI * 2

type Ink = CanvasRenderingContext2D

type Still = {
  // Main colour of the picture, cast on the floor in front of the set.
  readonly glow: number
  readonly draw: (g: Ink) => void
}

type TvProgram = { readonly id: string; readonly stills: readonly [Still, Still] }

export type TvPlacement = {
  // Centre and size of the picture in furniture coordinates. It faces +Z.
  readonly x: number
  readonly y: number
  readonly z: number
  readonly w: number
  readonly h: number
  // Light on the floor: distance of its centre, then width and depth.
  readonly glowZ: number
  readonly glowW: number
  readonly glowD: number
}

// Keep in step with the black panels in furniture-part2.ts. The picture hangs in front of their glints.
export const TV_SCREENS: Readonly<Record<string, TvPlacement>> = Object.freeze({
  ltMinimalTv: { x: 0, y: 2.01, z: -0.225, w: 2.98, h: 1.14, glowZ: 1.8, glowW: 4.4, glowD: 2.8 },
  ltFireplaceTv: { x: 0, y: 2.38, z: -0.37, w: 2.84, h: 1.06, glowZ: 1.95, glowW: 4.8, glowD: 2.8 },
})

export type TvScreen = {
  readonly root: T.Group
  // `power` runs 0–1, `program` 0–5. Call every frame while the set is on.
  show(power: number, program: number, timeSec: number): void
  off(): void
  dispose(): void
}

// =============================================================================
// Drawing helpers
// =============================================================================

const W = 512
const H = 192

function wash(g: Ink, top: string, bottom: string, from = 0, to = H): void {
  const fill = g.createLinearGradient(0, from, 0, to)
  fill.addColorStop(0, top)
  fill.addColorStop(1, bottom)
  g.fillStyle = fill
  g.fillRect(0, from, W, to - from)
}

// `color` is #rrggbb: it fades to its own transparent tone, not to black.
function halo(g: Ink, x: number, y: number, r: number, color: string, alpha: number): void {
  const fill = g.createRadialGradient(x, y, 0, x, y, r)
  fill.addColorStop(0, color)
  fill.addColorStop(1, `${color}00`)
  g.globalAlpha = alpha
  g.fillStyle = fill
  g.fillRect(x - r, y - r, r * 2, r * 2)
  g.globalAlpha = 1
}

function oval(g: Ink, x: number, y: number, rx: number, ry: number, color: string, turn = 0): void {
  g.fillStyle = color
  g.beginPath()
  g.ellipse(x, y, rx, ry, turn, 0, TAU)
  g.fill()
}

function poly(g: Ink, color: string, ...points: number[]): void {
  g.fillStyle = color
  g.beginPath()
  g.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1])
  g.closePath()
  g.fill()
}

function stroke(g: Ink, color: string, width: number, ...points: number[]): void {
  g.strokeStyle = color
  g.lineWidth = width
  g.lineCap = g.lineJoin = 'round'
  g.beginPath()
  g.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1])
  g.stroke()
}

function block(g: Ink, color: string, x: number, y: number, w: number, h: number): void {
  g.fillStyle = color
  g.fillRect(x, y, w, h)
}

// Repeatable scatter in 0–1.
function scatter(i: number, salt: number): number {
  const v = sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return v - floor(v)
}

function at(g: Ink, x: number, y: number, size: number, turn: number, draw: () => void): void {
  g.save()
  g.translate(x, y)
  g.rotate(turn)
  g.scale(size, size)
  draw()
  g.restore()
}

function cloud(g: Ink, x: number, y: number, s: number, color: string): void {
  oval(g, x, y, 26 * s, 12 * s, color)
  oval(g, x - 20 * s, y + 4 * s, 17 * s, 9 * s, color)
  oval(g, x + 21 * s, y + 3 * s, 19 * s, 10 * s, color)
  oval(g, x + 4 * s, y - 8 * s, 15 * s, 11 * s, color)
}

// =============================================================================
// Shared characters
// =============================================================================

// Looks to the right. The origin lies between the feet.
function fox(g: Ink, x: number, y: number, size: number, running: boolean): void {
  at(g, x, y, size, 0, () => {
    const coat = '#ef6a26', dark = '#6b2c18', white = '#fff4e2'
    oval(g, -47, -34, 26, 11, coat, running ? 0.25 : -0.7)
    oval(g, -66, running ? -39 : -20, 11, 7, white, running ? 0.25 : -0.7)
    if (running) {
      stroke(g, dark, 9, -20, -20, -38, -6)
      stroke(g, dark, 9, 18, -20, 40, -8)
      stroke(g, coat, 10, -14, -22, -24, -4)
      stroke(g, coat, 10, 14, -22, 26, -3)
      oval(g, 0, -28, 32, 16, coat)
      oval(g, 6, -21, 20, 8, white)
    } else {
      oval(g, -6, -24, 22, 25, coat)
      oval(g, 2, -20, 12, 18, white)
      stroke(g, dark, 9, -8, -4, 10, -4)
    }
    const hx = running ? 34 : 4, hy = running ? -48 : -60
    poly(g, coat, hx - 20, hy - 6, hx - 15, hy - 34, hx + 1, hy - 14)
    poly(g, coat, hx + 4, hy - 14, hx + 18, hy - 33, hx + 20, hy - 5)
    poly(g, dark, hx - 15, hy - 16, hx - 13, hy - 27, hx - 5, hy - 16)
    oval(g, hx, hy, 22, 18, coat)
    oval(g, hx + 12, hy + 7, 14, 8, white)
    oval(g, hx + 26, hy + 3, 4, 3.5, dark)
    oval(g, hx + 8, hy - 3, 3.4, 4.4, dark)
    stroke(g, '#ffd23a', 9, hx - 20, hy + 17, hx - 2, hy + 21, hx + 12, hy + 18)
    stroke(g, '#f2b41f', 8, hx - 20, hy + 18, hx - (running ? 44 : 26), hy + (running ? 10 : 36))
  })
}

function bird(g: Ink, x: number, y: number, r: number, facing: 1 | -1): void {
  oval(g, x - facing * r * 1.1, y + r * 0.1, r * 0.5, r * 0.26, '#1b67c9', facing * 0.4)
  oval(g, x, y, r, r * 0.95, '#2f8df0')
  oval(g, x + facing * r * 0.2, y + r * 0.35, r * 0.62, r * 0.52, '#c9ecff')
  oval(g, x - facing * r * 0.35, y + r * 0.05, r * 0.5, r * 0.3, '#1b67c9', facing * -0.5)
  poly(
    g, '#ffb31e', x + facing * r * 0.85, y - r * 0.35, x + facing * r * 1.45, y - r * 0.1, x + facing * r * 0.85, y + r * 0.12,
  )
  oval(g, x + facing * r * 0.45, y - r * 0.32, r * 0.2, r * 0.24, '#ffffff')
  oval(g, x + facing * r * 0.5, y - r * 0.3, r * 0.1, r * 0.14, '#14203a')
}

function ball(g: Ink, x: number, y: number, r: number): void {
  oval(g, x, y, r, r, '#ffffff')
  oval(g, x, y, r * 0.36, r * 0.36, '#1d2636')
  for (let i = 0; i < 5; i++) {
    const a = (i * TAU) / 5 - PI / 2
    oval(g, x + cos(a) * r * 0.82, y + sin(a) * r * 0.82, r * 0.19, r * 0.19, '#1d2636')
  }
}

function goal(g: Ink, x: number, y: number, w: number, h: number): void {
  g.globalAlpha = 0.45
  for (let i = 1; i * 13 < w; i++) stroke(g, '#ffffff', 1.4, x + i * 13, y, x + i * 13, y + h)
  for (let i = 1; i * 13 < h; i++) stroke(g, '#ffffff', 1.4, x, y + i * 13, x + w, y + i * 13)
  g.globalAlpha = 1
  stroke(g, '#ffffff', 7, x, y + h, x, y, x + w, y, x + w, y + h)
}

function stand(g: Ink, bottom: number): void {
  wash(g, '#1f2c5c', '#35508e', 0, bottom)
  const coats = ['#ff7a5c', '#ffd24a', '#6fd3ff', '#f4f0ff', '#8be07c', '#c48bff']
  for (let i = 0; i < 230; i++) {
    g.globalAlpha = 0.5
    oval(g, scatter(i, 1) * W, 20 + scatter(i, 2) * (bottom - 26), 5, 5, coats[i % coats.length])
  }
  g.globalAlpha = 1
}

// =============================================================================
// Stills
// =============================================================================

function whale(g: Ink): void {
  wash(g, '#46d8e6', '#0b5fa8')
  g.globalAlpha = 0.2
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 86
    poly(g, '#eaffff', x, 0, x + 26, 0, x - 40 + i * 6, H, x - 96 + i * 6, H)
  }
  g.globalAlpha = 1
  // Tail, then the body with its head on the right.
  poly(g, '#1c4f9e', 128, 96, 66, 50, 74, 90, 48, 124, 104, 118, 146, 112)
  g.fillStyle = '#2465bd'
  g.beginPath()
  g.moveTo(108, 100)
  g.bezierCurveTo(190, 34, 340, 22, 420, 80)
  g.bezierCurveTo(438, 100, 414, 130, 356, 138)
  g.bezierCurveTo(262, 152, 176, 134, 108, 100)
  g.fill()
  g.fillStyle = '#d3f0fb'
  g.beginPath()
  g.moveTo(426, 96)
  g.bezierCurveTo(400, 112, 300, 118, 214, 128)
  g.bezierCurveTo(276, 146, 346, 142, 370, 135)
  g.bezierCurveTo(412, 126, 430, 112, 426, 96)
  g.fill()
  g.globalAlpha = 0.5
  for (let i = 0; i < 4; i++) stroke(g, '#5b9fd2', 2.4, 398 - i * 7, 112 + i * 5, 286 - i * 4, 124 + i * 5)
  g.globalAlpha = 1
  poly(g, '#1a478f', 288, 116, 330, 118, 268, 174, 250, 172)
  oval(g, 376, 90, 6, 6, '#0d2145')
  oval(g, 378, 88, 2, 2, '#ffffff')
  for (let i = 0; i < 9; i++) {
    const x = 78 + (i % 5) * 34 + scatter(i, 3) * 14
    const y = 148 + floor(i / 5) * 18 + scatter(i, 4) * 8
    oval(g, x, y, 10, 4.4, '#e6f4fb')
    poly(g, '#b9d6e8', x - 8, y, x - 17, y - 6, x - 17, y + 6)
  }
}

function reef(g: Ink): void {
  wash(g, '#1791d6', '#08336f')
  halo(g, 256, 0, 200, '#7be8ff', 0.55)
  const corals = ['#ff5f7e', '#ff9a3d', '#b75cf0', '#ffd24a', '#ff7fc1', '#37d0a6']
  for (let i = 0; i < 17; i++) {
    const x = i * 32, tall = 26 + scatter(i, 5) * 34
    const color = corals[i % corals.length]
    if (i % 2) {
      stroke(g, color, 11, x, H + 6, x, H - tall)
      stroke(g, color, 9, x, H - tall * 0.4, x - 15, H - tall * 0.95)
      stroke(g, color, 9, x, H - tall * 0.3, x + 16, H - tall * 0.8)
    } else {
      oval(g, x, H, 26, tall * 0.8, color)
    }
  }
  // Clownfish
  poly(g, '#ff7d1a', 132, 88, 102, 66, 106, 112)
  oval(g, 176, 88, 50, 30, '#ff7d1a')
  poly(g, '#ff7d1a', 160, 62, 196, 40, 204, 66)
  for (const x of [150, 188]) {
    block(g, '#ffffff', x, 60 + (x === 150 ? 6 : 0), 12, x === 150 ? 46 : 56)
  }
  poly(g, '#e85f0a', 172, 92, 162, 116, 186, 104)
  oval(g, 209, 80, 6, 7, '#ffffff')
  oval(g, 211, 81, 3.4, 4, '#14203a')
  // Sea turtle
  poly(g, '#59b85a', 336, 92, 288, 132, 306, 138, 362, 106)
  poly(g, '#59b85a', 372, 62, 352, 26, 370, 28, 396, 60)
  poly(g, '#59b85a', 398, 98, 436, 116, 420, 126, 386, 106)
  oval(g, 304, 70, 18, 14, '#6fca66')
  oval(g, 356, 80, 48, 28, '#2f8a4e', 0.12)
  for (const [x, y] of [[334, 74], [358, 68], [382, 78], [346, 92], [370, 94]]) oval(g, x, y, 11, 8, '#8fd873', 0.12)
  oval(g, 298, 67, 3.4, 3.8, '#14203a')
  g.globalAlpha = 0.7
  for (let i = 0; i < 12; i++) {
    const r = 3 + scatter(i, 6) * 5
    oval(g, 236 + scatter(i, 7) * 44, 16 + i * 11, r, r, '#d6f7ff')
  }
  g.globalAlpha = 1
}

function chef(g: Ink): void {
  wash(g, '#ffb55c', '#e8702c')
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 11; x++) {
      g.globalAlpha = 0.16
      block(g, '#fff0cf', x * 50 + (y % 2) * 25 - 20, y * 28 + 2, 46, 24)
    }
  }
  g.globalAlpha = 1
  stroke(g, '#7c3a1c', 6, 24, 22, 184, 22)
  for (const [x, r] of [[54, 21], [106, 17], [154, 23]]) {
    stroke(g, '#8a4220', 6, x, 24, x, 40)
    oval(g, x, 40 + r, r, r, '#b9501f')
    oval(g, x - 3, 37 + r, r * 0.72, r * 0.72, '#f08a48')
  }
  block(g, '#7c3a1c', 0, 158, W, 34)
  block(g, '#a8552a', 0, 154, W, 9)
  // Chef
  stroke(g, '#f4f0ea', 24, 206, 124, 276, 126)
  oval(g, 190, 150, 54, 52, '#ffffff')
  stroke(g, '#f4f0ea', 24, 160, 118, 126, 146)
  for (const y of [120, 138]) oval(g, 200, y, 4, 4, '#e8702c')
  poly(g, '#ef3f3a', 162, 98, 218, 98, 190, 118)
  oval(g, 190, 72, 34, 30, '#ffcf9f')
  block(g, '#ffffff', 160, 34, 60, 20)
  for (const x of [166, 190, 214]) oval(g, x, 26, 19, 17, '#ffffff')
  oval(g, 180, 68, 4, 5, '#3b2015')
  oval(g, 204, 68, 4, 5, '#3b2015')
  oval(g, 193, 78, 7, 6, '#f5a878')
  stroke(g, '#5d2f18', 7, 176, 86, 192, 83, 210, 86)
  // Flames under and over the wok
  for (let i = 0; i < 9; i++) {
    const x = 296 + i * 17, tall = 40 + scatter(i, 8) * 62
    poly(g, i % 2 ? '#ff5a1c' : '#ff8a1f', x - 15, 136, x + 3, 136 - tall, x + 17, 136)
    poly(g, '#ffd93f', x - 7, 138, x + 2, 138 - tall * 0.55, x + 9, 138)
  }
  g.fillStyle = '#2a2f3c'
  g.beginPath()
  g.ellipse(364, 122, 86, 40, 0, 0, PI)
  g.fill()
  oval(g, 364, 122, 86, 9, '#4b5468')
  stroke(g, '#5d2f18', 13, 284, 122, 262, 126)
  const greens = ['#58c33a', '#ff4a35', '#ffd23a', '#ff8f2e', '#8ae05c']
  for (let i = 0; i < 13; i++) {
    const x = 304 + i * 10
    const y = 98 - 62 * sin(((i + 0.5) / 13) * PI) * (0.55 + 0.45 * scatter(i, 9))
    oval(g, x, y, 9, 6, greens[i % greens.length], i)
  }
}

function roast(g: Ink): void {
  wash(g, '#ffb14a', '#8a3a18', 0, 118)
  halo(g, 256, 50, 190, '#fff2b8', 0.75)
  wash(g, '#6a3218', '#3c1a0e', 112, H)
  g.globalAlpha = 0.35
  for (let i = 0; i < 4; i++) stroke(g, '#8f4a26', 3, 0, 126 + i * 18, W, 130 + i * 18)
  g.globalAlpha = 1
  oval(g, 256, 152, 172, 30, '#c9d4e2')
  oval(g, 256, 146, 166, 27, '#ffffff')
  oval(g, 256, 146, 136, 20, '#eaf1f7')
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU
    oval(g, 256 + cos(a) * 124, 148 + sin(a) * 15, 17, 8, i % 2 ? '#3f9a35' : '#69c044', a)
  }
  // Chicken: body, breast, wing and two drumsticks
  oval(g, 250, 104, 92, 46, '#c9691b')
  oval(g, 242, 96, 80, 38, '#ea9428')
  oval(g, 226, 84, 46, 18, '#ffc65a', -0.12)
  oval(g, 226, 116, 40, 18, '#d5781e', 0.2)
  for (const [x, y, turn] of [[336, 96, -0.35], [330, 126, 0.12]]) {
    at(g, x, y, 1, turn, () => {
      stroke(g, '#fff4dc', 9, 24, 0, 54, 0)
      oval(g, 56, -4, 6, 6, '#fff4dc')
      oval(g, 56, 5, 6, 6, '#fff4dc')
      oval(g, 6, 0, 32, 20, '#c9691b')
      oval(g, 2, -5, 25, 12, '#f0a136')
    })
  }
  for (const [x, y] of [[126, 140], [160, 158], [386, 146]]) {
    oval(g, x, y, 19, 14, '#ffd42a')
    oval(g, x, y, 14, 10, '#fff2a0')
    for (let i = 0; i < 3; i++) {
      const a = (i * PI) / 3
      stroke(g, '#ffd42a', 2, x - cos(a) * 13, y - sin(a) * 9, x + cos(a) * 13, y + sin(a) * 9)
    }
  }
  g.globalAlpha = 0.5
  for (const x of [196, 246, 296]) {
    g.strokeStyle = '#ffffff'
    g.lineWidth = 8
    g.beginPath()
    g.moveTo(x, 50)
    g.bezierCurveTo(x - 22, 34, x + 22, 22, x, 2)
    g.stroke()
  }
  g.globalAlpha = 1
}

function chase(g: Ink): void {
  wash(g, '#5cc6ff', '#d4f4ff')
  oval(g, 74, 34, 21, 21, '#ffe25a')
  cloud(g, 176, 38, 1.15, '#ffffff')
  cloud(g, 408, 30, 0.95, '#ffffff')
  oval(g, 90, 206, 210, 82, '#8fdc5a')
  oval(g, 420, 210, 220, 92, '#79cf4a')
  oval(g, 256, 236, 380, 88, '#52b338')
  for (let i = 0; i < 16; i++) {
    const x = 16 + i * 32, y = 172 + scatter(i, 10) * 16
    oval(g, x, y, 4, 4, i % 3 ? '#ffffff' : '#ffdf4a')
  }
  for (let i = 0; i < 4; i++) stroke(g, '#ffffff', 4, 78 - i * 6, 100 + i * 16, 118 - i * 4, 100 + i * 16)
  fox(g, 214, 166, 1.2, true)
  bird(g, 372, 84, 28, 1)
  for (let i = 0; i < 3; i++) stroke(g, '#ffffff', 3.5, 306, 72 + i * 13, 328, 72 + i * 13)
}

function picnic(g: Ink): void {
  wash(g, '#ff8f5a', '#ffd98a')
  oval(g, 402, 118, 40, 40, '#fff0a8')
  cloud(g, 300, 38, 1, '#ffc0a0')
  cloud(g, 456, 58, 0.8, '#ffc0a0')
  oval(g, 420, 212, 220, 76, '#7fae3e')
  oval(g, 180, 222, 300, 74, '#5f9a35')
  poly(g, '#7a4326', 66, 172, 80, 60, 108, 60, 122, 172)
  for (const [x, y, r] of [[92, 34, 54], [44, 52, 38], [142, 46, 42], [92, 66, 40]]) oval(g, x, y, r, r * 0.76, '#3f8b38')
  for (const [x, y] of [[62, 34], [112, 24], [138, 50], [84, 58]]) oval(g, x, y, 7, 7, '#ef4a35')
  fox(g, 192, 176, 1.28, false)
  // Half a slice, flat side up
  g.fillStyle = '#2f8a3a'
  g.beginPath()
  g.arc(276, 128, 50, 0, PI)
  g.fill()
  g.fillStyle = '#d9f5b0'
  g.beginPath()
  g.arc(276, 128, 43, 0, PI)
  g.fill()
  g.fillStyle = '#ff4757'
  g.beginPath()
  g.arc(276, 128, 38, 0, PI)
  g.fill()
  for (const [x, y] of [[254, 137], [270, 145], [288, 140], [300, 135], [278, 156]]) oval(g, x, y, 2.6, 4, '#2a1420')
  bird(g, 354, 146, 30, -1)
}

function stars(g: Ink, count: number, bottom: number): void {
  for (let i = 0; i < count; i++) {
    const r = 0.8 + scatter(i, 11) * 1.8
    g.globalAlpha = 0.5 + 0.5 * scatter(i, 12)
    oval(g, scatter(i, 13) * W, scatter(i, 14) * bottom, r, r, '#ffffff')
  }
  g.globalAlpha = 1
}

function starship(g: Ink): void {
  wash(g, '#0c1038', '#2b1a5e')
  halo(g, 120, 150, 170, '#3a62d8', 0.6)
  stars(g, 90, H)
  // The ring passes behind the planet, then in front of it.
  const ring = (from: number, to: number) => {
    for (const [r, width, color] of [[112, 12, '#ffcf8a'], [96, 7, '#ff9fc8']] as const) {
      g.strokeStyle = color
      g.lineWidth = width
      g.lineCap = 'butt'
      g.beginPath()
      g.ellipse(368, 82, r, r * 0.24, -0.28, from, to)
      g.stroke()
    }
  }
  ring(PI, TAU)
  oval(g, 368, 82, 64, 64, '#8a45d8')
  g.save()
  g.beginPath()
  g.arc(368, 82, 64, 0, TAU)
  g.clip()
  oval(g, 368, 56, 80, 10, '#b06cf0', -0.28)
  oval(g, 364, 92, 80, 12, '#6b2fb8', -0.28)
  oval(g, 372, 122, 80, 9, '#b06cf0', -0.28)
  g.globalAlpha = 0.35
  oval(g, 404, 104, 66, 70, '#1c0b45')
  g.globalAlpha = 1
  g.restore()
  ring(0, PI)
  at(g, 196, 122, 1, -0.16, () => {
    for (const [y, len] of [[-9, 120], [9, 150]]) {
      const trail = g.createLinearGradient(-60 - len, 0, -56, 0)
      trail.addColorStop(0, 'rgba(60, 230, 255, 0)')
      trail.addColorStop(1, '#8ff6ff')
      g.fillStyle = trail
      g.fillRect(-60 - len, y - 5, len + 6, 10)
    }
    poly(g, '#aebbd0', -44, -4, -66, -42, -20, -12)
    poly(g, '#8b98b4', -44, 6, -66, 40, -16, 14)
    g.fillStyle = '#f6f9ff'
    g.beginPath()
    g.moveTo(-58, -16)
    g.bezierCurveTo(0, -30, 60, -18, 96, 2)
    g.bezierCurveTo(60, 20, 0, 24, -58, 17)
    g.closePath()
    g.fill()
    oval(g, 42, -7, 21, 8, '#22b9e8', 0.14)
    stroke(g, '#ff5a4a', 5, -40, 5, 30, 8)
    block(g, '#56627c', -64, -13, 9, 27)
  })
}

function moonwalk(g: Ink): void {
  wash(g, '#1a1048', '#a13f95', 0, 140)
  stars(g, 70, 100)
  oval(g, 118, 58, 34, 34, '#ffe7b0')
  oval(g, 108, 50, 7, 6, '#ecc98a')
  oval(g, 128, 68, 9, 7, '#ecc98a')
  oval(g, 392, 42, 20, 20, '#ff9f8a')
  poly(g, '#3b2a78', 0, 132, 70, 96, 130, 128, 210, 90, 296, 130, 382, 98, 448, 126, 512, 104, 512, 150, 0, 150)
  wash(g, '#3af0d2', '#0e8f9c', 128, H)
  halo(g, 256, 140, 180, '#c4fff2', 0.6)
  oval(g, 96, 176, 150, 20, '#19b3b0')
  oval(g, 420, 182, 170, 24, '#17a6a8')
  for (const [x, y, r] of [[60, 152, 12], [388, 156, 15], [446, 146, 8]]) {
    oval(g, x, y, r * 1.7, r * 0.6, '#0b7584')
  }
  // Astronaut
  g.globalAlpha = 0.4
  oval(g, 286, 172, 46, 7, '#064a58')
  g.globalAlpha = 1
  block(g, '#d2562a', 228, 82, 56, 48)
  stroke(g, '#ff8a2a', 17, 246, 130, 243, 164)
  stroke(g, '#ff8a2a', 17, 268, 130, 272, 164)
  stroke(g, '#ff8a2a', 15, 238, 96, 214, 120)
  stroke(g, '#ff8a2a', 15, 276, 96, 304, 76)
  oval(g, 257, 108, 27, 31, '#ff8a2a')
  block(g, '#ffffff', 246, 102, 22, 14)
  oval(g, 257, 62, 29, 27, '#ffffff')
  oval(g, 261, 63, 20, 17, '#1c3d7c')
  oval(g, 268, 57, 6, 5, '#a8e6ff')
  for (const x of [240, 275]) oval(g, x, 168, 13, 7, '#ffffff')
}

function kick(g: Ink): void {
  stand(g, 92)
  wash(g, '#4fcf4a', '#1f8f34', 88, H)
  for (let i = 0; i < 5; i += 2) poly(g, '#63dc58', i * 116 - 40, H, i * 116 + 76, H, 200 + i * 42, 88, 160 + i * 42, 88)
  goal(g, 372, 42, 108, 78)
  // Player leaning into the shot
  g.globalAlpha = 0.35
  oval(g, 160, 178, 58, 8, '#0c4a1c')
  g.globalAlpha = 1
  stroke(g, '#ffc392', 13, 150, 122, 128, 146, 140, 174)
  stroke(g, '#ffffff', 15, 152, 116, 136, 136)
  stroke(g, '#ffc392', 13, 164, 118, 204, 128, 232, 138)
  stroke(g, '#ffffff', 15, 162, 116, 188, 124)
  stroke(g, '#ff3b30', 14, 218, 134, 238, 140)
  stroke(g, '#ff3b30', 14, 138, 160, 142, 174)
  stroke(g, '#e6231f', 32, 158, 104, 148, 70)
  stroke(g, '#ffc392', 10, 134, 68, 96, 82, 82, 62)
  stroke(g, '#ffc392', 10, 164, 66, 198, 60, 218, 78)
  oval(g, 150, 34, 21, 21, '#ffc392')
  g.fillStyle = '#4a2415'
  g.beginPath()
  g.arc(148, 30, 22, PI * 0.95, PI * 1.98)
  g.fill()
  oval(g, 160, 34, 2.8, 3.6, '#2a1420')
  for (let i = 0; i < 4; i++) {
    g.globalAlpha = 0.65
    stroke(g, '#ffffff', 4, 248 + i * 4, 128 - i * 9, 278 + i * 6, 118 - i * 9)
  }
  g.globalAlpha = 1
  ball(g, 318, 98, 19)
}

function save(g: Ink): void {
  wash(g, '#101c4a', '#2c4a94')
  for (const x of [66, 446]) {
    halo(g, x, 22, 110, '#fff8d0', 0.95)
    for (let i = 0; i < 6; i++) oval(g, x - 24 + (i % 3) * 24, 14 + floor(i / 3) * 17, 8, 7, '#fffdf0')
  }
  goal(g, 74, 38, 364, 132)
  wash(g, '#3fbf46', '#1c8a34', 162, H)
  const confetti = ['#ff5a5a', '#ffd84a', '#5ad8ff', '#ffffff', '#ff8ad8']
  for (let i = 0; i < 44; i++) {
    at(g, scatter(i, 15) * W, scatter(i, 16) * 150, 1, i, () => block(g, confetti[i % 5], -4, -2, 8, 4.5))
  }
  // Keeper at full stretch towards the top right
  at(g, 232, 112, 1, -0.3, () => {
    stroke(g, '#ffcb9c', 13, -48, 4, -96, 14)
    stroke(g, '#ffcb9c', 13, -48, -2, -90, -22)
    stroke(g, '#1c2a52', 18, -34, 2, -64, 9)
    stroke(g, '#1c2a52', 18, -34, -2, -62, -12)
    stroke(g, '#ffd21f', 14, -92, 13, -110, 17)
    stroke(g, '#ffd21f', 14, -86, -20, -104, -28)
    stroke(g, '#ffd21f', 36, -30, 0, 22, 0)
    stroke(g, '#ffd21f', 14, 22, -10, 84, -18)
    stroke(g, '#ffd21f', 14, 22, 10, 80, 10)
    oval(g, 54, 0, 19, 18, '#ffcb9c')
    g.fillStyle = '#5b2c17'
    g.beginPath()
    g.arc(51, -3, 20, PI * 0.8, PI * 1.85)
    g.fill()
    oval(g, 63, 1, 2.6, 3.4, '#2a1420')
    oval(g, 92, -19, 13, 11, '#ff5533')
    oval(g, 88, 11, 13, 11, '#ff5533')
  })
  ball(g, 348, 66, 21)
}

function crowd(g: Ink, color: string, y: number): void {
  for (let i = 0; i < 13; i++) {
    const x = 8 + i * 42 + scatter(i, 17) * 12
    const top = y + scatter(i, 18) * 12
    oval(g, x, top, 14, 15, color)
    oval(g, x, top + 34, 26, 24, color)
    if (i % 2) {
      stroke(g, color, 9, x - 17, top + 26, x - 25, top - 18)
      stroke(g, color, 9, x + 17, top + 26, x + 24, top - 22)
    }
  }
}

function singer(g: Ink): void {
  wash(g, '#2a0b56', '#7a1f8f')
  g.globalAlpha = 0.42
  for (const [x, to, color] of [
    [60, 190, '#ff5ac8'], [170, 230, '#b98aff'], [342, 286, '#ff8ae0'], [452, 324, '#8a7bff'],
  ] as const) {
    poly(g, color, x - 7, 0, x + 7, 0, to + 58, 160, to - 58, 160)
  }
  g.globalAlpha = 1
  halo(g, 256, 96, 130, '#ffd0f6', 0.85)
  oval(g, 256, 162, 140, 18, '#ff8ade')
  // Long teal hair behind the singer
  oval(g, 252, 72, 36, 42, '#14b8b0')
  stroke(g, '#14b8b0', 20, 224, 76, 208, 122)
  stroke(g, '#14b8b0', 20, 282, 76, 298, 118)
  stroke(g, '#ffd6b4', 10, 246, 130, 242, 164)
  stroke(g, '#ffd6b4', 10, 266, 130, 272, 164)
  poly(g, '#ffe14a', 236, 86, 274, 86, 292, 138, 218, 138)
  stroke(g, '#ffd6b4', 10, 238, 94, 204, 72, 190, 40)
  stroke(g, '#ffd6b4', 10, 272, 94, 296, 92, 280, 74)
  oval(g, 255, 60, 24, 24, '#ffd6b4')
  g.fillStyle = '#2ad6cc'
  g.beginPath()
  g.arc(255, 56, 27, PI * 0.93, PI * 2.07)
  g.fill()
  oval(g, 247, 62, 3, 4.4, '#2a1440')
  oval(g, 264, 62, 3, 4.4, '#2a1440')
  oval(g, 257, 74, 5.4, 5, '#c23060')
  stroke(g, '#2a2f44', 7, 286, 88, 276, 77)
  oval(g, 273, 73, 8, 8, '#e8eefc')
  crowd(g, '#1a0838', 150)
}

function band(g: Ink): void {
  wash(g, '#ff9a1f', '#d9501a')
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU
    poly(g, '#ffd54a', 256, 96, 256 + cos(a) * 330, 96 + sin(a) * 330, 256 + cos(a + 0.17) * 330, 96 + sin(a + 0.17) * 330)
  }
  halo(g, 256, 96, 150, '#fffbe0', 1)
  oval(g, 256, 96, 56, 56, '#fff6c2')
  const dark = '#2a1030'
  block(g, dark, 0, 168, W, 24)
  // Drummer behind the kit
  oval(g, 176, 50, 17, 18, dark)
  stroke(g, dark, 38, 176, 90, 176, 118)
  stroke(g, dark, 11, 158, 84, 124, 92, 114, 48)
  stroke(g, dark, 11, 194, 84, 228, 86, 238, 44)
  stroke(g, dark, 4, 114, 48, 134, 22)
  stroke(g, dark, 4, 238, 44, 220, 16)
  oval(g, 176, 142, 37, 37, dark)
  oval(g, 176, 142, 27, 27, '#ffb12e')
  oval(g, 176, 142, 22, 22, dark)
  oval(g, 126, 122, 25, 9, dark)
  oval(g, 226, 122, 25, 9, dark)
  stroke(g, dark, 4, 96, 170, 96, 88)
  stroke(g, dark, 6, 72, 92, 120, 84)
  stroke(g, dark, 4, 256, 170, 256, 92)
  stroke(g, dark, 6, 234, 88, 280, 94)
  // Guitarist with one knee up
  oval(g, 356, 36, 17, 18, dark)
  poly(g, dark, 340, 26, 328, 60, 346, 52)
  stroke(g, dark, 32, 358, 72, 354, 104)
  stroke(g, dark, 15, 350, 116, 330, 142, 324, 172)
  stroke(g, dark, 15, 360, 116, 390, 138, 400, 172)
  stroke(g, dark, 10, 344, 66, 318, 88, 340, 106)
  stroke(g, dark, 10, 372, 66, 402, 76, 414, 62)
  oval(g, 346, 104, 22, 16, dark, -0.4)
  oval(g, 326, 110, 17, 15, dark)
  stroke(g, dark, 7, 350, 100, 440, 50)
  for (let i = 0; i < 26; i++) {
    const r = 1.6 + scatter(i, 19) * 2.6
    oval(g, scatter(i, 20) * W, scatter(i, 21) * 150, r, r, '#fffbe0')
  }
  g.globalAlpha = 0.5
  for (let i = 0; i < 9; i++) oval(g, i * 64, 182 + scatter(i, 22) * 8, 52, 17, i % 2 ? '#ffe0b0' : '#ffc890')
  g.globalAlpha = 1
}

// Finished art goes to public/art/tv/<id>-<1|2>.webp at 1024×384. It then takes the place of `draw`.
const programs: readonly TvProgram[] = [
  { id: 'ocean', stills: [{ glow: 0x35bfe0, draw: whale }, { glow: 0x2f86d8, draw: reef }] },
  { id: 'kitchen', stills: [{ glow: 0xff9440, draw: chef }, { glow: 0xffb454, draw: roast }] },
  { id: 'cartoon', stills: [{ glow: 0x8fdc8a, draw: chase }, { glow: 0xffa868, draw: picnic }] },
  { id: 'space', stills: [{ glow: 0x7a58e0, draw: starship }, { glow: 0x3ad8c4, draw: moonwalk }] },
  { id: 'football', stills: [{ glow: 0x5fd060, draw: kick }, { glow: 0x7a98e8, draw: save }] },
  { id: 'concert', stills: [{ glow: 0xe060d8, draw: singer }, { glow: 0xffb838, draw: band }] },
]

export const TV_PROGRAM_COUNT = 6

// =============================================================================
// Textures
// =============================================================================

let dot: T.DataTexture | undefined

// White radial falloff in the alpha channel, shared by soft shadows and floor light. Lives with the module.
export function softDot(): T.DataTexture {
  if (dot) return dot
  const size = 64
  const data = new Uint8Array(size * size * 4).fill(255)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const r = Math.hypot(((x + 0.5) / size) * 2 - 1, ((y + 0.5) / size) * 2 - 1)
      data[(y * size + x) * 4 + 3] = Math.round(255 * (1 - T.MathUtils.smoothstep(r, 0.12, 0.98)))
    }
  }
  dot = new T.DataTexture(data, size, size, T.RGBAFormat)
  dot.minFilter = dot.magFilter = T.LinearFilter
  dot.needsUpdate = true
  return dot
}

// Drawn on first use and shared by every set, until the last set that showed it is gone.
const drawn = new Map<number, { texture: T.Texture; users: number }>()

function holdStill(key: number): T.Texture {
  let entry = drawn.get(key)
  if (!entry) {
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    programs[key >> 1].stills[key & 1].draw(canvas.getContext('2d')!)
    const texture = new T.CanvasTexture(canvas)
    texture.colorSpace = T.SRGBColorSpace
    texture.minFilter = T.LinearFilter
    texture.generateMipmaps = false
    drawn.set(key, (entry = { texture, users: 0 }))
  }
  entry.users++
  return entry.texture
}

function dropStill(key: number): void {
  const entry = drawn.get(key)!
  if (--entry.users > 0) return
  entry.texture.dispose()
  drawn.delete(key)
}

// =============================================================================
// Screen
// =============================================================================

const ART_ASPECT = 8 / 3
// An even number of shots, so that the two stills still alternate where the loop closes.
const SHOTS = [4.4, 5.6, 4.8, 5.9, 5.1, 4.6] as const
const SHOT_LOOP = SHOTS.reduce((sum, sec) => sum + sec, 0)
// Zoom, then the place within the spare picture (0–1 on each axis), at the start and the end of a shot.
const MOVES: readonly (readonly [number, number, number, number, number, number])[] = [
  [1.14, 0, 0.5, 1.14, 1, 0.5],
  [1.04, 0.5, 0.5, 1.2, 0.5, 0.4],
  [1.16, 1, 0.3, 1.12, 0, 0.6],
  [1.2, 0.35, 0.6, 1.04, 0.5, 0.5],
  [1.05, 0.5, 0.5, 1.18, 0.7, 0.5],
  [1.14, 1, 0.6, 1.14, 0.1, 0.4],
]
const FLASH_SEC = 0.12
// Just above the thickest rug (0.07).
const GLOW_Y = 0.075
const GLOW_OPACITY = 0.46

const glowPlane = new T.PlaneGeometry(1, 1).rotateX(-PI / 2)
const noRaycast = () => {}

export function createTvScreen(place: TvPlacement): TvScreen {
  // The dot stands in for the first still, so that the shader compiled up front already has a map.
  const pictureMaterial = new T.MeshBasicMaterial({ map: softDot(), toneMapped: false })
  const pictureGeometry = new T.PlaneGeometry(1, 1)
  const uv = pictureGeometry.attributes.uv as T.BufferAttribute
  uv.setUsage(T.DynamicDrawUsage)
  const picture = new T.Mesh(pictureGeometry, pictureMaterial)
  picture.name = 'tv-picture'
  picture.position.set(place.x, place.y, place.z)

  const glowMaterial = new T.MeshBasicMaterial({
    map: softDot(), transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false,
  })
  const glow = new T.Mesh(glowPlane, glowMaterial)
  glow.name = 'tv-glow'
  glow.position.set(place.x, GLOW_Y, place.glowZ)
  glow.scale.set(place.glowW, 1, place.glowD)
  // After the contact shadows.
  glow.renderOrder = 3

  const root = new T.Group()
  root.name = 'tv-screen'
  root.add(picture, glow)
  for (const mesh of [picture, glow]) {
    mesh.visible = false
    mesh.castShadow = mesh.receiveShadow = false
    mesh.raycast = noRaycast
  }

  const aspect = place.w / place.h
  const wide = min(1, aspect / ART_ASPECT)
  const tall = min(1, ART_ASPECT / aspect)
  const held = new Map<number, T.Texture>()
  let current = -1
  let onProgram = -1
  let programFrom = 0
  let disposed = false

  function off(): void {
    picture.visible = glow.visible = false
    onProgram = -1
  }

  function show(power: number, program: number, timeSec: number): void {
    if (disposed) return
    if (!(power > 0)) {
      off()
      return
    }
    if (!Number.isInteger(program) || program < 0 || program >= TV_PROGRAM_COUNT) {
      throw new RangeError(`Unknown TV program: ${program}`)
    }
    power = min(1, power)
    if (program !== onProgram || timeSec < programFrom) {
      onProgram = program
      programFrom = timeSec
    }

    let t = timeSec % SHOT_LOOP
    if (t < 0) t += SHOT_LOOP
    let shot = 0
    while (shot < SHOTS.length - 1 && t >= SHOTS[shot]) t -= SHOTS[shot++]
    const key = program * 2 + (shot & 1)
    if (key !== current) {
      let texture = held.get(key)
      if (!texture) held.set(key, (texture = holdStill(key)))
      pictureMaterial.map = texture
      current = key
    }

    const move = MOVES[shot]
    const k = min(1, t / SHOTS[shot])
    const zoom = 1 / (move[0] + (move[3] - move[0]) * k)
    const w = wide * zoom
    const h = tall * zoom
    const u = (1 - w) * (move[1] + (move[4] - move[1]) * k)
    const v = (1 - h) * (move[2] + (move[5] - move[2]) * k)
    uv.setXY(0, u, v + h)
    uv.setXY(1, u + w, v + h)
    uv.setXY(2, u, v)
    uv.setXY(3, u + w, v)
    uv.needsUpdate = true

    // A bright line grows sideways first, then opens to the full height.
    picture.scale.set(
      place.w * T.MathUtils.smoothstep(power, 0, 0.35),
      place.h * (0.02 + 0.98 * T.MathUtils.smoothstep(power, 0.35, 1)),
      1,
    )
    const flash = max(0, 1 - min(t, timeSec - programFrom) / FLASH_SEC)
    const level = 0.95 + 0.03 * sin(timeSec * 7.3) + 0.02 * sin(timeSec * 17.1)
    pictureMaterial.color.setScalar(level * (1 + 2.8 * flash + 2.4 * (1 - power)))
    glowMaterial.color.setHex(programs[program].stills[key & 1].glow)
    glowMaterial.opacity = GLOW_OPACITY * power * level * (1 + 0.5 * flash)
    picture.visible = glow.visible = true
  }

  function dispose(): void {
    if (disposed) return
    disposed = true
    off()
    root.removeFromParent()
    pictureGeometry.dispose()
    pictureMaterial.dispose()
    glowMaterial.dispose()
    for (const key of held.keys()) dropStill(key)
    held.clear()
  }

  return { root, show, off, dispose }
}

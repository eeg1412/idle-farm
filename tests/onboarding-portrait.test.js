import assert from 'node:assert/strict'
import { test } from 'node:test'
import portraits from '../src/content/manager-portraits.json' with { type: 'json' }
import { Container, Texture, TextureSource } from '../src/gl-ui/index.ts'
import { createOnboardingSpeech, mountOnboardingOverlay } from '../src/view/onboarding-overlay.ts'

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-5, `${a} != ${b}`)

function mount(art, width, height, options = {}) {
  const texture = new Texture({ source: new TextureSource({ width: art.width * 2, height: art.height * 2 }) })
  const session = options.session ?? { phase: 'speak', figure: 1 }
  const { layer } = mountOnboardingOverlay(new Container(), {
    width, height, insetTop: 50, managerMaxWidth: 520, art, session,
    requestPortrait: (show) => show(texture),
    caption: () => () => false, markDirty() {},
    colors: { card: 0xffffff, border: 0x222222 },
    ...options,
  })
  const figure = layer.children.find((child) => child.label === 'onboarding-manager')
  const sprite = figure.children.find((child) => child.label === 'onboarding-portrait')
  assert.ok(sprite.visible)
  const scale = sprite.height / art.height
  close(sprite.width, art.width * scale)
  const left = sprite.x + art.inkLeft * scale
  const right = sprite.x + art.inkRight * scale
  close((left + right) / 2, ((options.insetLeft ?? 0) + width - (options.insetRight ?? 0)) / 2)
  assert.ok(left >= (options.insetLeft ?? 0) - 1e-5 && right <= width - (options.insetRight ?? 0) + 1e-5)
  return sprite
}

test('all rising speakers use the opening portrait height regardless of prop width, gender or shift', () => {
  const reference = portraits.tasks.female
  for (const width of [320, 390, 480, 1024]) {
    const expected = Math.min(width * 0.62, 300) * reference.height / (reference.inkRight - reference.inkLeft)
    for (const pair of Object.values(portraits)) {
      for (const art of Object.values(pair)) {
        const sprite = mount(art, width, 844)
        close(sprite.height, expected)
        close(sprite.y, 844 + Math.round(expected * 0.08) - expected)
      }
    }
  }
})

test('a narrow asymmetric safe area limits all speakers together and keeps the longest prop inside', () => {
  const options = { insetLeft: 58, insetRight: 20 }
  const art = portraits.construction.female
  const wide = mount(art, 390, 844, options)
  const narrow = mount(portraits.robot.male, 390, 844, options)
  close(narrow.height, wide.height)
  close(wide.height, (390 - 58 - 20) * art.height / (art.inkRight - art.inkLeft))
})

test('a short landscape keeps the bubble above the head through an in-place reply and rotation', () => {
  const art = portraits.construction.female
  const session = createOnboardingSpeech({ role: 'construction', gender: 'female', lines: ['A'] })
  session.update(0)
  session.update(400)
  let buttonBottom, measuredWidth
  const extra = {
    measure(width) {
      measuredWidth = width
      return width < 350 ? 96 : 44
    },
    draw: (_, x, y, width, height) => { buttonBottom = y + height },
  }
  const first = mount(art, 568, 320, { session, extra })
  assert.equal(measuredWidth, 400)
  assert.ok(first.height > 0 && first.y >= buttonBottom + 12)
  session.say(['B'])
  const reply = mount(art, 568, 320, { session })
  close(reply.height, first.height)
  close(reply.y, first.y)
  const rotated = mount(art, 390, 844, { session })
  assert.equal(measuredWidth, 338)
  close(rotated.height, mount(art, 390, 844).height)
  close(mount(art, 568, 320, { session }).height, first.height)
})

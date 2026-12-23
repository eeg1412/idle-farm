import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  CanvasTextMetrics, Container, EventBoundary, FederatedPointerEvent, Graphics, Text, updateRenderGroup,
} from '../src/gl-ui/index.ts'
import { HOUSE_NAME_MAX_WEIGHT, houseNameWeight, normalizeHouseName, truncateByWeight } from '../src/game/house-interior.ts'
import { createCenterInput } from '../src/view/center-input.ts'

function openNameDialog(t, { cancellable = false, onConfirm } = {}) {
  // Only the DOM bridge and font metrics are simulated. The dialog rebuilds its
  // real gl-ui children on blur and on visualViewport resize as the keyboard hides.
  const viewport = Object.assign(new EventTarget(), { offsetLeft: 0, offsetTop: 0, width: 390, height: 420 })
  const input = Object.assign(new EventTarget(), {
    style: {}, setAttribute() {}, removeAttribute() {}, remove() {},
    setSelectionRange(start) { this.selectionStart = start },
    focus() {
      document.activeElement = this
      this.dispatchEvent(new Event('focus'))
    },
    blur() {
      if (document.activeElement !== this) return
      document.activeElement = null
      this.dispatchEvent(new Event('blur'))
      viewport.height = 844
      viewport.dispatchEvent(new Event('resize'))
    },
  })
  const canvas = Object.assign(new EventTarget(), {
    getBoundingClientRect: () => ({ left: 0, top: 0, right: 390, bottom: 844, width: 390, height: 844 }),
    focus() { input.blur(); document.activeElement = this },
  })
  globalThis.document = { body: { appendChild() {} }, createElement: () => input, activeElement: null }
  globalThis.window = { visualViewport: viewport }
  t.after(() => {
    dialog.dispose()
    delete globalThis.document
    delete globalThis.window
  })
  t.mock.method(CanvasTextMetrics, 'measureText', text => ({ width: text.length * 8, height: 16 }))
  const stage = new Container()
  stage.isRenderGroup = true
  const boundary = new EventBoundary(stage)
  const dialog = createCenterInput({
    stage, canvas, canInteract: () => true,
    panel: parent => parent.addChild(new Graphics()),
    textNode(parent, text, x, y) {
      const node = parent.addChild(new Text({ text }))
      node.position.set(x, y)
      return node
    },
    palette: { green: 1, cream: 2, gray: 3, ink: 4, border: 5, muted: 6, red: 7 },
    markDirty() {}, onOpen() {}, onClosing() {}, onClosed() {},
  })
  dialog.resize({ x: 0, y: 0, scale: 1, width: 390, height: 844, inset: { left: 0, right: 0, top: 0, bottom: 0 } })
  dialog.show({
    title: () => 'Name', defaultValue: 'Villa', confirm: () => 'Confirm', cancel: () => 'Cancel', cancellable,
    maxWeight: HOUSE_NAME_MAX_WEIGHT, measureWeight: houseNameWeight, truncate: truncateByWeight,
    validate: value => normalizeHouseName(value) === null ? 'Empty' : null,
    onConfirm,
  })
  assert.equal(document.activeElement, input)

  function pointer(type, position) {
    updateRenderGroup(stage)
    const event = new FederatedPointerEvent(boundary)
    Object.assign(event, {
      type, pointerId: 1, pointerType: 'mouse', button: 0, isPrimary: true,
      nativeEvent: new Event(type, { cancelable: true }),
    })
    event.global.copyFrom(position)
    boundary.mapEvent(event)
    // A browser transfers focus on press unless the native default was cancelled.
    if (type === 'pointerdown' && !event.nativeEvent.defaultPrevented) canvas.focus()
  }
  function pressConfirm() {
    const button = stage.getChildByLabel('Confirm', true)
    const { x, y, width, height } = button.hitArea
    const center = button.toGlobal({ x: x + width / 2, y: y + height / 2 })
    pointer('pointerdown', center)
    return (position = center) => pointer('pointerup', position)
  }
  return { dialog, input, canvas, pressConfirm }
}

test('purchase: one click submits the focused default name once and closes', async t => {
  const names = []
  const { dialog, canvas, pressConfirm } = openNameDialog(t, { async onConfirm(name) { names.push(name) } })
  const release = pressConfirm()
  assert.deepEqual(names, [])
  release()
  await Promise.resolve()
  dialog.update(performance.now() + 1000)
  assert.deepEqual(names, ['Villa'])
  assert.equal(dialog.active, false)
  assert.equal(document.activeElement, canvas)
})

test('rename: dragging off cancels the press, and a rejected edit stays available to retry', async t => {
  const names = []
  const { dialog, input, pressConfirm } = openNameDialog(t, {
    cancellable: true,
    async onConfirm(name) { names.push(name); return 'retry' },
  })
  const releaseOutside = pressConfirm()
  releaseOutside({ x: 1, y: 1 })
  assert.deepEqual(names, [])
  input.value = 'Garden'
  input.dispatchEvent(new Event('input'))
  const release = pressConfirm()
  release()
  await Promise.resolve()
  dialog.update(performance.now() + 1000)
  assert.deepEqual(names, ['Garden'])
  assert.equal(dialog.active, true)
  assert.equal(dialog.busy, false)
  assert.equal(input.value, 'Garden')
})

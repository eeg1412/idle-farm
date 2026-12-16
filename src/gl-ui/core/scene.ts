/*
 * Ported from pixi.js 8.23.0: lib/scene/container/utils/updateRenderGroupTransforms.mjs
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 *
 * pixi.js queues changed nodes per depth (RenderGroup.childrenToUpdate). gl-ui instead flags ancestors
 * of changed nodes (`_childDidChange`) and walks down only flagged paths; a changed node recomputes
 * itself and its whole subtree. The computed values are the same as pixi.js':
 *   relativeGroupTransform = localTransform × parent.relativeGroupTransform (stage children: local)
 *   groupColor  = multiplyColors(localColor, parent.groupColor)           (stage children: localColor)
 *   groupAlpha  = clamp01(localAlpha × parent.groupAlpha)                 (stage children: localAlpha)
 *   groupColorAlpha = groupColor + ((groupAlpha * 255 | 0) << 24)
 *   globalDisplayStatus = localDisplayStatus & parent.globalDisplayStatus (stage children: & 7)
 * The stage's own transform/tint/alpha go to stage.renderGroup (renderer uniforms), not to children.
 */
import type { Container } from './Container.ts'
import { multiplyColors } from './color.ts'

function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value
}

function updateNode(node: Container, parent: Container | null, force: boolean) {
  if (force || node.didChange) {
    node.didChange = false
    node._childDidChange = false
    node.updateLocalTransform()
    let alpha: number
    if (parent) {
      node.relativeGroupTransform.appendFrom(node.localTransform, parent.relativeGroupTransform)
      node.groupColor = multiplyColors(node.localColor, parent.groupColor)
      alpha = clamp01(node.localAlpha * parent.groupAlpha)
      node.globalDisplayStatus = node.localDisplayStatus & parent.globalDisplayStatus
    } else {
      node.relativeGroupTransform.copyFrom(node.localTransform)
      node.groupColor = multiplyColors(node.localColor, 0xffffff)
      alpha = clamp01(node.localAlpha)
      node.globalDisplayStatus = node.localDisplayStatus & 7
    }
    node.groupAlpha = alpha
    node.groupColorAlpha = node.groupColor + ((alpha * 255 | 0) << 24)
    node._updateFlags = 0
    const children = node.children
    for (let i = 0; i < children.length; i++) updateNode(children[i], node, true)
  } else if (node._childDidChange) {
    node._childDidChange = false
    const children = node.children
    for (let i = 0; i < children.length; i++) updateNode(children[i], node, false)
  }
}

/**
 * Brings every node under `root` (a render group root, i.e. the stage) up to date. Call once per
 * render before root.collectRenderables(). Cost is proportional to the changed subtrees plus their
 * ancestor paths.
 */
export function updateRenderGroup(root: Container) {
  const group = root.renderGroup
  if (!group) throw new Error('[gl-ui] updateRenderGroup needs a render group root (stage.isRenderGroup = true)')
  root.updateLocalTransform()
  group.worldTransform.copyFrom(root.localTransform)
  group.worldColor = root.localColor
  const worldAlpha = clamp01(root.localAlpha)
  group.worldAlpha = worldAlpha
  group.worldColorAlpha = group.worldColor + ((worldAlpha * 255 | 0) << 24)
  // pixi.js never runs the per-node update on a render group root: its group values stay at
  // the defaults, and only its own display status gates drawing.
  root.globalDisplayStatus = root.localDisplayStatus
  root.didChange = false
  if (root._childDidChange) {
    root._childDidChange = false
    const children = root.children
    for (let i = 0; i < children.length; i++) updateNode(children[i], null, false)
  }
}

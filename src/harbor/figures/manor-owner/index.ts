import * as T from 'three'
import { brickPlastic, Kit } from '../../bricks'
import { createSkinnedFigure } from '../../citizens'
import { face, mould, type Moulding } from '../parts'
import { resolveManorOwnerFaceSpec } from './face'
import { buildManorOwnerHair } from './hair'
import { buildManorOwnerHeadwear } from './headwear'
import { buildManorOwnerOutfit, seatedKneeY } from './outfit'
import {
  isClosedCrownHeadwear,
  resolveExpression,
  resolveSkinPalette,
  type ManorOwnerBodyType,
} from './palette'
import { buildManorOwnerShoes } from './shoes'

export { seatedKneeY }

export type ManorOwner3DAppearance = {
  bodyType: ManorOwnerBodyType
  skin: string
  eyes: string
  hair: string
  outfit: string
  shoes: string
  headwear: string | null
}

// The UI renderer draws the preview. The harbor rewrites the shaders of the plastic its own figures
// share, so the preview has a separate one, kept across previews to compile its program once.
const previewPlastic = brickPlastic(true)

const shadowOuterMaterial = new T.MeshBasicMaterial({
  color: 0x2c2015,
  transparent: true,
  opacity: 0.11,
  depthWrite: false,
})

const shadowInnerMaterial = new T.MeshBasicMaterial({
  color: 0x2c2015,
  transparent: true,
  opacity: 0.15,
  depthWrite: false,
})

function validateBodyType(bodyType: string): ManorOwnerBodyType {
  if (bodyType !== 'body_a' && bodyType !== 'body_b') {
    throw new Error(`Unknown manor owner bodyType: ${bodyType}`)
  }
  return bodyType
}

// Build articulated brick-style mouldings using the exact same parts.ts mould()/printFace()
// pipeline shared with all harbor managers.
export function buildManorOwnerParts(
  appearance: ManorOwner3DAppearance,
  expression?: string,
): Moulding[] {
  return assembleParts(appearance, expression)
}

// The same figure for a sitting pose. Bones 0-5 are unchanged, with the thighs on 4 and 5. The left
// and right lower legs are on 6 and 7, hinged at seatedKneeY.
export function buildManorOwnerSeatedParts(
  appearance: ManorOwner3DAppearance,
  expression?: string,
): Moulding[] {
  const shins = [new Kit(), new Kit()]
  return [
    ...assembleParts(appearance, expression, shins),
    { kit: shins[0], bone: 6 },
    { kit: shins[1], bone: 7 },
  ]
}

function assembleParts(
  appearance: ManorOwner3DAppearance,
  expression: string | undefined,
  shins?: Kit[],
): Moulding[] {
  const shin = shins && ((side: number) => shins[side < 0 ? 0 : 1])
  const bodyType = validateBodyType(appearance.bodyType)
  const skin = resolveSkinPalette(appearance.skin)
  const expr = resolveExpression(expression)
  const underClosedHat = isClosedCrownHeadwear(appearance.headwear)
  const faceSpec = resolveManorOwnerFaceSpec(appearance.eyes, expr, skin, bodyType)

  return mould(
    (figure) => {
      face(figure.head, skin.skin, skin.neck, true)
      buildManorOwnerHair(figure.head, appearance.hair, underClosedHat)
      buildManorOwnerHeadwear(figure.head, appearance.headwear)
      const legCoverage = buildManorOwnerOutfit(figure, appearance.outfit, skin, bodyType, shin)
      const feet = shin ? { ...figure, leg: shin } : figure
      buildManorOwnerShoes(feet, appearance.shoes, skin, legCoverage, shin !== undefined)
    },
    faceSpec.female,
    faceSpec.brow,
    faceSpec.faceOptions,
  )
}

function createGroundShadow(): { group: T.Group; dispose: () => void } {
  const group = new T.Group()
  group.name = 'manor-owner-shadow'

  const outerGeo = new T.CircleGeometry(0.86, 32)
  const outerMesh = new T.Mesh(outerGeo, shadowOuterMaterial)
  outerMesh.rotation.x = -Math.PI / 2
  outerMesh.scale.set(1.0, 0.84, 1.0)
  outerMesh.position.set(0, 0.003, 0.04)
  outerMesh.renderOrder = -2

  const innerGeo = new T.CircleGeometry(0.58, 32)
  const innerMesh = new T.Mesh(innerGeo, shadowInnerMaterial)
  innerMesh.rotation.x = -Math.PI / 2
  innerMesh.scale.set(1.0, 0.84, 1.0)
  innerMesh.position.set(0, 0.005, 0.04)
  innerMesh.renderOrder = -1

  group.add(outerMesh, innerMesh)

  return {
    group,
    dispose() {
      outerGeo.dispose()
      innerGeo.dispose()
    },
  }
}

export function createManorOwnerPreview(
  appearance: ManorOwner3DAppearance,
  expression?: string,
): { root: T.Group; pose: (t: number) => void; dispose: () => void } {
  const root = new T.Group()
  root.name = 'manor-owner-preview'

  const parts = buildManorOwnerParts(appearance, expression)
  const rigged = createSkinnedFigure('manor-owner-figure', parts, 0)
  rigged.mesh.material = previewPlastic
  const shadow = createGroundShadow()

  root.add(shadow.group, rigged.group)

  let disposed = false
  function pose(t: number) {
    if (disposed) return
    rigged.pose(t, 0, 0)
  }

  function dispose() {
    if (disposed) return
    disposed = true
    root.removeFromParent()
    rigged.dispose()
    shadow.dispose()
    root.clear()
  }

  return { root, pose, dispose }
}

import type { FaceOptions } from '../parts'
import type { ManorOwnerBodyType, ManorOwnerExpression, SkinPalette } from './palette'

interface EyeStyle {
  feminine: boolean
  iris: number
  brow: number
}

// 10 eye styles matching src/content/manor-owner.json.
// Resolved into shared parts.ts mould()/printFace() parameters so the manor owner
// uses the exact same minifigure face pipeline as all 30 harbor managers.
const EYE_STYLES: Record<string, EyeStyle> = {
  eyes_f1_emerald:     { feminine: true,  iris: 0x3eb368, brow: 0x6a4b38 },
  eyes_f2_sakura:      { feminine: true,  iris: 0xe27a9a, brow: 0x6d4745 },
  eyes_f3_skyblue:     { feminine: true,  iris: 0x4ba9ea, brow: 0x544943 },
  eyes_f4_honey:       { feminine: true,  iris: 0xdca03f, brow: 0x6a4935 },
  eyes_f5_amethyst:    { feminine: true,  iris: 0x996bd9, brow: 0x574454 },
  eyes_m1_olive:       { feminine: false, iris: 0x7da03b, brow: 0x523f30 },
  eyes_m2_amber_sharp: { feminine: false, iris: 0xe3942a, brow: 0x4d3527 },
  eyes_m3_silver_calm: { feminine: false, iris: 0x8ea4bd, brow: 0x4f5058 },
  eyes_m4_cobalt:      { feminine: false, iris: 0x3b7fd9, brow: 0x403a38 },
  eyes_m5_warm_brown:  { feminine: false, iris: 0xa66134, brow: 0x523929 },
}

export interface ManorOwnerFaceSpec {
  female: boolean
  brow: number
  faceOptions: FaceOptions
}

export function resolveManorOwnerFaceSpec(
  eyesId: string,
  expression: ManorOwnerExpression,
  skin: SkinPalette,
  bodyType: ManorOwnerBodyType,
): ManorOwnerFaceSpec {
  const style = EYE_STYLES[eyesId]
  if (!style) {
    throw new Error(`Unknown manor owner eyes: ${eyesId}`)
  }

  return {
    female: style.feminine || bodyType === 'body_b',
    brow: style.brow,
    faceOptions: {
      expression,
      iris: style.iris,
      skin: skin.skin,
      blush: skin.blush,
      lip: skin.lip,
      tongue: skin.tongue,
    },
  }
}

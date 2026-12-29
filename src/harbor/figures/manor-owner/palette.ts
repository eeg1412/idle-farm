export type ManorOwnerBodyType = 'body_a' | 'body_b'
export type ManorOwnerExpression = 'smile' | 'happy' | 'unhappy' | 'angry'

export interface SkinPalette {
  skin: number
  neck: number
  blush: number
  lip: number
  tongue: number
}

// 5 skin tones synced to src/content/manor-owner.json, tuned to match manager brick-style ABS lighting.
export const SKIN_PALETTES: Record<string, SkinPalette> = {
  porcelain: { skin: 0xffdbc2, neck: 0xf4c8aa, blush: 0xe37b5c, lip: 0xc25457, tongue: 0xec8e89 },
  peach:     { skin: 0xf6c099, neck: 0xe7aa81, blush: 0xdc7356, lip: 0xb64b4f, tongue: 0xe2807a },
  wheat:     { skin: 0xe3a87e, neck: 0xd19267, blush: 0xcc694e, lip: 0xa44448, tongue: 0xd4746e },
  caramel:   { skin: 0xd49164, neck: 0xbf7d52, blush: 0xbe5e46, lip: 0x923c40, tongue: 0xc46761 },
  cocoa:     { skin: 0xa46949, neck: 0x8e5639, blush: 0xa64e3e, lip: 0x7c3438, tongue: 0xb05b56 },
}

export const VALID_EXPRESSIONS: ReadonlySet<ManorOwnerExpression> = new Set([
  'smile',
  'happy',
  'unhappy',
  'angry',
])

// Synced to closedCrown: true entries in src/content/manor-owner.json.
export const CLOSED_CROWN_HEADWEAR_IDS: ReadonlySet<string> = new Set([
  'headwear_f1_straw_hat',
  'headwear_f4_lace_bonnet',
  'headwear_f10_matcha_beret',
  'headwear_m2_cowboy_straw',
  'headwear_m3_bucket_hat',
  'headwear_m5_deerstalker',
  'headwear_a2_sheep_bonnet',
  'headwear_a4_puppy_beret',
  'headwear_a5_hamster_hat',
  'headwear_fr1_peach_beret',
  'headwear_fr2_lemon_cap',
  'headwear_oc2_captain_cap',
  'headwear_oc3_jellyfish_beret',
  'headwear_sn2_spring_cap',
  'headwear_sn5_autumn_beret',
  'headwear_sn6_autumn_cap',
  'headwear_sn7_winter_beanie',
  'headwear_sn8_winter_ushanka',
])

// Synced to overOutfit: true entries in src/content/manor-owner.json.
export const SHOES_OVER_OUTFIT_IDS: ReadonlySet<string> = new Set([
  'shoes_m2_riding_boots',
])

export function resolveSkinPalette(skinId: string): SkinPalette {
  const palette = SKIN_PALETTES[skinId]
  if (!palette) {
    throw new Error(`Unknown manor owner skin: ${skinId}`)
  }
  return palette
}

export function resolveExpression(expression?: string): ManorOwnerExpression {
  const value = expression ?? 'smile'
  if (!VALID_EXPRESSIONS.has(value as ManorOwnerExpression)) {
    throw new Error(`Unknown manor owner expression: ${value}`)
  }
  return value as ManorOwnerExpression
}

export function isClosedCrownHeadwear(headwearId: string | null): boolean {
  return headwearId !== null && CLOSED_CROWN_HEADWEAR_IDS.has(headwearId)
}

export function isShoesOverOutfit(shoesId: string): boolean {
  return SHOES_OVER_OUTFIT_IDS.has(shoesId)
}

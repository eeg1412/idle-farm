import manorOwnerData from '../content/manor-owner.json' with { type: 'json' };
import { houseNameWeight, stripControlChars, truncateByWeight } from './house-interior.ts';

export type ManorBodyType = 'body_a' | 'body_b';
export type ManorSkinId = 'porcelain' | 'peach' | 'wheat' | 'caramel' | 'cocoa';
export type ManorExpressionId = 'smile' | 'happy' | 'unhappy' | 'angry';

export type ManorOwnerAppearance = {
  bodyType: ManorBodyType;
  skin: ManorSkinId;
  eyes: string;
  hair: string;
  outfit: string;
  shoes: string;
  headwear: string | null;
};

export type ManorProfile = {
  completed: boolean;
  ownerName?: string;
  estateName?: string;
  appearance: ManorOwnerAppearance;
};

export type ManorProfileInput = {
  ownerName?: string | null;
  estateName?: string | null;
  appearance: ManorOwnerAppearance;
};

export const MANOR_NAME_MAX_WEIGHT = 20;

const bodyTypeList: readonly ManorBodyType[] = ['body_a', 'body_b'];
const bodyTypeSet = new Set<ManorBodyType>(bodyTypeList);

export const manorOwnerCatalog = {
  ...manorOwnerData,
  bodyTypes: bodyTypeList,
  bodyTypeIds: bodyTypeSet,
  skinIds: new Set<ManorSkinId>(manorOwnerData.skins.map((item) => item.id as ManorSkinId)),
  eyesIds: new Set<string>(manorOwnerData.eyes.map((item) => item.id)),
  hairIds: new Set<string>(manorOwnerData.hair.map((item) => item.id)),
  outfitIds: new Set<string>(manorOwnerData.outfits.map((item) => item.id)),
  shoesIds: new Set<string>(manorOwnerData.shoes.map((item) => item.id)),
  headwearIds: new Set<string>(manorOwnerData.headwear.map((item) => item.id)),
  expressionIds: new Set<ManorExpressionId>(manorOwnerData.expressions as ManorExpressionId[]),
};

export const manorNameWeight = houseNameWeight;

export function truncateManorName(value: string): string {
  return truncateByWeight(value, MANOR_NAME_MAX_WEIGHT);
}

export function defaultManorAppearance(): ManorOwnerAppearance {
  const base = manorOwnerData.defaultAppearance;
  return {
    bodyType: base.bodyType as ManorBodyType,
    skin: base.skin as ManorSkinId,
    eyes: base.eyes,
    hair: base.hair,
    outfit: base.outfit,
    shoes: base.shoes,
    headwear: base.headwear ?? null,
  };
}

export function newManorProfile(rng: () => number = Math.random): ManorProfile {
  return {
    completed: false,
    appearance: randomManorAppearance(rng),
  };
}

export function legacyManorProfile(): ManorProfile {
  return {
    completed: true,
    appearance: defaultManorAppearance(),
  };
}

export function normalizeManorName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = stripControlChars(raw).trim();
  if (!cleaned || houseNameWeight(cleaned) > MANOR_NAME_MAX_WEIGHT) return null;
  return cleaned;
}

export function normalizeManorAppearance(raw: unknown): ManorOwnerAppearance | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const candidate = raw as Record<string, unknown>;
  const { bodyType, skin, eyes, hair, outfit, shoes, headwear } = candidate;
  if (typeof bodyType !== 'string' || !manorOwnerCatalog.bodyTypeIds.has(bodyType as ManorBodyType)) return null;
  if (typeof skin !== 'string' || !manorOwnerCatalog.skinIds.has(skin as ManorSkinId)) return null;
  if (typeof eyes !== 'string' || !manorOwnerCatalog.eyesIds.has(eyes)) return null;
  if (typeof hair !== 'string' || !manorOwnerCatalog.hairIds.has(hair)) return null;
  if (typeof outfit !== 'string' || !manorOwnerCatalog.outfitIds.has(outfit)) return null;
  if (typeof shoes !== 'string' || !manorOwnerCatalog.shoesIds.has(shoes)) return null;
  if (headwear !== null && (typeof headwear !== 'string' || !manorOwnerCatalog.headwearIds.has(headwear))) return null;
  return {
    bodyType: bodyType as ManorBodyType,
    skin: skin as ManorSkinId,
    eyes,
    hair,
    outfit,
    shoes,
    headwear,
  };
}

export function sanitizeManorAppearance(raw: unknown): ManorOwnerAppearance {
  const fallback = defaultManorAppearance();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fallback;
  const candidate = raw as Record<string, unknown>;
  const bodyType = typeof candidate.bodyType === 'string' && manorOwnerCatalog.bodyTypeIds.has(candidate.bodyType as ManorBodyType)
    ? (candidate.bodyType as ManorBodyType) : fallback.bodyType;
  const skin = typeof candidate.skin === 'string' && manorOwnerCatalog.skinIds.has(candidate.skin as ManorSkinId)
    ? (candidate.skin as ManorSkinId) : fallback.skin;
  const eyes = typeof candidate.eyes === 'string' && manorOwnerCatalog.eyesIds.has(candidate.eyes)
    ? candidate.eyes : fallback.eyes;
  const hair = typeof candidate.hair === 'string' && manorOwnerCatalog.hairIds.has(candidate.hair)
    ? candidate.hair : fallback.hair;
  const outfit = typeof candidate.outfit === 'string' && manorOwnerCatalog.outfitIds.has(candidate.outfit)
    ? candidate.outfit : fallback.outfit;
  const shoes = typeof candidate.shoes === 'string' && manorOwnerCatalog.shoesIds.has(candidate.shoes)
    ? candidate.shoes : fallback.shoes;
  let headwear: string | null = fallback.headwear;
  if (candidate.headwear === null) {
    headwear = null;
  } else if (typeof candidate.headwear === 'string' && manorOwnerCatalog.headwearIds.has(candidate.headwear)) {
    headwear = candidate.headwear;
  }
  return { bodyType, skin, eyes, hair, outfit, shoes, headwear };
}

export function sameManorAppearance(
  a: ManorOwnerAppearance | null | undefined,
  b: ManorOwnerAppearance | null | undefined,
): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  return a.bodyType === b.bodyType &&
    a.skin === b.skin &&
    a.eyes === b.eyes &&
    a.hair === b.hair &&
    a.outfit === b.outfit &&
    a.shoes === b.shoes &&
    a.headwear === b.headwear;
}

function pickRandom<T>(list: readonly T[], rng: () => number): T {
  const raw = Math.floor(rng() * list.length);
  const index = raw < 0 ? 0 : raw >= list.length ? list.length - 1 : raw;
  return list[index];
}

export function randomManorAppearance(rng: () => number = Math.random): ManorOwnerAppearance {
  const noHeadwear = rng() < 0.2;
  return {
    bodyType: pickRandom(bodyTypeList, rng),
    skin: pickRandom(manorOwnerData.skins, rng).id as ManorSkinId,
    eyes: pickRandom(manorOwnerData.eyes, rng).id,
    hair: pickRandom(manorOwnerData.hair, rng).id,
    outfit: pickRandom(manorOwnerData.outfits, rng).id,
    shoes: pickRandom(manorOwnerData.shoes, rng).id,
    headwear: noHeadwear ? null : pickRandom(manorOwnerData.headwear, rng).id,
  };
}

function parseOptionalManorName(raw: unknown): { ok: true; value?: string } | { ok: false } {
  if (raw === undefined || raw === null || raw === '') return { ok: true };
  const normalized = normalizeManorName(raw);
  if (normalized === null) return { ok: false };
  return { ok: true, value: normalized };
}

export function updateManorProfile(world: any, input: ManorProfileInput): boolean {
  if (!world || typeof world !== 'object' || !input || typeof input !== 'object' || Array.isArray(input)) {
    return false;
  }
  const appearance = normalizeManorAppearance(input.appearance);
  if (!appearance) return false;
  const owner = parseOptionalManorName(input.ownerName);
  if (!owner.ok) return false;
  const estate = parseOptionalManorName(input.estateName);
  if (!estate.ok) return false;
  world.manorProfile = {
    completed: true,
    ...(owner.value ? { ownerName: owner.value } : {}),
    ...(estate.value ? { estateName: estate.value } : {}),
    appearance: { ...appearance },
  };
  return true;
}

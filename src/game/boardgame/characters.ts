import { managerDefaultGenders, managerIds } from '../manager-roster.ts';
import type { ManagerGender, ManagerRoleId } from '../manager-roster.ts';
import type { LudoCharacterProfile, LudoStyle } from './types.ts';

function profile(
  role: ManagerRoleId,
  gender: ManagerGender,
  style: LudoStyle,
): LudoCharacterProfile {
  return Object.freeze({ role, gender, style });
}

/**
 * Exhaustive Ludo AI personality profiles for all 17 manager roles x 2 genders (34 characters).
 * Only encodes implicit playstyle (`aggressive` / `cautious` / `balanced`); no difficulty tier.
 */
export const LUDO_CHARACTER_PROFILES: Readonly<
  Record<ManagerRoleId, Readonly<Record<ManagerGender, LudoCharacterProfile>>>
> = Object.freeze({
  tasks: Object.freeze({
    female: profile('tasks', 'female', 'balanced'),
    male: profile('tasks', 'male', 'cautious'),
  }),
  estate: Object.freeze({
    female: profile('estate', 'female', 'balanced'),
    male: profile('estate', 'male', 'aggressive'),
  }),
  livestock: Object.freeze({
    female: profile('livestock', 'female', 'aggressive'),
    male: profile('livestock', 'male', 'balanced'),
  }),
  field: Object.freeze({
    female: profile('field', 'female', 'cautious'),
    male: profile('field', 'male', 'cautious'),
  }),
  mine: Object.freeze({
    female: profile('mine', 'female', 'cautious'),
    male: profile('mine', 'male', 'cautious'),
  }),
  fish: Object.freeze({
    female: profile('fish', 'female', 'aggressive'),
    male: profile('fish', 'male', 'balanced'),
  }),
  processing: Object.freeze({
    female: profile('processing', 'female', 'aggressive'),
    male: profile('processing', 'male', 'cautious'),
  }),
  refining: Object.freeze({
    female: profile('refining', 'female', 'cautious'),
    male: profile('refining', 'male', 'aggressive'),
  }),
  warehouse: Object.freeze({
    female: profile('warehouse', 'female', 'balanced'),
    male: profile('warehouse', 'male', 'cautious'),
  }),
  research: Object.freeze({
    female: profile('research', 'female', 'aggressive'),
    male: profile('research', 'male', 'cautious'),
  }),
  merchant: Object.freeze({
    female: profile('merchant', 'female', 'aggressive'),
    male: profile('merchant', 'male', 'balanced'),
  }),
  orders: Object.freeze({
    female: profile('orders', 'female', 'aggressive'),
    male: profile('orders', 'male', 'balanced'),
  }),
  construction: Object.freeze({
    female: profile('construction', 'female', 'aggressive'),
    male: profile('construction', 'male', 'balanced'),
  }),
  commerce: Object.freeze({
    female: profile('commerce', 'female', 'aggressive'),
    male: profile('commerce', 'male', 'cautious'),
  }),
  entertainment: Object.freeze({
    female: profile('entertainment', 'female', 'aggressive'),
    male: profile('entertainment', 'male', 'cautious'),
  }),
  house: Object.freeze({
    female: profile('house', 'female', 'aggressive'),
    male: profile('house', 'male', 'balanced'),
  }),
  robot: Object.freeze({
    female: profile('robot', 'female', 'balanced'),
    male: profile('robot', 'male', 'cautious'),
  }),
});

export function getLudoProfile(
  role: ManagerRoleId,
  gender: ManagerGender,
): LudoCharacterProfile {
  return LUDO_CHARACTER_PROFILES[role][gender];
}

export function getActiveLudoCharacters(
  world: { managers?: { roles?: Record<string, { gender?: string }> } } | null | undefined,
): LudoCharacterProfile[] {
  return managerIds.map((role) => {
    const rawGender = world?.managers?.roles?.[role]?.gender;
    const gender: ManagerGender =
      rawGender === 'male'
        ? 'male'
        : rawGender === 'female'
          ? 'female'
          : managerDefaultGenders[role];
    return LUDO_CHARACTER_PROFILES[role][gender];
  });
}

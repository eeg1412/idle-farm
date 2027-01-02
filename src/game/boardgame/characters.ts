import { managerDefaultGenders, managerIds } from '../manager-roster.ts';
import type { ManagerGender, ManagerRoleId } from '../manager-roster.ts';
import type {
  LudoCharacterProfile,
  LudoStyle,
  ReversiCharacterProfile,
  ReversiDifficulty,
} from './types.ts';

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

/**
 * Exhaustive Reversi skill tiers (1–4) for all 17 manager roles x 2 genders (34 characters).
 * Paired with `LUDO_CHARACTER_PROFILES` playstyles (`aggressive` / `cautious` / `balanced`).
 */
export const REVERSI_CHARACTER_DIFFICULTIES: Readonly<
  Record<ManagerRoleId, Readonly<Record<ManagerGender, ReversiDifficulty>>>
> = Object.freeze({
  tasks: Object.freeze({ female: 3, male: 4 }),
  estate: Object.freeze({ female: 3, male: 2 }),
  livestock: Object.freeze({ female: 1, male: 1 }),
  field: Object.freeze({ female: 2, male: 2 }),
  mine: Object.freeze({ female: 4, male: 3 }),
  fish: Object.freeze({ female: 3, male: 1 }),
  processing: Object.freeze({ female: 3, male: 2 }),
  refining: Object.freeze({ female: 3, male: 3 }),
  warehouse: Object.freeze({ female: 4, male: 2 }),
  research: Object.freeze({ female: 2, male: 4 }),
  merchant: Object.freeze({ female: 3, male: 4 }),
  orders: Object.freeze({ female: 2, male: 2 }),
  construction: Object.freeze({ female: 2, male: 1 }),
  commerce: Object.freeze({ female: 1, male: 4 }),
  entertainment: Object.freeze({ female: 3, male: 4 }),
  house: Object.freeze({ female: 3, male: 3 }),
  robot: Object.freeze({ female: 3, male: 4 }),
});

export function getReversiDifficulty(
  role: ManagerRoleId,
  gender: ManagerGender,
): ReversiDifficulty {
  return REVERSI_CHARACTER_DIFFICULTIES[role][gender];
}

export function getReversiProfile(
  role: ManagerRoleId,
  gender: ManagerGender,
): ReversiCharacterProfile {
  const base = LUDO_CHARACTER_PROFILES[role][gender];
  return Object.freeze({
    ...base,
    difficulty: REVERSI_CHARACTER_DIFFICULTIES[role][gender],
  });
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

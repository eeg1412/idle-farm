import { managerDefaultGenders, managerIds } from '../manager-roster.ts';
import type { ManagerGender, ManagerRoleId } from '../manager-roster.ts';

export type MahjongStyleId =
  | 'riichiAttack'
  | 'openSpeed'
  | 'ironDefense'
  | 'bigHand'
  | 'balanced'
  | 'scientific';

export type MahjongDifficulty = 1 | 2 | 3 | 4;

export type MahjongCharacterProfile = {
  readonly role: ManagerRoleId;
  readonly gender: ManagerGender;
  readonly style: MahjongStyleId;
  readonly difficulty: MahjongDifficulty;
};

function profile(
  role: ManagerRoleId,
  gender: ManagerGender,
  style: MahjongStyleId,
  difficulty: MahjongDifficulty,
): MahjongCharacterProfile {
  return Object.freeze({ role, gender, style, difficulty });
}

export const MAHJONG_CHARACTER_PROFILES: Readonly<
  Record<ManagerRoleId, Readonly<Record<ManagerGender, MahjongCharacterProfile>>>
> = Object.freeze({
  tasks: Object.freeze({
    female: profile('tasks', 'female', 'balanced', 3),
    male: profile('tasks', 'male', 'scientific', 4),
  }),
  estate: Object.freeze({
    female: profile('estate', 'female', 'balanced', 3),
    male: profile('estate', 'male', 'riichiAttack', 3),
  }),
  livestock: Object.freeze({
    female: profile('livestock', 'female', 'openSpeed', 1),
    male: profile('livestock', 'male', 'balanced', 1),
  }),
  field: Object.freeze({
    female: profile('field', 'female', 'ironDefense', 2),
    male: profile('field', 'male', 'ironDefense', 3),
  }),
  mine: Object.freeze({
    female: profile('mine', 'female', 'ironDefense', 4),
    male: profile('mine', 'male', 'ironDefense', 3),
  }),
  fish: Object.freeze({
    female: profile('fish', 'female', 'riichiAttack', 3),
    male: profile('fish', 'male', 'bigHand', 2),
  }),
  processing: Object.freeze({
    female: profile('processing', 'female', 'openSpeed', 3),
    male: profile('processing', 'male', 'balanced', 2),
  }),
  refining: Object.freeze({
    female: profile('refining', 'female', 'bigHand', 3),
    male: profile('refining', 'male', 'bigHand', 4),
  }),
  warehouse: Object.freeze({
    female: profile('warehouse', 'female', 'scientific', 4),
    male: profile('warehouse', 'male', 'ironDefense', 2),
  }),
  research: Object.freeze({
    female: profile('research', 'female', 'bigHand', 2),
    male: profile('research', 'male', 'scientific', 4),
  }),
  merchant: Object.freeze({
    female: profile('merchant', 'female', 'openSpeed', 4),
    male: profile('merchant', 'male', 'balanced', 4),
  }),
  orders: Object.freeze({
    female: profile('orders', 'female', 'riichiAttack', 2),
    male: profile('orders', 'male', 'balanced', 3),
  }),
  construction: Object.freeze({
    female: profile('construction', 'female', 'bigHand', 2),
    male: profile('construction', 'male', 'openSpeed', 1),
  }),
  commerce: Object.freeze({
    female: profile('commerce', 'female', 'openSpeed', 2),
    male: profile('commerce', 'male', 'scientific', 4),
  }),
  entertainment: Object.freeze({
    female: profile('entertainment', 'female', 'riichiAttack', 3),
    male: profile('entertainment', 'male', 'scientific', 4),
  }),
  house: Object.freeze({
    female: profile('house', 'female', 'openSpeed', 3),
    male: profile('house', 'male', 'balanced', 3),
  }),
  robot: Object.freeze({
    female: profile('robot', 'female', 'scientific', 3),
    male: profile('robot', 'male', 'scientific', 4),
  }),
});

export function getMahjongProfile(
  role: ManagerRoleId,
  gender: ManagerGender,
): MahjongCharacterProfile {
  return MAHJONG_CHARACTER_PROFILES[role][gender];
}

export function getActiveManorCharacters(
  world: { managers?: { roles?: Record<string, { gender?: string }> } } | null | undefined,
): MahjongCharacterProfile[] {
  return managerIds.map((role) => {
    const rawGender = world?.managers?.roles?.[role]?.gender;
    const gender: ManagerGender =
      rawGender === 'male'
        ? 'male'
        : rawGender === 'female'
          ? 'female'
          : managerDefaultGenders[role];
    return MAHJONG_CHARACTER_PROFILES[role][gender];
  });
}

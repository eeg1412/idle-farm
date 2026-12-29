export const managerIds = Object.freeze(['tasks', 'estate', 'livestock', 'field', 'mine', 'fish',
  'processing', 'refining', 'warehouse', 'research', 'merchant', 'orders', 'construction', 'commerce',
  'entertainment', 'house', 'robot'] as const);
export type ManagerRoleId = (typeof managerIds)[number];
export type ManagerGender = 'female' | 'male';
// New saves start with as many women as men, the shift robot aside.
export const managerDefaultGenders: Readonly<Record<ManagerRoleId, ManagerGender>> = Object.freeze({
  tasks: 'female',
  estate: 'male',
  livestock: 'female',
  field: 'male',
  mine: 'female',
  fish: 'male',
  processing: 'female',
  refining: 'male',
  warehouse: 'female',
  research: 'male',
  merchant: 'female',
  orders: 'male',
  construction: 'female',
  commerce: 'male',
  entertainment: 'female',
  house: 'male',
  robot: 'female',
});

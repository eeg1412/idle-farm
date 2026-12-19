type CropDecoration = { id: string, type: 'tree' | 'bed' };

function entries(type: CropDecoration['type'], ids: string[]) {
  return ids.map(id => [`crop${id}`, { id, type }] as const);
}

// Each crop has its own permanent style and stock. Availability follows research directly.
export const cropDecorations: ReadonlyMap<string, CropDecoration> = new Map([
  // Classify by mature plant shape. Osmanthus (C08) grows as a flowering tree.
  ...entries('tree', [
    'C05', 'C08', 'C09', 'C11', 'C12', 'C23', 'C24', 'C25', 'C26', 'C27', 'C28', 'C29', 'C30',
    'C31', 'C32', 'C43', 'C44', 'C45', 'C46', 'C49', 'C67', 'C68', 'C83', 'C87',
  ]),
  ...entries('bed', ['C53', 'C62', 'C64', 'C65', 'C77', 'C85', 'C86']),
]);

export function cropDecorationKinds(type: CropDecoration['type']) {
  return [...cropDecorations].filter(([, crop]) => crop.type === type).map(([kind]) => kind);
}

export function decorationUnlocked(kind: string, unlocked: readonly string[]): boolean {
  const crop = cropDecorations.get(kind);
  return !crop || unlocked.includes(crop.id);
}

// Use the same planting environment on the map and on production cards.
// Harvest mode is independent: timber is cut down, vegetables can bear again.
const timber = new Set(['C69', 'C70', 'C71', 'C72', 'C73']);
const orchard = new Set([
  'C05', 'C08', 'C09', 'C11', 'C12',
  'C23', 'C24', 'C25', 'C26', 'C27', 'C28', 'C29', 'C30', 'C31', 'C32',
  'C43', 'C44', 'C45', 'C46', 'C49', 'C67', 'C68', ...timber, 'C82', 'C83', 'C87',
]);
const paddy = new Set(['C13', 'C14', 'C22']);

// Production card artwork. Keep the water independent of the sandy bed.
const sky = 'art/plot/sky.webp';
export const fieldScenePaths = {
  soil: { sky, ground: 'art/plot/ground.webp' },
  orchard: { sky, ground: 'art/plot/orchard.webp' },
  paddy: { sky, ground: 'art/plot/paddy-bed.webp', water: 'art/plot/paddy-water.webp' },
};
export const paddyOpacity = 0.78;
// C22 mature.webp is 205 × 189. The rhizome starts below the stems at y=162.
export const lotusWaterline = 162;

export function cropSurface(id) {
  if (paddy.has(id)) return 'paddy';
  return orchard.has(id) ? 'orchard' : 'soil';
}

export function hasSprinkler(id) {
  return !paddy.has(id) && !timber.has(id);
}

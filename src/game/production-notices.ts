// Display projections and save drafts both replay the time since the committed
// world. Fork the same totals for each so replaying a batch adds no visible delta.
// Only tracked foreground worlds participate. Nothing is attached to save data.
const totals = new WeakMap();

export function trackProduction(source, draft) {
  totals.set(draft, new Map(totals.get(source)));
}

export function recordProduction(world, kind, index, id, count) {
  const lines = totals.get(world);
  if (!lines) return;
  const key = kind + index;
  const previous = lines.get(key);
  lines.set(key, { id, amount: previous?.id === id ? previous.amount + count : count });
}

export function productionTotals(world) {
  return totals.get(world);
}

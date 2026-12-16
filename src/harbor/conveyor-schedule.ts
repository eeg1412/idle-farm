// Conveyor pacing of the harbour's workshop lines. Display only: it never changes the economy.

function randomSequence(key) {
  let seed = 2166136261;
  for (const character of key) seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Economy quantities are BigInt (or their decimal strings). Display counts are capped before
// becoming Numbers: any count above the cap is far beyond the densest pace a batch can show.
const countCap = 1_000_000_000n;
export function workshopDisplayCount(value) {
  try {
    const count = BigInt(value ?? 0);
    return count <= 0n ? 0 : Number(count > countCap ? countCap : count);
  } catch {
    return 0;
  }
}

// Output pace: spread `count` items evenly over `duration` ms, but never closer than `gap`
// logical px at belt `speed`. Past that density the belt runs continuously at `gap` and shows
// fewer items.
export function workshopConveyorPace(count, duration, speed, gap) {
  if (!(count > 0) || !(duration > 0)) return { count: 0, interval: 0 };
  const even = duration / count;
  const tightest = gap / speed;
  if (even >= tightest) return { count, interval: even };
  return { count: Math.max(1, Math.floor(duration / tightest)), interval: tightest };
}

// Input schedule, front-loaded: every batch's items enter from wholly outside the left edge,
// the first one at batch start, then one per minimum gap (`interval` = gap / speed), so item k
// (1..count) reaches the machine at start + travel + (k − 1)·interval. Only items that reach the
// machine by the batch end are shown, so nothing appears or vanishes mid-belt: count =
// min(total, floor((duration − travel) / interval) + 1), and 0 when duration < travel.
export function workshopInputSchedule(total, duration, speed, gap, travel) {
  const interval = gap / speed;
  if (!(total > 0) || !(duration >= travel)) return { count: 0, interval, travel };
  return { count: Math.min(total, Math.floor((duration - travel) / interval) + 1), interval, travel };
}

// Scale the real per-material counts to the shown count (largest remainder, every material
// kept once when there is room), so a saturated belt still carries the batch's material mix.
function materialQuotas(counts, total, shown) {
  if (shown >= total) return counts;
  const reserved = shown >= counts.length ? 1 : 0;
  const spread = shown - reserved * counts.length;
  const shares = counts.map(([id, count], index) => {
    const exact = spread * count / total;
    return { id, index, quota: reserved + Math.floor(exact), rest: exact - Math.floor(exact) };
  });
  let left = shown - shares.reduce((sum, { quota }) => sum + quota, 0);
  for (const share of [...shares].sort((a, b) => b.rest - a.rest || a.index - b.index)) {
    if (left <= 0) break;
    share.quota += 1;
    left -= 1;
  }
  return shares.filter(({ quota }) => quota > 0).map(({ id, quota }) => [id, quota]);
}

const gcd = (a, b) => b ? gcd(b, a % b) : a;

// Stable mixed order of an exact multiset without building it: an affine permutation of the
// slots (offset from the recipe and batch start) indexes the cumulative material buckets.
export function workshopMaterialMix(counts, recipeId, start, shown) {
  const total = counts.reduce((sum, [, count]) => sum + count, 0);
  if (!(shown > 0) || !total) return () => undefined;
  const quotas = materialQuotas(counts, total, shown);
  const random = randomSequence(recipeId + ':' + start);
  let step = Math.max(1, Math.round(shown * 0.6180339887));
  while (gcd(step, shown) !== 1) step += 1;
  const offset = Math.floor(random() * shown);
  return (slot) => {
    let bucket = (step * slot + offset) % shown;
    for (const [id, quota] of quotas) {
      if (bucket < quota) return id;
      bucket -= quota;
    }
    return quotas.at(-1)[0];
  };
}

const outputMemoryMs = 60_000;
const outputWindowLimit = 4;
const batchInputs = (inputs) => Object.entries(inputs ?? {})
  .map(([id, value]) => [id, workshopDisplayCount(value)]).filter(([, count]: any[]) => count > 0);

// Read activity from the existing station snapshots. An expired batch can still
// be attached to the last snapshot, so the animation waits for a rollover.
// `motion.batch` keeps the running batch's capped input counts and amount; each settled batch
// leaves an output window { start: its end, duration, amount } in `motion.outputs`.
export function syncWorkshopMotion(motion, station, clock) {
  const id = station?.batch?.id ?? station?.recipe;
  if (!id || id !== motion.id) return false;
  const previous = motion.batch;
  const batch = station.batch;
  const next = batch?.id === id && batch.end > batch.start ? batch : undefined;
  const sameBatch = previous && next && previous.start === next.start && previous.end === next.end;
  const lastClock = motion.lastClock ?? next?.start ?? clock;
  const observedClock = Math.max(lastClock, clock);
  motion.clock ??= 0;
  if (previous) motion.clock += Math.max(0, Math.min(clock, previous.end) - Math.max(lastClock, previous.start));
  if (!sameBatch) {
    if (next) {
      const from = Math.max(next.start, Math.min(lastClock, previous?.end ?? next.start));
      motion.clock += Math.max(0, Math.min(observedClock, next.end) - from);
    }
    if (previous && clock >= previous.end && (!next || next.start >= previous.end)) {
      motion.outputs = [...motion.outputs ?? [], {
        start: previous.end, duration: previous.end - previous.start, amount: previous.amount ?? 0,
      }].filter(({ start, duration }) => clock - start - duration < outputMemoryMs).slice(-outputWindowLimit);
    }
    motion.batch = next && { start: next.start, end: next.end,
      amount: workshopDisplayCount(next.amount), inputs: batchInputs(next.inputs) };
  } else {
    motion.batch.amount = workshopDisplayCount(next.amount);
  }
  motion.lastClock = observedClock;
  return Boolean(next && clock >= next.start && clock < next.end);
}

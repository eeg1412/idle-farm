import { accountRandom } from './account-random.ts';
import { advanceSingleProductionSlot, capsuleKinds, grantCapsules } from './capsules.ts';
import { recordDailyEvent } from './daily-task-pool.ts';
import { localCalendarDay, validCalendarDay } from './market.ts';
import { advanceWorld, settleProduction } from './world.ts';

export const estateSurpriseDailyCap = 6;
export const estateSurpriseCooldownMinMs = 600_000;
export const estateSurpriseCooldownMaxMs = 900_000;

const capsuleAmounts = [30n, 40n, 50n, 60n];
const researchAmounts = [40n, 50n, 60n, 70n, 80n];
const shellAmounts = [50n, 100n, 150n];
const progressDurations = [60_000, 90_000, 120_000];
const cooldownSecondChoices = BigInt((estateSurpriseCooldownMaxMs - estateSurpriseCooldownMinMs) / 1000 + 1);

export function newEstateSurprise(day) {
  return { day, claimed: 0, readyAtMs: 0, sequence: 0 };
}

export function normalizeEstateSurprise(world) {
  const state = world.estateSurprise;
  if (state) {
    const { day, claimed, sequence } = state;
    // Records from before the wall-clock cooldown kept the remaining foreground time instead.
    const readyAtMs = Object.hasOwn(state, 'readyAtMs') ? state.readyAtMs
      : state.cooldownMs > 0 ? world.wallAnchorMs + state.cooldownMs : 0;
    return { day, claimed, readyAtMs, sequence };
  }
  const day = localCalendarDay(world.wallAnchorMs);
  // A legacy wall anchor outside the calendar range cannot generate an object until the day is valid.
  return newEstateSurprise(validCalendarDay(day) ? day : '1970-01-01');
}

export function syncEstateSurpriseDay(world) {
  const day = localCalendarDay(world.wallAnchorMs);
  const previous = world.estateSurprise;
  if (day === previous?.day || !validCalendarDay(day)) return false;
  world.estateSurprise = { ...newEstateSurprise(day), sequence: previous?.sequence ?? 0 };
  return true;
}

// A wall clock moved backwards leaves at most one full cooldown from the current wall anchor.
export function clampEstateSurpriseReady(world) {
  const state = world.estateSurprise;
  const latest = world.wallAnchorMs + estateSurpriseCooldownMaxMs;
  if (!state || !(state.readyAtMs > latest)) return false;
  world.estateSurprise = { ...state, readyAtMs: latest };
  return true;
}

// A new farm's first balloon crate comes one cooldown (10–15 minutes) after the introduction ends,
// like every later one, not the moment the map opens.
export function deferEstateSurprise(world) {
  syncEstateSurpriseDay(world);
  const state = world.estateSurprise ?? normalizeEstateSurprise(world);
  const uniformBelow = accountRandom(world.accountSeed, 'estate-surprise-first', BigInt(state.sequence));
  const cooldownMs = estateSurpriseCooldownMinMs + Number(uniformBelow(cooldownSecondChoices)) * 1000;
  world.estateSurprise = { ...state, readyAtMs: Math.max(state.readyAtMs, world.wallAnchorMs + cooldownMs) };
}

export function canSpawnEstateSurprise(world) {
  const state = world.estateSurprise;
  return world.introPending !== true && !!state && state.claimed < estateSurpriseDailyCap &&
    state.readyAtMs <= world.wallAnchorMs && state.day === localCalendarDay(world.wallAnchorMs) &&
    Number.isSafeInteger(state.sequence + 1);
}

function productionSlots(world, kind) {
  return kind === 'I' || kind === 'P' ? world.stations[kind] : world.facilities[kind];
}

function runningProductionSlots(world) {
  const runningSlots = [];
  for (const slotKind of capsuleKinds) {
    for (const [index, slot] of productionSlots(world, slotKind).entries()) {
      if (slot.recipe && slot.batch) runningSlots.push({ slotKind, index, itemId: slot.batch.id });
    }
  }
  return runningSlots;
}

export function claimEstateSurprise(world) {
  const previous = world.estateSurprise;
  const changedDay = syncEstateSurpriseDay(world);
  if ((previous && changedDay) || !canSpawnEstateSurprise(world)) return { ok: false };

  // Normal actions advance to the current instant first. Direct callers can also supply a batch
  // due exactly at that instant, so settle the normal timeline before evaluating eligible slots.
  if (capsuleKinds.some((kind) => productionSlots(world, kind).some((slot) => slot.batch?.end === world.clockMs))) {
    advanceWorld(world, world.clockMs);
  }
  settleProduction(world);
  const runningSlots = runningProductionSlots(world);
  const state = world.estateSurprise;
  const uniformBelow = accountRandom(world.accountSeed, 'estate-surprise', BigInt(state.sequence));
  const kindRoll = uniformBelow(runningSlots.length ? 4n : 3n);

  let reward;
  if (kindRoll === 0n) {
    const amount = capsuleAmounts[Number(uniformBelow(BigInt(capsuleAmounts.length)))];
    grantCapsules(world, amount);
    reward = { kind: 'capsules', amount };
  } else if (kindRoll === 1n) {
    const amount = researchAmounts[Number(uniformBelow(BigInt(researchAmounts.length)))];
    world.basicResearchPoints = (world.basicResearchPoints ?? 0n) + amount;
    reward = { kind: 'research', amount };
  } else if (kindRoll === 2n) {
    const amount = shellAmounts[Number(uniformBelow(BigInt(shellAmounts.length)))];
    world.decorationShells += amount;
    reward = { kind: 'shells', amount };
  } else {
    const durationMs = progressDurations[Number(uniformBelow(BigInt(progressDurations.length)))];
    const target = runningSlots[Number(uniformBelow(BigInt(runningSlots.length)))];
    const progress = advanceSingleProductionSlot(world, target, durationMs);
    if (!progress) return { ok: false };
    reward = { kind: 'progress', itemId: target.itemId, durationMs, produced: progress.produced };
  }

  const cooldownMs = estateSurpriseCooldownMinMs + Number(uniformBelow(cooldownSecondChoices)) * 1000;
  world.estateSurprise = {
    ...state, claimed: state.claimed + 1, sequence: state.sequence + 1, readyAtMs: world.wallAnchorMs + cooldownMs,
  };
  recordDailyEvent(world, 'dailySurprise', 1);
  return { ok: true, ...reward };
}

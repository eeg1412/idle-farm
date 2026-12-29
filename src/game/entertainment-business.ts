import { commerceTrafficBonus } from './commerce.ts';
import { entertainmentKinds, isEntertainmentKind, type EntertainmentKind } from './entertainment-catalog.ts';
import { managerPassiveLevel } from './manager-affinity.ts';

// Platinum coins one placed entertainment building earns per day before bonuses.
export const entertainmentDailyBase = 72n;
export const entertainmentSettleMs = 3_600_000;
// Income is counted in 1/10,000 platinum coins, so every amount below is exact.
const shellScale = 10_000n;

export type EntertainmentBusinessState = {
  clockRemainderMs: number;
  shellFractionBp: number;
  lifetimeShells: bigint;
};

export type EntertainmentIncome = {
  placed: readonly EntertainmentKind[];
  managerBp: number;
  trafficBp: number;
  parking: number;
  tavern: number;
  tent: number;
  bonusBp: number;
  hourlyBpEach: bigint;
  hourlyBpTotal: bigint;
  dailyBpEach: bigint;
  dailyBpTotal: bigint;
  nextSettleMs: number;
};

export function newEntertainmentBusiness(): EntertainmentBusinessState {
  return { clockRemainderMs: 0, shellFractionBp: 0, lifetimeShells: 0n };
}

export function entertainmentIncome(world): EntertainmentIncome {
  const placed: EntertainmentKind[] = (world?.decorations ?? [])
    .map((item) => item?.kind)
    .filter(isEntertainmentKind)
    .sort((a, b) => entertainmentKinds.indexOf(a) - entertainmentKinds.indexOf(b));
  const { parking, tavern, tent, bonusBp: trafficBp } = commerceTrafficBonus(world);
  const managerBp = 500 * managerPassiveLevel(world, 'entertainment');
  const bonusBp = managerBp + trafficBp;
  const dailyBpEach = entertainmentDailyBase * BigInt(10_000 + bonusBp);
  // The daily base is a multiple of 24, so the hourly amount has no remainder.
  const hourlyBpEach = dailyBpEach / 24n;
  const count = BigInt(placed.length);
  return {
    placed, managerBp, trafficBp, parking, tavern, tent, bonusBp,
    hourlyBpEach, hourlyBpTotal: hourlyBpEach * count,
    dailyBpEach, dailyBpTotal: dailyBpEach * count,
    nextSettleMs: entertainmentSettleMs - (world?.entertainmentBusiness?.clockRemainderMs ?? 0),
  };
}

// Pays every full hour of the operating clock with the buildings and bonuses present at settlement.
// The state object is replaced, never written in place: projections share it with the saved world.
export function settleEntertainmentElapsed(world, elapsedMs: number): { shells: bigint } {
  if (!Number.isFinite(elapsedMs) || elapsedMs <= 0) return { shells: 0n };
  const state: EntertainmentBusinessState = world.entertainmentBusiness ?? newEntertainmentBusiness();
  const totalMs = state.clockRemainderMs + elapsedMs;
  const hours = Math.floor(totalMs / entertainmentSettleMs);
  const clockRemainderMs = totalMs % entertainmentSettleMs;
  const earnedBp = hours > 0 ? entertainmentIncome(world).hourlyBpTotal * BigInt(hours) : 0n;
  if (earnedBp === 0n) {
    world.entertainmentBusiness = { ...state, clockRemainderMs };
    return { shells: 0n };
  }
  const totalBp = BigInt(state.shellFractionBp) + earnedBp;
  const shells = totalBp / shellScale;
  world.entertainmentBusiness = {
    clockRemainderMs,
    shellFractionBp: Number(totalBp % shellScale),
    lifetimeShells: state.lifetimeShells + shells,
  };
  world.decorationShells = (world.decorationShells ?? 0n) + shells;
  return { shells };
}

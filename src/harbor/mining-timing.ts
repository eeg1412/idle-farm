// Mine cart timing.
// This module never reads or mutates the economic world.
// Minimum real batch time for the full trip (2 s entry/exit, 300 ms unload, 1 s stay).
// Shorter batches show only the arrival frame; the batch is never stretched.
export const minMiningAnimationMs = 5300;
export const miningTravelMs = 2000;
export const miningUnloadMs = 300;
export const miningDwellMs = 1000;

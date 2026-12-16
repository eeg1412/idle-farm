import harborCrops from '../../content/harbor-crops.json' with { type: 'json' };

type CropFacility = {
  batch?: { id: string; start: number; end: number } | null;
  planting?: { id: string; start: number | null; duration: number | null } | null;
};

export type CropFrame = { from: number; to: number; mix: number };

const empty = -1;
const bare = -2;
const mature = 4;
const fullCycle = [0, 1, 2, mature];
const shortCycle = [0, mature];
const adultCycle = [bare, mature];
const harvestFadeMs = 300;
const harvestGapMs = 30;

function still(stage: number): CropFrame {
  return { from: stage, to: stage, mix: 0 };
}

function blend(from: number, to: number, elapsed: number, duration: number): CropFrame {
  if (elapsed < 0) return still(from);
  if (elapsed >= duration) return still(to);
  const t = elapsed / duration;
  return { from, to, mix: t * t * (3 - 2 * t) };
}

export function cropPhase({ batch, planting }: CropFacility, clock: number): CropFrame {
  if (!batch) return still(mature);
  if (!Object.hasOwn(harborCrops, batch.id)) throw new Error(`Missing harbor crop registration ${batch.id}`);
  const retained = harborCrops[batch.id as keyof typeof harborCrops].harvestMode === 'retainedPlant';
  // A missing planting date in an older save cannot establish a juvenile crop.
  const plantedAt = planting?.start;
  const firstDuration = planting?.duration;
  const first = planting?.id === batch.id && plantedAt != null && firstDuration != null
    && clock < plantedAt + firstDuration;
  const duration = retained && first ? firstDuration : batch.end - batch.start;
  if (duration < 3000) return still(mature);
  const start = retained && first ? plantedAt : batch.start;
  const phase = Math.max(0, clock - start) % duration;

  const harvest = duration - harvestGapMs - harvestFadeMs;
  if (phase >= harvest) return blend(mature, retained ? bare : empty, phase - harvest, harvestFadeMs);
  const stages = retained && !first ? adultCycle : duration >= 5000 ? fullCycle : shortCycle;
  const step = duration / stages.length;
  // Centre growth on the boundary, leaving the start and harvest clear
  // even in a 5 s four-stage batch. A seek lands directly in the right pose.
  const window = Math.min(1200, step * .6);
  const index = Math.min(stages.length - 1, Math.floor((phase + window / 2) / step));
  if (index === 0) return first || retained ? still(stages[0]) : blend(empty, 0, phase, 200);
  return blend(stages[index - 1], stages[index], phase - (index * step - window / 2), window);
}

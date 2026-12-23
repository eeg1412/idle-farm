// Global BGM pool for the built-in oscillator synth: the Hiyori score set, split one module
// per track under ./bgm/. Each page refresh picks one track from bgmPool and loads only that
// chunk on demand. Beat/duration use quarter-note beats; attack uses seconds.

export interface BgmVoice {
  type: OscillatorType;
  level: number;
  attack: number;
  notes: [number, number, number][];
}

export interface BgmScore {
  title: string;
  bpm: number;
  beatsPerBar: number;
  loopBeats: number;
  voices: BgmVoice[];
}

export const bgmPool = [
  'research',
  'management',
  'warehouse',
  'merchant',
  'processing',
  'tasks',
  'orders',
  'livestock',
  'field',
  'fish',
] as const;

export type BgmTrackId = (typeof bgmPool)[number];

const bgmLoaders: Record<BgmTrackId, () => Promise<{ default: BgmScore }>> = {
  research: () => import('./bgm/research.ts'),
  management: () => import('./bgm/management.ts'),
  warehouse: () => import('./bgm/warehouse.ts'),
  merchant: () => import('./bgm/merchant.ts'),
  processing: () => import('./bgm/processing.ts'),
  tasks: () => import('./bgm/tasks.ts'),
  orders: () => import('./bgm/orders.ts'),
  livestock: () => import('./bgm/livestock.ts'),
  field: () => import('./bgm/field.ts'),
  fish: () => import('./bgm/fish.ts'),
};

export function pickGlobalBgmTrack(random: () => number = Math.random): BgmTrackId {
  const index = Math.min(bgmPool.length - 1, Math.max(0, Math.floor(random() * bgmPool.length)));
  return bgmPool[index];
}

export async function loadBgmTrack(id: BgmTrackId): Promise<BgmScore> {
  const mod = await bgmLoaders[id]();
  return mod.default;
}

// Mixing: multiplies every voice level so all tracks play at one loudness, that of the
// original hard-coded main-map tune (about -42 LKFS before the music bus). Measured from one
// loop rendered with the engine note envelope at 48 kHz, K-weighted (ITU-R BS.1770, ungated).
// Re-measure when a score changes. Retains all 13 scores including tracks kept outside bgmPool.
export const pageTrackGains: Record<string, number> = {
  farm: 0.288,
  field: 0.434,
  livestock: 0.471,
  fish: 0.326,
  mine: 0.324,
  processing: 0.265,
  refining: 0.605,
  warehouse: 0.502,
  orders: 0.457,
  merchant: 0.493,
  research: 0.322,
  management: 0.525,
  tasks: 0.420,
};

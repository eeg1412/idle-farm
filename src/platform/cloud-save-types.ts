// Shared by the sync client, src/main.ts and the view (docs/tasks/2026-12-28-cloud-save.md#冻结接口).
import type { SaveProgress } from '../game/save-comparison.ts';

export type CloudFailureCode = 'NET-OFFLINE' | 'NET-FAILED' | 'NET-TIMEOUT' | 'SRV-BUSY' | 'SRV-DISABLED'
  | 'APP-OUTDATED' | 'CREATE-LIMIT' | 'SAVE-NOT-FOUND' | 'SAVE-BROKEN' | 'SAVE-TOO-LARGE';

export type CloudResult = { ok: boolean; failure?: CloudFailureCode };

export type CloudSaveState = {
  linked: boolean;
  // 16 characters without dashes. Also set after cloud saving was switched off here: enabling continues that save.
  code?: string;
  // An upload is running.
  busy: boolean;
  lastSyncedAt?: number;
  failure?: { code: CloudFailureCode; since: number; retryAt?: number };
};

export type CloudHistoryItem = {
  id: string;
  kind: 'hourly' | 'replaced';
  createdAt: number;
  coins: bigint;
  runs: number;
  unlocked: number;
};

export type CloudSaveSide = { at?: number; coins: bigint; runs: number; unlocked: number };

// `name` is absent until the manor profile is registered.
export type CloudChoiceSide = SaveProgress & { at?: number; name?: string };

export type CloudChoice = {
  local: CloudChoiceSide;
  cloud: CloudChoiceSide;
  busy?: 'local' | 'cloud';
  pick(side: 'local' | 'cloud'): void;
};

export type CloudIndicatorPhase = 'saving' | 'saved' | 'failed';
// `ended`: an announced or running upload ended without a result.
export type CloudIndicatorEvent = CloudIndicatorPhase | 'ended';

export interface CloudSaveView {
  readonly state: CloudSaveState;
  subscribe(listener: () => void): () => void;
  onIndicator(listener: (event: CloudIndicatorEvent) => void): () => void;
  enable(): Promise<CloudResult>;
  // `replace`: the player asked to inherit in place of a new estate, so no choice between the two follows.
  link(code: string, options?: { replace?: boolean }): Promise<CloudResult>;
  syncNow(): Promise<CloudResult>;
  unlink(): Promise<CloudResult>;
  remove(): Promise<CloudResult>;
  history(): Promise<CloudResult & { items?: CloudHistoryItem[] }>;
  restore(id: string): Promise<CloudResult>;
  updateGame(): void;
}

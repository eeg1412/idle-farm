import { settleOfflineWorld } from './world-save.ts';

self.onmessage = ({ data: { base, now } }) => {
  const draft = structuredClone(base);
  settleOfflineWorld(base, draft, now);
  self.postMessage(draft);
};

const inboundSeconds = 2;
const insideSeconds = 1;
const outboundSeconds = 2;
const unloadSeconds = 0.3;
export const estateMineCycleSeconds = inboundSeconds + insideSeconds + outboundSeconds + unloadSeconds;

// The map loop is visual. Its time and cargo are independent of production batches.
export function estateMinePose(phase) {
  const time = phase * estateMineCycleSeconds;
  if (time < inboundSeconds) return { progress: 1 - time / inboundSeconds, cargo: 0, visible: true };
  const sinceEntry = time - inboundSeconds;
  if (sinceEntry < insideSeconds) return { progress: 0, cargo: 0, visible: false };
  const sinceExit = sinceEntry - insideSeconds;
  if (sinceExit < outboundSeconds) return { progress: sinceExit / outboundSeconds, cargo: 1, visible: true };
  return { progress: 1, cargo: 1 - (sinceExit - outboundSeconds) / unloadSeconds, visible: true };
}

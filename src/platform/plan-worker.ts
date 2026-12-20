import { planAutoLines } from '../game/auto-plan.ts';
import { planOrderLines } from '../game/order-plan.ts';

// Resident plan worker (docs/tasks/2026-12-19-smart-production-plan-dispatch.md, round 2). Each
// message carries a structured-clone world; the reply carries the same id:
// { id, type: 'auto', world, price, kinds, items } -> planAutoLines(world, { price, kinds, items });
// { id, type: 'order', world, orderId, rootLines } -> planOrderLines(world, orderId, { completion: true, rootLines }).
// A computation that throws replies { id, ok: false }; plan-compute.ts then computes it on the main thread.
self.onmessage = ({ data }) => {
  const { id, type, world } = data;
  try {
    const result = type === 'auto'
      ? planAutoLines(world, { price: data.price, kinds: data.kinds, items: data.items })
      : planOrderLines(world, data.orderId, { completion: true, rootLines: data.rootLines });
    self.postMessage({ id, ok: true, result });
  } catch {
    self.postMessage({ id, ok: false });
  }
};

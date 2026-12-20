import { planAutoLines } from '../game/auto-plan.ts';
import { planOrderLines } from '../game/order-plan.ts';

// Off-thread plan previews (docs/tasks/2026-12-19-smart-production-plan-dispatch.md, round 2). One
// resident module worker is created on the first request; requests carry increasing ids and replies are
// matched by id. Callers drop stale results themselves.
//
// Fallback (as settleInWorker in main.ts: the main thread computes synchronously):
// - no Worker, or its construction throws: every request of the session runs on the main thread;
// - the worker reports onerror or onmessageerror: it is terminated, every pending request runs on the
//   main thread, and so does every later request of the session (a worker that failed once is not
//   rebuilt, so a worker that cannot load does not delay each request);
// - posting a request throws (the world cannot be cloned): that request runs on the main thread;
// - a computation throws in the worker ({ ok: false }): that request runs on the main thread, where
//   it throws again and rejects the promise as a synchronous call would.
// The main thread computes on the world object the caller passed; the plan functions do not modify it.

let worker = null;
let disabled = false;
let nextId = 0;
const pending = new Map();

function computeLocally(request) {
  return request.type === 'auto'
    ? planAutoLines(request.world, { price: request.price, kinds: request.kinds, items: request.items })
    : planOrderLines(request.world, request.orderId, { completion: true, rootLines: request.rootLines });
}

function settleLocally(request, resolve, reject) {
  try { resolve(computeLocally(request)); }
  catch (error) { reject(error); }
}

// Ends the worker for the session and runs every pending request on the main thread.
function abandonWorker() {
  disabled = true;
  worker?.terminate();
  worker = null;
  const waiting = [...pending.values()];
  pending.clear();
  for (const { request, resolve, reject } of waiting) settleLocally(request, resolve, reject);
}

function planWorker() {
  if (worker || disabled) return worker;
  if (typeof Worker !== 'function') {
    disabled = true;
    return null;
  }
  try {
    worker = new Worker(new URL('./plan-worker.ts', import.meta.url), { type: 'module' });
  } catch {
    disabled = true;
    return null;
  }
  worker.onmessage = ({ data }) => {
    const entry = pending.get(data?.id);
    if (!entry) return;
    pending.delete(data.id);
    if (data.ok) entry.resolve(data.result);
    else settleLocally(entry.request, entry.resolve, entry.reject);
  };
  worker.onerror = abandonWorker;
  worker.onmessageerror = abandonWorker;
  return worker;
}

function compute(request): Promise<any> {
  return new Promise((resolve, reject) => {
    const target = planWorker();
    if (!target) {
      settleLocally(request, resolve, reject);
      return;
    }
    const id = ++nextId;
    try {
      target.postMessage({ id, ...request });
    } catch {
      settleLocally(request, resolve, reject);
      return;
    }
    pending.set(id, { request, resolve, reject });
  });
}

// planAutoLines(world, { price, kinds, items }) off the main thread.
export function computeAutoPlan(world, { price, kinds, items }: { price?: any, kinds?: any, items?: any } = {}): Promise<ReturnType<typeof planAutoLines>> {
  return compute({ type: 'auto', world, price, kinds, items });
}

// planOrderLines(world, orderId, { completion: true, rootLines }) off the main thread.
export function computeOrderPlan(world, orderId, { rootLines }: { rootLines?: any } = {}): Promise<any> {
  return compute({ type: 'order', world, orderId, rootLines });
}

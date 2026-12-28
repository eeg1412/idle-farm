// Initial-page work is measured by completed real tasks, never by elapsed time.
// The registry is discarded once the opening screen has finished.
// A slow network is no failure: a task that may stall fails only after a minute in which nothing at all
// arrived. Ticks are counted instead of the clock, so a frozen or hidden page does not use up the minute.
const stallTickMs = 5000;
const stallTicks = 12;
export function createLoadingTasks(onChange) {
  const entries = new Map();
  let active = true;
  let version = 0;
  let arrivals = 0;
  const changed = () => { version += 1; onChange?.(); };
  function untilStalled(running) {
    let timer;
    let seen = arrivals;
    let idle = 0;
    return Promise.race([running, new Promise((_, reject) => {
      timer = setInterval(() => {
        if (arrivals !== seen || document.hidden) { seen = arrivals; idle = 0; return; }
        idle += 1;
        if (idle >= stallTicks) reject(new Error('资源加载停滞'));
      }, stallTickMs);
    })]).finally(() => clearInterval(timer));
  }
  return {
    get active() { return active; },
    get version() { return version; },
    snapshot() {
      const tasks = [...entries.values()];
      return { total: tasks.length, done: tasks.filter((task) => task.state === 'done').length,
        pending: tasks.some((task) => task.state === 'pending'),
        failed: tasks.filter((task) => task.state === 'failed') };
    },
    /** Something arrived that no finished task shows, such as a part of the map. */
    noteArrival() { arrivals += 1; },
    /** With `stalls` the work may still finish after it was reported as failed; `onLate` runs then. */
    run(key, work, { stalls = false, onLate }: { stalls?: boolean, onLate?: () => void } = {}) {
      if (!active) return Promise.resolve().then(work);
      const existing = entries.get(key);
      if (existing) return existing.promise;
      const task: any = { key, state: 'pending' };
      entries.set(key, task);
      changed();
      const running = Promise.resolve().then(work);
      task.promise = (stalls ? untilStalled(running) : running).then((value) => {
        arrivals += 1; task.state = 'done'; changed(); return value;
      }, (error) => {
        task.state = 'failed'; task.error = error; changed(); throw error;
      });
      if (stalls) running.then(() => {
        if (!active || task.state !== 'failed' || entries.get(key) !== task) return;
        arrivals += 1; task.state = 'done'; task.error = undefined; changed();
        onLate?.();
      }, () => {});
      return task.promise;
    },
    state(key) { return entries.get(key)?.state; },
    clearFailures(keys) {
      for (const [key, task] of entries) if (task.state === 'failed' && (!keys || keys.has(key))) entries.delete(key);
      changed();
    },
    finish() { active = false; entries.clear(); },
  };
}

export function loadWithDeadline(work, timeoutMs) {
  let timer;
  return Promise.race([
    Promise.resolve().then(work),
    new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('资源加载超时')), timeoutMs); }),
  ]).finally(() => clearTimeout(timer));
}

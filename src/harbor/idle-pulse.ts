import { mahjongPulseSlot } from '../platform/graphics.ts';

// An unlimited pulse rate is paced to 60 per second on a fixed grid of due times.
// A frame up to this early still counts, so 60 Hz timing jitter never drops one.
const PULSE_INTERVAL_MS = 1000 / 60;
const PULSE_SLACK_MS = 4;

/** Update pacing of idle effects in the mahjong parlor and the board game club. `fps` may be Infinity. */
export class IdlePulse {
  private slot = -1;
  private next = -Infinity;

  /** Whether an update is due. Query only, no state change. */
  due(now: number, fps: number): boolean {
    if (Number.isFinite(fps)) return mahjongPulseSlot(now, fps) !== this.slot;
    return now >= this.next - PULSE_SLACK_MS;
  }

  /** Records that the glows were updated at `now`. */
  commit(now: number, fps: number): void {
    if (Number.isFinite(fps)) {
      this.slot = mahjongPulseSlot(now, fps);
      this.next = -Infinity;
      return;
    }
    // Advance the due time by one interval, so 144 Hz averages 60. After a stall
    // restart the grid from this frame instead of catching up; an update forced
    // early by another animation cannot push it further ahead.
    const due = this.next + PULSE_INTERVAL_MS;
    this.next =
      due < now || due > now + PULSE_INTERVAL_MS + PULSE_SLACK_MS ? now + PULSE_INTERVAL_MS : due;
    this.slot = -1;
  }

  reset(): void {
    this.slot = -1;
    this.next = -Infinity;
  }
}

import type { PlanBlockRow, PlanSkipRow } from './db';
import { zonedParts } from './week';

/** ISO weekday (1 = Monday ... 7 = Sunday) of a `YYYY-MM-DD` date. */
export function isoWeekday(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return ((new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7) + 1;
}

const minutesOf = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

/** The instant at which the zone's wall clock reads `date` `time` (HH:MM[:SS]); a time in a DST gap lands just after it. */
export function wallToMs(date: string, time: string, tz: string): number {
  const [y, m, d] = date.split('-').map(Number);
  const wall = Date.UTC(y, m - 1, d, 0, minutesOf(time));
  let guess = wall;
  for (let i = 0; i < 2; i++) {
    const p = zonedParts(guess, tz);
    guess += wall - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  }
  return guess;
}

/** The date's Day plan: weekday blocks minus this date's skips, plus the date's own blocks, sorted by start (overlaps allowed). */
export function dayPlan(date: string, blocks: readonly PlanBlockRow[], skips: readonly PlanSkipRow[]): PlanBlockRow[] {
  const weekday = isoWeekday(date);
  const skipped = new Set(skips.filter((s) => s.on_date === date).map((s) => s.block_id));
  return blocks
    .filter((b) => (b.on_date === date) || (b.on_date == null && b.weekday === weekday && !skipped.has(b.id)))
    .sort((a, b) => minutesOf(a.starts) - minutesOf(b.starts) || minutesOf(a.ends) - minutesOf(b.ends) || a.id.localeCompare(b.id));
}

type Span = { started_at: string; ended_at: string };
export type BlockState = 'done' | 'missed' | 'next' | 'later';

/** The first block of `plan` (sorted) that has not started yet; null when none. */
export function nextBlock(date: string, tz: string, now: number, plan: readonly PlanBlockRow[]): PlanBlockRow | null {
  return plan.find((b) => wallToMs(date, b.starts, tz) > now) ?? null;
}

/** done = an Entry overlaps the past block; missed = past with none; next = the first one still ahead; later = other future blocks. */
export function blockState(block: PlanBlockRow, date: string, tz: string, entries: readonly Span[], now: number, plan: readonly PlanBlockRow[] = [block]): BlockState {
  const start = wallToMs(date, block.starts, tz);
  const end = wallToMs(date, block.ends, tz);
  if (end <= now || start <= now) {
    const logged = entries.some((e) => Date.parse(e.started_at) < Math.min(end, now) && Date.parse(e.ended_at) > start);
    if (logged) return 'done';
    return end <= now ? 'missed' : 'later';
  }
  return nextBlock(date, tz, now, plan)?.id === block.id ? 'next' : 'later';
}

/** What Log as planned writes: the block's text over its times on `date`. */
export function entryFromBlock(block: PlanBlockRow, date: string, tz: string) {
  return {
    text: block.text,
    started_at: new Date(wallToMs(date, block.starts, tz)).toISOString(),
    ended_at: new Date(wallToMs(date, block.ends, tz)).toISOString(),
    time_zone: tz,
  };
}

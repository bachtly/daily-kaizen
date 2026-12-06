import { describe, expect, it } from 'vitest';
import type { PlanBlockRow } from './db';
import { blockState, dayPlan, entryFromBlock, isoWeekday, nextBlock, wallToMs } from './plan';

const b = (id: string, starts: string, ends: string, over: Partial<PlanBlockRow> = {}): PlanBlockRow => ({
  id,
  text: id,
  starts,
  ends,
  weekday: 1,
  on_date: null,
  ...over,
});
const MON = '2026-11-30';
const TUE = '2026-12-01';

describe('dayPlan', () => {
  const blocks = [b('late', '14:00:00', '15:00:00'), b('early', '09:00:00', '11:00:00'), b('tue', '09:00:00', '10:00:00', { weekday: 2 })];
  it('a weekly Monday block shows on every Monday, sorted by start, and not on Tuesday', () => {
    expect(dayPlan(MON, blocks, []).map((x) => x.id)).toEqual(['early', 'late']);
    expect(dayPlan('2026-12-07', blocks, []).map((x) => x.id)).toEqual(['early', 'late']);
    expect(dayPlan(TUE, blocks, []).map((x) => x.id)).toEqual(['tue']);
  });
  it('drops a skipped date only', () => {
    const skips = [{ block_id: 'early', on_date: MON }];
    expect(dayPlan(MON, blocks, skips).map((x) => x.id)).toEqual(['late']);
    expect(dayPlan('2026-12-07', blocks, skips).map((x) => x.id)).toEqual(['early', 'late']);
  });
  it('adds one-date blocks and keeps overlaps', () => {
    const one = b('one', '10:00:00', '12:00:00', { weekday: null, on_date: MON });
    expect(dayPlan(MON, [...blocks, one], []).map((x) => x.id)).toEqual(['early', 'one', 'late']);
    expect(dayPlan(TUE, [one], [])).toEqual([]);
  });
  it('computes the ISO weekday', () => {
    expect(isoWeekday(MON)).toBe(1);
    expect(isoWeekday('2026-12-06')).toBe(7);
  });
});

describe('block states', () => {
  const tz = 'UTC';
  const plan = [b('a', '09:00', '10:00'), b('b', '11:00', '12:00'), b('c', '13:00', '14:00')];
  const at = (t: string) => Date.parse(`${MON}T${t}:00Z`);
  const entry = (s: string, e: string) => ({ started_at: `${MON}T${s}:00Z`, ended_at: `${MON}T${e}:00Z` });
  it('done when an Entry overlaps a past block, missed when none', () => {
    const now = at('12:30');
    expect(blockState(plan[0], MON, tz, [entry('09:30', '09:45')], now, plan)).toBe('done');
    expect(blockState(plan[0], MON, tz, [entry('10:00', '10:30')], now, plan)).toBe('missed');
  });
  it('marks the first future block next and the rest later', () => {
    const now = at('10:30');
    expect(nextBlock(MON, tz, now, plan)?.id).toBe('b');
    expect(blockState(plan[1], MON, tz, [], now, plan)).toBe('next');
    expect(blockState(plan[2], MON, tz, [], now, plan)).toBe('later');
  });
  it('a block in progress without an Entry is later, with one is done', () => {
    const now = at('11:30');
    expect(blockState(plan[1], MON, tz, [], now, plan)).toBe('later');
    expect(blockState(plan[1], MON, tz, [entry('11:00', '11:10')], now, plan)).toBe('done');
  });
  it('no next block after the last one', () => {
    expect(nextBlock(MON, tz, at('15:00'), plan)).toBeNull();
  });
});

describe('entryFromBlock', () => {
  it('writes the text over the block times in the zone', () => {
    expect(entryFromBlock(b('Deep work', '09:00:00', '11:00:00'), MON, 'Asia/Ho_Chi_Minh')).toEqual({
      text: 'Deep work',
      started_at: '2026-11-30T02:00:00.000Z',
      ended_at: '2026-11-30T04:00:00.000Z',
      time_zone: 'Asia/Ho_Chi_Minh',
    });
  });
  it('follows DST', () => {
    expect(new Date(wallToMs('2026-03-08', '09:00', 'America/New_York')).toISOString()).toBe('2026-03-08T13:00:00.000Z');
    expect(new Date(wallToMs('2026-03-07', '09:00', 'America/New_York')).toISOString()).toBe('2026-03-07T14:00:00.000Z');
  });
});

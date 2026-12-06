import {
  ACTIVITY_COLUMNS,
  CATEGORY_COLUMNS,
  COACH_NOTE_COLUMNS,
  INSIGHT_COLUMNS,
  PLAN_BLOCK_COLUMNS,
  PLAN_SKIP_COLUMNS,
  type PlanBlockRow,
  type PlanSkipRow,
  SUMMARY_COLUMNS,
  db,
  ENTRY_COLUMNS,
  REVIEW_COLUMNS,
  SETTINGS_COLUMNS,
  TARGET_COLUMNS,
  type ActivityRow,
  type CategoryRow,
  type CoachNoteRow,
  type InsightRow,
  type SummaryRow,
  toEntryRow,
  type EntryRow,
  type EntryWithLinks,
  type ReviewRow,
  type SettingsRow,
  type SlotRow,
  type TargetRow,
} from './db';
import { emitCopyChanged } from './copyChanged';
import type { ErrorKey } from './errors';
import { request, type Result } from './request';
import { supabase } from './supabase';
import { recordTiming } from './timings';

const SETTINGS_KEY = 'me';
const REFRESHED_AT = 'refreshed_at';

export type LocalCopy = {
  entries: EntryRow[];
  categories: CategoryRow[];
  /** All of mine, Active and merged; `readLocalCopy` always fills it (optional only until the UI's empty copy does) */
  activities?: ActivityRow[];
  /** `activity_slots()` rows for the chips; same note */
  slots?: SlotRow[];
  /** Weekly targets per Activity (and optionally Category); same note */
  targets?: TargetRow[];
  settings: SettingsRow | null;
  reviews: ReviewRow[];
  /** Insight cards (#80) of this and last week, and any change still running; same note as `activities` */
  insights?: InsightRow[];
  /** Weekly summaries for the trend, up to 9 weeks before this one; same note */
  summaries?: SummaryRow[];
  /** Plan blocks and skips (#128); same note as `activities` */
  planBlocks?: PlanBlockRow[];
  planSkips?: PlanSkipRow[];
  /** The current coach note; null when there is none */
  coachNote?: CoachNoteRow | null;
  /** ISO time of the last successful refresh; null when there is no Local copy yet */
  refreshedAt: string | null;
};

/** What a refresh reads from: Entries ending after `since` (previous Monday 00:00, ISO) and Reviews from `sinceDate` (YYYY-MM-DD). */
export type RefreshWindow = { since: string; sinceDate: string };

/** Weekly summaries kept before `sinceDate`: 8 more weeks, so the trend shows 9 past weeks. */
export const SUMMARY_WEEKS_BEFORE = 8;
const shiftDays = (date: string, days: number) => {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
};

let inFlight: Promise<Result<{ refreshedAt: string }>> | null = null;

/**
 * Twelve reads in parallel (04-api, #80); the Local copy is replaced, in one transaction, only when all succeed.
 * Concurrent calls share one refresh. Records the duration (success only) for the NFR-3 report.
 */
export function refresh(window: RefreshWindow): Promise<Result<{ refreshedAt: string }>> {
  inFlight ??= doRefresh(window).finally(() => {
    inFlight = null;
  });
  return inFlight;
}

async function doRefresh({ since, sinceDate }: RefreshWindow): Promise<Result<{ refreshedAt: string }>> {
  const started = performance.now();
  const [entries, categories, activities, slots, targets, settings, reviews, insights, summaries, notes, planBlocks, planSkips] = await Promise.all([
    request((signal) =>
      supabase.from('entries').select(ENTRY_COLUMNS).gt('ended_at', since).order('started_at').abortSignal(signal),
    ),
    request((signal) => supabase.from('categories').select(CATEGORY_COLUMNS).abortSignal(signal)),
    request((signal) => supabase.from('activities').select(ACTIVITY_COLUMNS).abortSignal(signal)),
    request((signal) => supabase.rpc('activity_slots').abortSignal(signal)),
    request((signal) => supabase.from('activity_targets').select(TARGET_COLUMNS).abortSignal(signal)),
    request((signal) => supabase.from('settings').select(SETTINGS_COLUMNS).abortSignal(signal)),
    request((signal) =>
      supabase.from('weekly_reviews').select(REVIEW_COLUMNS).gte('week_start', sinceDate).abortSignal(signal),
    ),
    request((signal) =>
      supabase
        .from('insights')
        .select(INSIGHT_COLUMNS)
        .or(`week_start.gte.${sinceDate},and(status.eq.accepted,active_until.gte.${sinceDate})`)
        .abortSignal(signal),
    ),
    request((signal) =>
      supabase
        .from('week_summaries')
        .select(SUMMARY_COLUMNS)
        .gte('week_start', shiftDays(sinceDate, -7 * SUMMARY_WEEKS_BEFORE))
        .abortSignal(signal),
    ),
    request((signal) =>
      supabase.from('coach_notes').select(COACH_NOTE_COLUMNS).order('created_at', { ascending: false }).limit(1).abortSignal(signal),
    ),
    request((signal) => supabase.from('plan_blocks').select(PLAN_BLOCK_COLUMNS).abortSignal(signal)),
    request((signal) => supabase.from('plan_skips').select(PLAN_SKIP_COLUMNS).abortSignal(signal)),
  ]);
  if (!entries.ok) return entries;
  if (!categories.ok) return categories;
  if (!activities.ok) return activities;
  if (!slots.ok) return slots;
  if (!targets.ok) return targets;
  if (!settings.ok) return settings;
  if (!reviews.ok) return reviews;
  if (!insights.ok) return insights;
  if (!summaries.ok) return summaries;
  if (!notes.ok) return notes;
  if (!planBlocks.ok) return planBlocks;
  if (!planSkips.ok) return planSkips;

  const refreshedAt = new Date().toISOString();
  try {
    await db.transaction('rw', [db.entries, db.categories, db.activities, db.activity_slots, db.activity_targets, db.settings, db.weekly_reviews, db.insights, db.week_summaries, db.coach_notes, db.plan_blocks, db.plan_skips, db.meta], async () => {
      await Promise.all([
        db.entries.clear(),
        db.categories.clear(),
        db.activities.clear(),
        db.activity_slots.clear(),
        db.activity_targets.clear(),
        db.settings.clear(), db.weekly_reviews.clear(),
        db.insights.clear(), db.week_summaries.clear(), db.coach_notes.clear(),
        db.plan_blocks.clear(), db.plan_skips.clear(),
      ]);
      await db.entries.bulkPut((entries.data as EntryWithLinks[]).map(toEntryRow));
      await db.categories.bulkPut(categories.data);
      await db.activities.bulkPut(activities.data);
      await db.activity_slots.bulkPut(slots.data);
      await db.activity_targets.bulkPut(targets.data);
      if (settings.data[0]) await db.settings.put({ key: SETTINGS_KEY, ...settings.data[0] });
      await db.weekly_reviews.bulkPut(reviews.data);
      await db.insights.bulkPut(insights.data as InsightRow[]);
      await db.week_summaries.bulkPut(summaries.data as SummaryRow[]);
      await db.coach_notes.bulkPut(notes.data as CoachNoteRow[]);
      await db.plan_blocks.bulkPut(planBlocks.data as PlanBlockRow[]);
      await db.plan_skips.bulkPut(planSkips.data as PlanSkipRow[]);
      await db.meta.put({ key: REFRESHED_AT, value: refreshedAt });
    });
  } catch {
    // Storage failed (full, blocked): the old copy stays as it was (transaction rolled back).
    return { ok: false, error: 'unknown' satisfies ErrorKey };
  }
  emitCopyChanged();
  await recordTiming('refresh', performance.now() - started).catch(() => {});
  return { ok: true, data: { refreshedAt } };
}

/** Read everything the screens need from the Local copy. */
export async function readLocalCopy(): Promise<LocalCopy> {
  const [entries, categories, activities, slots, targets, settings, reviews, insights, summaries, notes, planBlocks, planSkips, refreshedAt] = await Promise.all([
    db.entries.orderBy('started_at').toArray(),
    db.categories.toArray(),
    db.activities.toArray(),
    db.activity_slots.toArray(),
    db.activity_targets.toArray(),
    db.settings.get(SETTINGS_KEY),
    db.weekly_reviews.toArray(),
    db.insights.toArray(),
    db.week_summaries.orderBy('week_start').toArray(),
    db.coach_notes.toArray(),
    db.plan_blocks.toArray(),
    db.plan_skips.toArray(),
    db.meta.get(REFRESHED_AT),
  ]);
  return {
    entries,
    categories,
    activities,
    slots,
    targets,
    settings: settings ? { time_zone: settings.time_zone, quiet_start: settings.quiet_start, quiet_end: settings.quiet_end, nudge_gap_hours: settings.nudge_gap_hours, plan_weekdays: settings.plan_weekdays, heads_up_minutes: settings.heads_up_minutes } : null,
    reviews,
    insights: insights.sort((a, b) => a.week_start.localeCompare(b.week_start) || a.rank - b.rank),
    summaries,
    planBlocks,
    planSkips,
    coachNote: notes[0] ?? null,
    refreshedAt: (refreshedAt?.value as string | undefined) ?? null,
  };
}

/** Ask the browser not to evict the Local copy. Best effort; returns whether storage is persistent. */
export async function persist(): Promise<boolean> {
  try {
    return (await navigator.storage?.persist?.()) ?? false;
  } catch {
    return false;
  }
}

/**
 * Report the phone's IANA time zone (`{time_zone}` only), so scheduled jobs use it (AC-2.3).
 * Filtered by the signed-in user's id: PostgREST (pg_safeupdate) refuses an UPDATE with no WHERE.
 */
export async function reportTimeZone(timeZone: string): Promise<Result<unknown>> {
  const { data } = await supabase.auth.getSession();
  const userId = data.session?.user.id;
  if (!userId) return { ok: false, error: 'session_lost' };
  return request((signal) =>
    supabase.from('settings').update({ time_zone: timeZone }).eq('user_id', userId).abortSignal(signal),
  );
}

/** On app open or foreground: ask for persistence, report the time zone, then refresh. */
export async function onOpen(window: RefreshWindow, timeZone: string) {
  void persist();
  await reportTimeZone(timeZone); // a failure here must not block the refresh
  return refresh(window);
}

/** An earlier week: same Entry read bounded by the week; shown but not stored. `start`/`end` are ISO. */
export async function fetchWeek(range: { start: string; end: string }): Promise<Result<EntryRow[]>> {
  const r = await request((signal) =>
    supabase
      .from('entries')
      .select(ENTRY_COLUMNS)
      .gt('ended_at', range.start)
      .lt('started_at', range.end)
      .order('started_at')
      .abortSignal(signal),
  );
  return r.ok ? { ok: true, data: (r.data as EntryWithLinks[]).map(toEntryRow) } : r;
}

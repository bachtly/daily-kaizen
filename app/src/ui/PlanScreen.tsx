import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { dateOf, dayBounds, shiftDate } from '../data/day';
import type { EntryRow, PlanBlockRow, PlanSkipRow } from '../data/db';
import { blockState, dayPlan, entryFromBlock, isoWeekday, nextBlock, wallToMs } from '../data/plan';
import type { Result } from '../data/request';
import { mondayOf } from '../data/week';
import type { NewEntry, NewPlanBlock, PlanBlockFields, PlanScope } from '../data/writes';
import { deviceZone, writes } from './liveWrites';
import { Link } from './nav';
import { PlanBlockSheet } from './PlanBlockSheet';
import { ConnectionBanner, Phone, type Connection } from './Phone';
import { RefreshedAt } from './RefreshedAt';
import { Skeleton } from './Skeleton';
import { useLocalCopy } from './useLocalCopy';
import { hhmm, shortDate } from './weekFormat';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const hm = (t: string) => t.slice(0, 5);

export type PlanActions = {
  createEntry: (entry: NewEntry) => Promise<Result<unknown>>;
  addBlock: (block: NewPlanBlock) => Promise<Result<unknown>>;
  editBlock: (id: string, date: string, fields: PlanBlockFields, scope: PlanScope) => Promise<Result<unknown>>;
  deleteBlock: (id: string, date: string, scope: PlanScope) => Promise<Result<unknown>>;
};

export type PlanViewProps = {
  /** The date planned, `YYYY-MM-DD`. */
  date: string;
  timeZone: string;
  now: number;
  blocks: readonly PlanBlockRow[];
  skips: readonly PlanSkipRow[];
  entries: readonly EntryRow[];
  /** Plan days, ISO 1-7. */
  planDays: readonly number[];
  refreshedAt: string | null;
  connection?: Connection;
  loading?: boolean;
  actions: PlanActions;
  onPickDay: (date: string) => void;
  /** Start with the New block sheet or a block's editor open (stories). */
  initialSheet?: 'new' | string;
};

/** The Plan tab: the date's Day plan as an agenda list, with a strip of this week's Plan days (#128). */
export function PlanView({
  date, timeZone: tz, now, blocks, skips, entries, planDays, refreshedAt, connection = 'online', loading, actions, onPickDay, initialSheet,
}: PlanViewProps) {
  const [sheet, setSheet] = useState<{ id: string | null; opener: HTMLElement | null } | null>(
    initialSheet ? { id: initialSheet === 'new' ? null : initialSheet, opener: null } : null,
  );
  const [logging, setLogging] = useState<string | null>(null);
  // Held outside the row: the refresh after a write may remove it.
  const [problem, setProblem] = useState<string | null>(null);
  const online = connection === 'online';
  const today = dateOf(now, tz);
  const plan = dayPlan(date, blocks, skips);
  const weekday = WEEKDAYS[isoWeekday(date) - 1];
  const monday = mondayOf(dayBounds(date, tz).start, tz);
  const strip = [...new Set([...planDays.map((w) => shiftDate(monday, w - 1)), date])].sort();
  const refreshedLabel = refreshedAt ? hhmm(Date.parse(refreshedAt), tz) : null;
  const next = date === today ? nextBlock(date, tz, now, plan) : null;
  const editing = sheet?.id ? plan.find((b) => b.id === sheet.id) : undefined;

  const logAsPlanned = async (block: PlanBlockRow) => {
    setProblem(null);
    setLogging(block.id);
    const r = await actions.createEntry({
      id: crypto.randomUUID(), form_opened_at: new Date(now).toISOString(), ...entryFromBlock(block, date, tz),
    } as NewEntry);
    setLogging(null);
    if (!r.ok) setProblem(r.error === 'unknown' ? 'Needs a connection.' : "Couldn't log it. Try again.");
  };

  const overlay = sheet && (sheet.id === null || editing) ? (
    <PlanBlockSheet
      block={editing} date={date} connection={connection} returnFocusTo={sheet.opener}
      onAdd={actions.addBlock} onEdit={actions.editBlock} onDelete={actions.deleteBlock}
      onSaved={() => setSheet(null)} onClose={() => setSheet(null)}
    />
  ) : undefined;

  return (
    <Phone tab="plan" busy={loading} overlay={overlay}>
      <ConnectionBanner state={connection} refreshedAt={refreshedLabel} />
      <header className="day-head">
        <div>
          <h1>Plan</h1>
          <p className="sub">{date === today ? 'Today, ' : ''}{shortDate(dayBounds(date, tz).start, tz, true)} · {plan.length === 0 ? 'nothing planned' : `${plan.length} ${plan.length === 1 ? 'block' : 'blocks'}`}</p>
        </div>
        <div className="plan-head-actions"><Link className="pill-btn" to="/plan/week">Week plan</Link></div>
      </header>

      <nav className="strip" aria-label="Plan days" style={{ gridTemplateColumns: `repeat(${strip.length}, minmax(0, 1fr))` }}>
        {strip.map((d) => (
          <button key={d} aria-current={d === date ? 'date' : undefined} className={d === today ? 'today' : undefined} onClick={() => onPickDay(d)}>
            <span>{new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'short' }).format(Date.parse(`${d}T00:00:00Z`))}</span>{' '}
            <b>{Number(d.slice(8))}</b>
          </button>
        ))}
      </nav>

      {problem && <p className="error notice" role="alert">{problem}</p>}

      {loading ? (
        <>{[1, 2, 3].map((i) => <Skeleton key={i} style={{ margin: '10px 0' }} />)}</>
      ) : plan.length === 0 ? (
        <div className="empty">
          No plan for {weekday}.
          <div className="row-actions" style={{ justifyContent: 'center' }}>
            <button className="secondary" disabled={!online} onClick={(e) => setSheet({ id: null, opener: e.currentTarget })}>Add block</button>
            <Link className="secondary" to="/plan/week" aria-disabled={!online}>Copy from another day</Link>
          </div>
          {!online && <p className="hint">Needs a connection.</p>}
        </div>
      ) : (
        <>
          <section aria-label={`Plan for ${weekday}`}>
            {plan.map((b) => {
              const state = blockState(b, date, tz, entries, now, plan);
              const missed = state === 'missed';
              const cls = missed ? 'plan-row missed' : state === 'done' ? 'plan-row done' : next?.id === b.id ? 'plan-row next' : 'plan-row';
              const when = `${hm(b.starts)}–${hm(b.ends)}`;
              const mins = Math.max(1, Math.ceil((wallToMs(date, b.starts, tz) - now) / 60_000));
              return (
                <div key={b.id} className={cls}>
                  <button
                    className="what" disabled={!online}
                    onClick={(e) => setSheet({ id: b.id, opener: e.currentTarget })}
                  >
                    <span className="sr-only">Edit</span>{' '}
                    <span className="kind">Planned{b.on_date ? ' · only this day' : ''}</span>{' '}
                    <span className="text">{b.text}</span>{' '}
                    <span className="when">{when}</span>{' '}
                    {next?.id === b.id && <span className="plan-badge">Next · in {mins} min</span>}
                    {missed && <span className="plan-badge quiet">Not logged</span>}
                  </button>
                  {missed && (
                    <button
                      className="link" disabled={!online || logging === b.id}
                      aria-label={`Log as planned: ${b.text} ${when}`} onClick={() => void logAsPlanned(b)}
                    >{logging === b.id ? 'Logging…' : 'Log as planned'}</button>
                  )}
                </div>
              );
            })}
          </section>
          <button className="link add-row" disabled={!online} onClick={(e) => setSheet({ id: null, opener: e.currentTarget })}>
            {online ? '+ Add block' : 'Needs a connection'}
          </button>
          <div className="day-sum"><RefreshedAt time={refreshedLabel} /></div>
        </>
      )}
    </Phone>
  );
}

// ---- live wiring ----

const DATE = /^\d{4}-\d\d-\d\d$/;

/** The Plan tab wired to the Local copy and the Server. `/plan` is today, `/plan/:date` another date. */
export function PlanScreen() {
  const { date: param } = useParams();
  const tz = deviceZone();
  const [now, setNow] = useState(() => Date.now());
  const [online, setOnline] = useState(() => navigator.onLine);
  const { copy, ready } = useLocalCopy();
  const [picked, setPicked] = useState<string | null>(null);
  const today = dateOf(now, tz);
  const date = picked ?? (param && DATE.test(param) ? param : today);
  useEffect(() => {
    const tick = setInterval(() => setNow(Date.now()), 15_000);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { clearInterval(tick); window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);

  return (
    <PlanView
      date={date} timeZone={tz} now={now} blocks={copy.planBlocks ?? []} skips={copy.planSkips ?? []} entries={copy.entries}
      planDays={copy.settings?.plan_weekdays ?? [1, 2, 3, 4, 5]} refreshedAt={copy.refreshedAt} loading={!ready}
      connection={online ? 'online' : 'offline'} onPickDay={setPicked}
      actions={{
        createEntry: writes.createEntry, addBlock: writes.addPlanBlock, editBlock: writes.editPlanBlock, deleteBlock: writes.deletePlanBlock,
      }}
    />
  );
}

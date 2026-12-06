import { useEffect, useState } from 'react';
import type { PlanBlockRow } from '../data/db';
import type { Result } from '../data/request';
import type { NewPlanBlock, PlanBlockFields, PlanScope } from '../data/writes';
import { deviceZone, writes } from './liveWrites';
import { Link } from './nav';
import { PlanBlockSheet } from './PlanBlockSheet';
import { ConnectionBanner, Phone, type Connection } from './Phone';
import { RefreshedAt } from './RefreshedAt';
import { Skeleton } from './Skeleton';
import { useLocalCopy } from './useLocalCopy';
import { hhmm } from './weekFormat';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const hm = (t: string) => t.slice(0, 5);

export type WeekPlanActions = {
  addBlock: (block: NewPlanBlock) => Promise<Result<unknown>>;
  editBlock: (id: string, date: string, fields: PlanBlockFields, scope: PlanScope) => Promise<Result<unknown>>;
  deleteBlock: (id: string, date: string, scope: PlanScope) => Promise<Result<unknown>>;
  copyDay: (from: number, to: number[], blocks: readonly PlanBlockRow[]) => Promise<Result<unknown>>;
};

export type WeekPlanViewProps = {
  timeZone?: string;
  blocks: readonly PlanBlockRow[];
  /** Plan days, ISO 1-7. */
  planDays: readonly number[];
  refreshedAt: string | null;
  connection?: Connection;
  loading?: boolean;
  actions: WeekPlanActions;
  /** Weekday selected first (ISO 1-7); default the first Plan day. */
  initialDay?: number;
  /** Start with the New block sheet or the copy picker open (stories). */
  initialSheet?: 'new' | 'copy';
};

/** The Week plan (`/plan/week`): the repeating plan per Plan day, with "Copy <day> to…" (#128). */
export function WeekPlanView({
  timeZone = 'UTC', blocks, planDays, refreshedAt, connection = 'online', loading, actions, initialDay, initialSheet,
}: WeekPlanViewProps) {
  const days = [...planDays].sort((a, b) => a - b);
  const [picked, setPicked] = useState(initialDay ?? days[0] ?? 1);
  const day = days.includes(picked) ? picked : days[0] ?? 1;
  const [sheet, setSheet] = useState<{ kind: 'new' | 'copy' | 'edit'; id?: string; opener: HTMLElement | null } | null>(
    initialSheet ? { kind: initialSheet, opener: null } : null,
  );
  const [targets, setTargets] = useState<number[]>([]);
  const [problem, setProblem] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const online = connection === 'online';
  const name = WEEKDAYS[day - 1];
  const weekly = blocks.filter((b) => b.on_date == null && b.weekday === day).sort((a, b) => a.starts.localeCompare(b.starts));
  const copyFrom = days.includes(1) && day !== 1 ? 1 : day;
  const copySource = WEEKDAYS[copyFrom - 1];
  const others = days.filter((d) => d !== copyFrom);
  const refreshedLabel = refreshedAt ? hhmm(Date.parse(refreshedAt), timeZone) : null;
  const editing = sheet?.kind === 'edit' ? weekly.find((b) => b.id === sheet.id) : undefined;
  const close = () => { setSheet(null); setProblem(null); };

  const copy = async () => {
    setBusy(true);
    setProblem(null);
    const r = await actions.copyDay(copyFrom, targets, blocks);
    setBusy(false);
    if (r.ok) close();
    else setProblem(r.error === 'unknown' ? 'Needs a connection.' : "Couldn't copy. Try again.");
  };

  const overlay = sheet?.kind === 'copy' ? (
    <div className="sheet-backdrop">
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="copy-title">
        <h2 id="copy-title" className="sheet-title">Copy {copySource} to…</h2>
        <p className="sheet-sub">Adds {copySource}'s blocks to the days you pick.</p>
        <div className="day-toggles" role="group" aria-label="Days to copy to" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
          {others.map((d) => (
            <button
              key={d} aria-pressed={targets.includes(d)}
              onClick={() => setTargets((t) => (t.includes(d) ? t.filter((x) => x !== d) : [...t, d]))}
            >{WEEKDAYS[d - 1].slice(0, 3)}</button>
          ))}
        </div>
        {problem && <p className="error" role="alert">{problem}</p>}
        <button className="primary" disabled={!online || busy || targets.length === 0} onClick={() => void copy()}>
          {online ? `Copy to ${targets.length} ${targets.length === 1 ? 'day' : 'days'}` : 'Needs a connection'}
        </button>
        <div className="row-actions" style={{ justifyContent: 'center' }}><button className="link" onClick={close}>Cancel</button></div>
      </div>
    </div>
  ) : sheet && (sheet.kind === 'new' || editing) ? (
    <PlanBlockSheet
      block={editing} weekday={day} connection={connection} returnFocusTo={sheet.opener}
      onAdd={actions.addBlock} onEdit={actions.editBlock} onDelete={actions.deleteBlock} onSaved={close} onClose={close}
    />
  ) : undefined;

  const openNew = (e: React.MouseEvent<HTMLElement>) => setSheet({ kind: 'new', opener: e.currentTarget });
  const openCopy = (e: React.MouseEvent<HTMLElement>) => { setTargets([]); setSheet({ kind: 'copy', opener: e.currentTarget }); };

  return (
    <Phone tab="plan" busy={loading} overlay={overlay}>
      <ConnectionBanner state={connection} refreshedAt={refreshedLabel} />
      <Link className="install-back link" to="/plan">‹ Plan</Link>
      <h1 style={{ marginBottom: 0 }}>Week plan</h1>
      <p className="sub">Repeats every week. Change one date from its day.</p>

      <div className="day-tabs" role="tablist" aria-label="Plan days" style={{ '--n': days.length } as React.CSSProperties}>
        {days.map((d) => (
          <button key={d} role="tab" aria-selected={d === day} onClick={() => setPicked(d)}>{WEEKDAYS[d - 1].slice(0, 3)}</button>
        ))}
      </div>

      {loading ? (
        <>{[1, 2, 3].map((i) => <Skeleton key={i} style={{ margin: '10px 0' }} />)}</>
      ) : weekly.length === 0 ? (
        <div className="empty" role="tabpanel" aria-label={`Every ${name}`}>
          No plan for {name}.
          <div className="row-actions" style={{ justifyContent: 'center' }}>
            <button className="secondary" disabled={!online} onClick={openNew}>Add block</button>
            {others.length > 0 && blocks.some((b) => b.on_date == null && days.includes(b.weekday ?? 0) && b.weekday !== day) && (
              <button className="secondary" disabled={!online} onClick={openCopy}>Copy from another day</button>
            )}
          </div>
          {!online && <p className="hint">Needs a connection.</p>}
        </div>
      ) : (
        <>
          <section role="tabpanel" aria-label={`Every ${name}`}>
            {weekly.map((b) => {
              const when = `${hm(b.starts)}–${hm(b.ends)}`;
              return (
                <div key={b.id} className="plan-row">
                  <button
                    className="what" disabled={!online} aria-label={`Edit ${b.text}, every ${name} ${when}${online ? '' : '. Needs a connection.'}`}
                    onClick={(e) => setSheet({ kind: 'edit', id: b.id, opener: e.currentTarget })}
                  >
                    <span className="text">{b.text}</span>
                    <span className="when">{when}</span>
                  </button>
                </div>
              );
            })}
          </section>
          <div className="row-actions">
            <button className="secondary" disabled={!online} onClick={openNew}>+ Add block</button>
            {others.length > 0 && <button className="secondary" disabled={!online} onClick={openCopy}>Copy {copySource} to…</button>}
          </div>
          {!online && <p className="hint">Needs a connection.</p>}
          <div className="day-sum"><RefreshedAt time={refreshedLabel} /></div>
        </>
      )}
    </Phone>
  );
}

/** The Week plan wired to the Local copy and the Server. */
export function WeekPlanScreen() {
  const [online, setOnline] = useState(() => navigator.onLine);
  const { copy, ready } = useLocalCopy();
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  return (
    <WeekPlanView
      timeZone={deviceZone()} blocks={copy.planBlocks ?? []} planDays={copy.settings?.plan_weekdays ?? [1, 2, 3, 4, 5]}
      refreshedAt={copy.refreshedAt} loading={!ready} connection={online ? 'online' : 'offline'}
      actions={{
        addBlock: writes.addPlanBlock, editBlock: writes.editPlanBlock, deleteBlock: writes.deletePlanBlock,
        copyDay: (from, to, blocks) => writes.copyDay(from, to, blocks),
      }}
    />
  );
}

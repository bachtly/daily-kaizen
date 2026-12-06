import { useEffect, useRef, useState } from 'react';
import type { PlanBlockRow } from '../data/db';
import type { Result } from '../data/request';
import type { NewPlanBlock, PlanBlockFields, PlanScope } from '../data/writes';
import { isoWeekday } from '../data/plan';
import { ConnectionBanner, type Connection } from './ConnectionBanner';
import { TimeChip } from './TimeChip';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export type PlanBlockSheetProps = {
  /** The block to edit; none = a new block. */
  block?: PlanBlockRow;
  /** The date the sheet was opened from (`YYYY-MM-DD`). Left out on the Week plan, where blocks are always weekly. */
  date?: string;
  /** New block from the Week plan: ISO weekday (1-7). */
  weekday?: number;
  connection?: Connection;
  onAdd: (block: NewPlanBlock) => Promise<Result<unknown>>;
  onEdit: (id: string, date: string, fields: PlanBlockFields, scope: PlanScope) => Promise<Result<unknown>>;
  onDelete: (id: string, date: string, scope: PlanScope) => Promise<Result<unknown>>;
  /** After a confirmed save or delete. */
  onSaved: () => void;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
  /** Show an error on open (stories). */
  initialError?: 'plan_text_empty' | 'plan_end_not_after_start';
  initialText?: string;
  initialStart?: string;
  initialEnd?: string;
};

const textMessage = 'Say what you plan to do.';
const endMessage = 'End must be after the start.';
const hm = (t: string) => t.slice(0, 5);
const dayLabel = (date: string) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' }).format(Date.parse(`${date}T00:00:00Z`)).replace(',', '');

/** Add, edit and delete a Plan block. A weekly block asks "Only <date>" or "Every <weekday>" on save and delete. */
export function PlanBlockSheet({
  block, date, weekday, connection = 'online', onAdd, onEdit, onDelete, onSaved, onClose, returnFocusTo, initialError,
  initialText, initialStart, initialEnd,
}: PlanBlockSheetProps) {
  const [text, setText] = useState(initialText ?? block?.text ?? '');
  const [start, setStart] = useState(initialStart ?? (block ? hm(block.starts) : '09:00'));
  const [end, setEnd] = useState(initialEnd ?? (block ? hm(block.ends) : '10:00'));
  const [scope, setScope] = useState<PlanScope>('every');
  const [serverError, setServerError] = useState(initialError);
  const [problem, setProblem] = useState<string>();
  const [busy, setBusy] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => () => returnFocusTo?.focus(), [returnFocusTo]);

  const offline = connection !== 'online';
  const weekly = block ? block.weekday != null : true;
  const asks = Boolean(date) && weekly;
  const wd = block?.weekday ?? (date ? isoWeekday(date) : weekday ?? 1);
  // The Week plan has no date; 'every' ignores it, so any date does.
  const anchor = date ?? '2026-01-05';
  const effective: PlanScope = asks ? scope : 'every';

  const textError = !text.trim() || serverError === 'plan_text_empty';
  const endError = (start >= end || serverError === 'plan_end_not_after_start') && !textError;
  const invalid = !text.trim() || start >= end;

  const finish = async (call: () => Promise<Result<unknown>>) => {
    setBusy(true);
    setProblem(undefined);
    setServerError(undefined);
    const r = await call();
    setBusy(false);
    if (r.ok) { onSaved(); return; }
    if (r.error === 'plan_text_empty' || r.error === 'plan_end_not_after_start') setServerError(r.error);
    else setProblem(r.error === 'unknown' ? 'Needs a connection.' : r.error === 'plan_day_off' ? 'That day is off. Change Plan days in Settings.' : "Couldn't save. Try again.");
  };

  const [shown, setShown] = useState(Boolean(initialError));
  const save = () => {
    setShown(true);
    if (busy || offline || invalid) return;
    const fields = { text: text.trim(), starts: start, ends: end };
    if (block) return finish(() => onEdit(block.id, anchor, fields, effective));
    const onDay = asks && scope === 'day';
    return finish(() => onAdd({ id: crypto.randomUUID(), ...fields, weekday: onDay ? null : wd, on_date: onDay ? date! : null }));
  };
  const remove = () => { if (block && !busy && !offline) void finish(() => onDelete(block.id, anchor, effective)); };

  const keydown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); return; }
    if (e.key !== 'Tab') return;
    const items = [...(sheet.current?.querySelectorAll<HTMLElement>('input:not(:disabled), button:not(:disabled)') ?? [])];
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const showText = shown && textError;
  const showEnd = (shown || serverError === 'plan_end_not_after_start') && endError;
  return (
    <div className="sheet-backdrop full">
      <div ref={sheet} className="sheet log-sheet" role="dialog" aria-modal="true" aria-labelledby="block-sheet-title" onKeyDown={keydown}>
        <div className="sheet-head">
          <h2 id="block-sheet-title" className="sheet-title">{block ? 'Edit block' : 'New block'}</h2>
          <button className="link" onClick={onClose} disabled={busy}>Cancel</button>
        </div>
        <ConnectionBanner state={connection} />

        <label className="field-label" htmlFor="block-text">What</label>
        <input
          id="block-text" className="text" autoFocus enterKeyHint="done" placeholder="Deep work: design doc" value={text} readOnly={busy}
          aria-invalid={showText || undefined} aria-describedby={showText ? 'block-text-error' : undefined}
          onChange={(e) => { setText(e.target.value); setServerError(undefined); }}
          onKeyDown={(e) => e.key === 'Enter' && void save()}
        />
        {showText && <p id="block-text-error" className="error" role="alert">{textMessage}</p>}

        <div className="times">
          <TimeChip label="Start" value={start} disabled={busy} onChange={(v) => { setStart(v); setServerError(undefined); }} />
          <TimeChip label="End" value={end} disabled={busy} invalid={showEnd} describedBy="block-end-error" onChange={(v) => { setEnd(v); setServerError(undefined); }} />
        </div>
        {showEnd && <p id="block-end-error" className="error" role="alert">{endMessage}</p>}

        {asks && (
          <fieldset className="choice">
            <legend className="field-label">{block ? 'Change' : 'Repeats'}</legend>
            <label><input type="radio" name="scope" checked={scope === 'day'} onChange={() => setScope('day')} /> Only {dayLabel(date!)}</label>
            <label><input type="radio" name="scope" checked={scope === 'every'} onChange={() => setScope('every')} /> Every {WEEKDAYS[wd - 1]}</label>
          </fieldset>
        )}

        <button className="primary" onClick={() => void save()} disabled={busy || offline}>{busy ? 'Saving…' : 'Save'}</button>
        {block && (
          <div className="row-actions" style={{ justifyContent: 'center' }}>
            <button className="link delete-link" onClick={remove} disabled={busy || offline}>Delete block</button>
          </div>
        )}
        {offline && <p className="error" role="alert">Needs a connection.</p>}
        {problem && <p className="error" role="alert">{problem}</p>}
      </div>
    </div>
  );
}

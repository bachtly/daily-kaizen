import { Skeleton } from './Skeleton';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const LEADS = [0, 5, 10, 15, 30];

/** Plan days (ISO 1-7, Mon-Fri on by default) and the Heads-up lead time (0 = Off). */
export function PlanSettingsFields({ days, lead, loading, disabled, onDays, onLead }: {
  days: number[]; lead: number; loading?: boolean; disabled?: boolean;
  onDays: (v: number[]) => void; onLead: (v: number) => void;
}) {
  if (loading) return <Skeleton height={120} radius={12} />;
  const toggle = (d: number) => onDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d].sort((a, b) => a - b));
  return (
    <>
      <p className="label" id="days-l">Plan days</p>
      <div className="day-toggles" role="group" aria-labelledby="days-l">
        {DAYS.map((name, i) => (
          <button key={name} type="button" aria-pressed={days.includes(i + 1)} disabled={disabled} onClick={() => toggle(i + 1)}>{name}</button>
        ))}
      </div>
      <p className="label" id="lead-l">Heads-up before each block</p>
      <div className="segmented" role="radiogroup" aria-labelledby="lead-l">
        {LEADS.map((v) => (
          <button key={v} type="button" role="radio" aria-checked={lead === v} disabled={disabled} onClick={() => onLead(v)}>{v === 0 ? 'Off' : `${v}m`}</button>
        ))}
      </div>
      <p className="hint">{lead === 0 ? 'No heads-up pushes.' : `A push ${lead} minutes before each planned block, even in Quiet hours.`}</p>
    </>
  );
}

import { Phone } from './Phone';

/** Placeholder for the Plan tab; the agenda list arrives with the plan-tab slice. */
export function PlanScreen() {
  return (
    <Phone tab="plan">
      <header className="day-head"><h1>Plan</h1></header>
    </Phone>
  );
}

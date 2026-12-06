import type React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from './nav';

import { signOut } from '../data/auth';
import type { CoachNoteRow } from '../data/db';
import { browserEnv, openPush, turnOnPush, type PushState } from '../data/push';
import type { Result } from '../data/request';
import { getTimings, p95 } from '../data/timings';
import { deviceZone, writes } from './liveWrites';
import { CoachNoteSection } from './CoachNote';
import { PushStatus } from './PushStatus';
import { NudgeGapField } from './NudgeGapField';
import { PlanSettingsFields } from './PlanSettingsFields';
import { QuietHoursFields } from './QuietHoursFields';
import { useLogNow } from './LogNow';
import { ConnectionBanner, Phone, type Connection } from './Phone';
import { Skeleton } from './Skeleton';
import { useLocalCopy } from './useLocalCopy';
import { hhmm as clockTime } from './weekFormat';

export type { PushState };

export type SettingsViewProps = {
  connection?: Connection;
  push?: PushState;
  /** Parts still being read: each shows a Skeleton, never a default as if it were real. */
  loading?: { push?: boolean; hours?: boolean; nudge?: boolean; speed?: boolean; plan?: boolean };
  /** Time of the last Local copy refresh, for the offline banner. */
  refreshedAt?: string | null;
  pushBusy?: boolean;
  pushProblem?: string;
  quietStart?: string;
  quietEnd?: string;
  /** The Server refused the hours (`quiet_hours_equal`). Equal fields are caught here too. */
  quietError?: boolean;
  nudgeHours?: number;
  /** The Server refused the gap (`nudge_gap_out_of_range`). */
  nudgeError?: boolean;
  planDays?: number[];
  headsUp?: number;
  saving?: boolean;
  saved?: boolean;
  /** Message under Save after a failed save. */
  saveProblem?: string;
  /** p95 of recent save and refresh durations in ms; null = no samples yet. */
  saveP95?: number | null;
  refreshP95?: number | null;
  signingOut?: boolean;
  /** Message under Sign out after a failed sign-out. */
  signOutProblem?: string;
  onTurnOn?: () => void;
  onQuietStart?: (v: string) => void;
  onQuietEnd?: (v: string) => void;
  onNudgeHours?: (v: number) => void;
  onPlanDays?: (v: number[]) => void;
  onHeadsUp?: (v: number) => void;
  onSave?: () => void;
  onSignOut?: () => void;
  /** The coach note (#80); the section is shown when `onCoachNote` is given. */
  coachNote?: Pick<CoachNoteRow, 'body' | 'source'> | null;
  coachNoteUpdated?: string | null;
  onCoachNote?: (body: string) => Promise<Result<unknown>>;
  /** The floating + and its sheet (live: `useLogNow`). */
  fab?: React.ReactNode;
  sheet?: React.ReactNode;
};

const EQUAL = 'Start and end must differ.';
const ms = (v: number | null | undefined) => (v == null ? '–' : `${v} ms`);

/** Settings: push on/off (AC-6.2), Quiet hours (AC-6.3), the Nudge gap (AC-6.1), Diagnostics and Sign out. */
export function SettingsView({
  connection = 'online', push = 'off', loading = {}, refreshedAt, pushBusy, pushProblem, quietStart = '23:00', quietEnd = '07:00', quietError, nudgeHours = 3, nudgeError, planDays = [1, 2, 3, 4, 5], headsUp = 10,
  saving, saved, saveProblem, saveP95, refreshP95, signingOut, signOutProblem, onTurnOn, onQuietStart = () => {}, onQuietEnd = () => {}, onNudgeHours = () => {}, onPlanDays = () => {}, onHeadsUp = () => {}, onSave, onSignOut,
  coachNote = null, coachNoteUpdated, onCoachNote, fab, sheet,
}: SettingsViewProps) {
  const online = connection !== 'offline';
  const error = quietError || quietStart === quietEnd ? EQUAL : undefined;
  return (
    <Phone tab="settings" busy={Object.values(loading).some(Boolean)} fab={fab} overlay={sheet}>
      <ConnectionBanner state={connection} refreshedAt={refreshedAt} />
      <h1>Settings</h1>

      <section className="panel" aria-labelledby="notif-h">
        <h2 id="notif-h">Notifications</h2>
        <PushStatus state={push} loading={loading.push} online={online} busy={pushBusy} problem={pushProblem} onTurnOn={onTurnOn} />
      </section>

      <section className="panel" aria-labelledby="quiet-h">
        <h2 id="quiet-h">Quiet hours (no Nudges)</h2>
        <QuietHoursFields loading={loading.hours} start={quietStart} end={quietEnd} error={error} disabled={saving} onStart={onQuietStart} onEnd={onQuietEnd} />
      </section>

      <section className="panel" aria-labelledby="nudge-h">
        <h2 id="nudge-h">Nudge gap</h2>
        <NudgeGapField loading={loading.nudge} hours={nudgeHours} error={nudgeError ? 'Choose 1 to 12 hours.' : undefined} disabled={saving} onChange={onNudgeHours} />
      </section>

      <section className="panel" aria-labelledby="plan-h">
        <h2 id="plan-h">Plan</h2>
        <PlanSettingsFields loading={loading.plan} days={planDays} lead={headsUp} disabled={saving || !online} onDays={onPlanDays} onLead={onHeadsUp} />
        {!online && <p className="note">Needs a connection.</p>}
      </section>

      <button className="primary" onClick={onSave} disabled={saving || loading.hours || loading.nudge || loading.plan || !!error || !online}>{saving ? 'Saving…' : 'Save'}</button>
      {!online && <p className="note">Saving needs a connection.</p>}
      {saveProblem && <p className="error" role="alert">{saveProblem}</p>}
      <p className="status" aria-live="polite">{saved ? 'Saved.' : ''}</p>

      {onCoachNote && <CoachNoteSection note={coachNote} online={online} onSave={onCoachNote} updatedLabel={coachNoteUpdated} />}

      <section className="panel" aria-labelledby="diag-h">
        <h2 id="diag-h">Diagnostics</h2>
        {loading.speed
          ? <Skeleton height={38} />
          : <>
              <p className="note">Usually this fast or faster on this device: save {ms(saveP95)} · refresh {ms(refreshP95)}.</p>
            </>}
      </section>

      <section className="panel" aria-labelledby="account-h">
        <h2 id="account-h">Account</h2>
        <button className="secondary" onClick={onSignOut} disabled={signingOut || !online}>{signingOut ? 'Signing out…' : 'Sign out'}</button>
        {!online && <p className="note">Signing out needs a connection.</p>}
        {signOutProblem && <p className="error" role="alert">{signOutProblem}</p>}
      </section>
    </Phone>
  );
}

const hhmm = (t: string) => t.slice(0, 5);
const VAPID = import.meta.env.VITE_VAPID_PUBLIC_KEY as string | undefined;
const pushProblemText = (e?: string) =>
  e === 'unknown' ? 'Needs a connection.' : e === 'session_lost' ? undefined : e ? "Couldn't turn on. Try again." : undefined;

/** The Settings page wired to the Local copy, the Server and the browser's push. */
export function SettingsScreen() {
  const navigate = useNavigate();
  const [online, setOnline] = useState(() => navigator.onLine);
  const [signedOut, setSignedOut] = useState(false);
  const { copy, ready, reload } = useLocalCopy();
  const logNow = useLogNow();
  const [push, setPush] = useState<PushState>();
  const [pushBusy, setPushBusy] = useState(false);
  const [pushProblem, setPushProblem] = useState<string>();
  // The fields show what the Local copy says; once edited, the edit wins and a later refresh doesn't overwrite it.
  const [startEdit, setStartEdit] = useState<string>();
  const [endEdit, setEndEdit] = useState<string>();
  const start = startEdit ?? (copy.settings ? hhmm(copy.settings.quiet_start) : '23:00');
  const end = endEdit ?? (copy.settings ? hhmm(copy.settings.quiet_end) : '07:00');
  const [nudgeEdit, setNudgeEdit] = useState<number>();
  const nudge = nudgeEdit ?? copy.settings?.nudge_gap_hours ?? 3;
  const [daysEdit, setDaysEdit] = useState<number[]>();
  const [leadEdit, setLeadEdit] = useState<number>();
  const planDays = daysEdit ?? copy.settings?.plan_weekdays ?? [1, 2, 3, 4, 5];
  const headsUp = leadEdit ?? copy.settings?.heads_up_minutes ?? 10;
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveProblem, setSaveProblem] = useState<string>();
  const [serverRefused, setServerRefused] = useState(false);
  const [nudgeRefused, setNudgeRefused] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutProblem, setSignOutProblem] = useState<string>();
  const [speed, setSpeed] = useState<{ save: number | null; refresh: number | null }>();

  const report = async (sub: Parameters<typeof writes.upsertPushSubscription>[0]) => {
    const r = await writes.upsertPushSubscription(sub);
    if (!r.ok && r.error === 'session_lost') setSignedOut(true);
    return r;
  };
  const loadSpeed = () =>
    Promise.all([getTimings('save'), getTimings('refresh')]).then(([s, r]) => setSpeed({ save: p95(s), refresh: p95(r) }), () => setSpeed({ save: null, refresh: null }));

  useEffect(() => {
    let live = true;
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    void loadSpeed();
    // Opening the page sends the subscription again when permission is already granted.
    void openPush(browserEnv(), VAPID, report).then((o) => {
      if (!live) return;
      setPush(o.state); // an unsent subscription is not an error here: the next open sends it again
    });
    return () => {
      live = false;
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  const turnOn = async () => {
    setPushBusy(true);
    setPushProblem(undefined);
    const o = await turnOnPush(browserEnv(), VAPID, report);
    setPushBusy(false);
    setPush(o.state);
    setPushProblem(pushProblemText(o.error));
  };
  const save = async () => {
    setSaving(true);
    setSaved(false);
    setSaveProblem(undefined);
    setServerRefused(false);
    setNudgeRefused(false);
    const r = await writes.saveSettings({ quiet_start: start, quiet_end: end, nudge_gap_hours: nudge, plan_weekdays: planDays, heads_up_minutes: headsUp });
    setSaving(false);
    if (r.ok) { setSaved(true); setSignedOut(false); void loadSpeed(); return; }
    if (r.error === 'session_lost') setSignedOut(true);
    else if (r.error === 'quiet_hours_equal') setServerRefused(true);
    else if (r.error === 'nudge_gap_out_of_range') setNudgeRefused(true);
    else setSaveProblem(r.error === 'unknown' ? 'Needs a connection.' : "Couldn't save. Try again.");
  };

  const leave = async () => {
    setSigningOut(true);
    setSignOutProblem(undefined);
    const r = await signOut();
    if (r.ok) { void navigate('/sign-in'); return; }
    setSigningOut(false);
    setSignOutProblem(r.error === 'unknown' ? 'Needs a connection.' : "Couldn't sign out. Try again.");
  };

  return (
    <SettingsView
      connection={signedOut ? 'signed-out' : online ? 'online' : 'offline'}
      push={push ?? 'off'} loading={{ push: !push, hours: !ready || !copy.settings, nudge: !ready || !copy.settings, plan: !ready || !copy.settings, speed: !speed }}
      refreshedAt={copy.refreshedAt ? clockTime(Date.parse(copy.refreshedAt), deviceZone()) : null} pushBusy={pushBusy} pushProblem={pushProblem}
      quietStart={start} quietEnd={end} quietError={serverRefused} nudgeHours={nudge} nudgeError={nudgeRefused} planDays={planDays} headsUp={headsUp} saving={saving} saved={saved} saveProblem={saveProblem}
      saveP95={speed?.save} refreshP95={speed?.refresh} signingOut={signingOut} signOutProblem={signOutProblem}
      onTurnOn={() => void turnOn()}
      onQuietStart={(v) => { setStartEdit(v); setSaved(false); setServerRefused(false); }}
      onQuietEnd={(v) => { setEndEdit(v); setSaved(false); setServerRefused(false); }}
      onNudgeHours={(v) => { setNudgeEdit(v); setSaved(false); setNudgeRefused(false); }}
      onPlanDays={(v) => { setDaysEdit(v); setSaved(false); }}
      onHeadsUp={(v) => { setLeadEdit(v); setSaved(false); }}
      onSave={() => void save()}
      onSignOut={() => void leave()}
      coachNote={copy.coachNote ?? null}
      coachNoteUpdated={copy.coachNote ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: deviceZone() }).format(Date.parse(copy.coachNote.created_at)) : null}
      onCoachNote={async (body) => {
        const r = await writes.setCoachNote(body); // refreshes the Local copy after the Server confirms
        if (r.ok) { await reload(); setSignedOut(false); }
        else if (r.error === 'session_lost') setSignedOut(true);
        return r;
      }}
      fab={logNow.fab} sheet={logNow.sheet}
    />
  );
}

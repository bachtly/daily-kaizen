import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { EntryRow, PlanBlockRow } from '../data/db';
import type { Result } from '../data/request';
import { PlanView, type PlanViewProps } from './PlanScreen';

const ok = { ok: true as const, data: null };
const block = (id: string, text: string, starts: string, ends: string, over: Partial<PlanBlockRow> = {}): PlanBlockRow =>
  ({ id, text, starts, ends, weekday: 1, on_date: null, ...over });
const entry = (from: string, to: string): EntryRow => ({
  id: 'e1', text: 'Logged', started_at: `2026-11-30T${from}:00Z`, ended_at: `2026-11-30T${to}:00Z`, created_at: `2026-11-30T${to}:00Z`,
  time_zone: 'UTC', category_id: null, tag_source: null, suggested_category_id: null, tagging_gave_up_at: null,
});
// Monday 30 Nov 2026, 10:20
const NOW = Date.parse('2026-11-30T10:20:00Z');
const blocks = [block('a', 'Standup', '09:00:00', '09:30:00'), block('b', 'Deep work', '09:30:00', '11:00:00'), block('c', 'Review', '10:30:00', '11:00:00'), block('d', 'Later', '14:00:00', '15:00:00')];

function mount(extra: Partial<PlanViewProps> = {}) {
  const actions = { createEntry: vi.fn<(e: unknown) => Promise<Result<unknown>>>(async () => ok), addBlock: vi.fn(async () => ok), editBlock: vi.fn(async () => ok), deleteBlock: vi.fn(async () => ok) };
  const onPickDay = vi.fn();
  render(
    <MemoryRouter>
      <PlanView
        date="2026-11-30" timeZone="UTC" now={NOW} blocks={blocks} skips={[]} entries={[entry('09:00', '09:30')]} planDays={[1, 2, 3, 4, 5]}
        refreshedAt="2026-11-30T10:15:00Z" actions={actions} onPickDay={onPickDay} {...extra}
      />
    </MemoryRouter>,
  );
  return { actions, onPickDay };
}
afterEach(cleanup);

describe('PlanView', () => {
  it('marks done, missed and next blocks', () => {
    mount();
    const done = screen.getByRole('button', { name: /^Edit Planned Standup 09:00–09:30/ }).closest('.plan-row')!;
    expect(done.className).toContain('done');
    expect(screen.queryByLabelText('Log Standup 09:00–09:30 as planned')).toBeNull();
    expect(screen.getByText('Next · in 10 min')).toBeTruthy();
    expect(screen.getByRole('button', { name: /^Edit Planned Review 10:30–11:00/ }).closest('.plan-row')!.className).toContain('next');
    expect(screen.getByRole('button', { name: /^Edit Planned Later 14:00–15:00/ }).closest('.plan-row')!.className).toBe('plan-row');
  });

  it('AC11: Log as planned writes the Entry from the block in one tap', async () => {
    const { actions } = mount({ blocks: [block('a', 'Standup', '08:00:00', '08:30:00')], entries: [] });
    expect(screen.getByText('Not logged')).toBeTruthy();
    fireEvent.click(screen.getByText('Log as planned'));
    await waitFor(() => expect(actions.createEntry).toHaveBeenCalledTimes(1));
    expect(actions.createEntry.mock.calls[0][0]).toMatchObject({
      text: 'Standup', started_at: '2026-11-30T08:00:00.000Z', ended_at: '2026-11-30T08:30:00.000Z', time_zone: 'UTC',
    });
  });

  it('keeps the failure message after a refused Log as planned', async () => {
    const { actions } = mount({ blocks: [block('a', 'Standup', '08:00:00', '08:30:00')], entries: [] });
    actions.createEntry.mockResolvedValueOnce({ ok: false, error: 'unknown' });
    fireEvent.click(screen.getByText('Log as planned'));
    expect((await screen.findByRole('alert')).textContent).toBe('Needs a connection.');
  });

  it('AC12: a future date can be planned but offers no Log as planned', () => {
    mount({ date: '2026-12-07', blocks: [block('a', 'Standup', '08:00:00', '08:30:00')], entries: [] });
    expect(screen.getByRole('button', { name: /^Edit Planned Standup 08:00–08:30/ })).toBeTruthy();
    expect(screen.queryByText('Log as planned')).toBeNull();
    expect(screen.queryByText('Not logged')).toBeNull();
    expect(screen.queryByText(/^Next/)).toBeNull();
  });

  it('AC13: offline shows the plan from the Local copy and edits need a connection', () => {
    mount({ connection: 'offline' });
    const edit = screen.getByRole('button', { name: /^Edit Planned Later 14:00–15:00/ }) as HTMLButtonElement;
    expect(edit.disabled).toBe(true);
    expect((screen.getByText('Needs a connection') as HTMLButtonElement).disabled).toBe(true);
  });

  it('shows the empty state and opens the New block sheet', () => {
    mount({ blocks: [] });
    expect(screen.getByText(/No plan for Monday/)).toBeTruthy();
    expect(screen.getByText('Copy from another day').getAttribute('href')).toBe('/plan/week');
    fireEvent.click(screen.getByText('Add block'));
    expect(screen.getByText('New block')).toBeTruthy();
  });

  it('opens a block to edit and picks a day from the strip', () => {
    const { onPickDay } = mount();
    fireEvent.click(screen.getByRole('button', { name: /^Edit Planned Later 14:00–15:00/ }));
    expect(screen.getByText('Edit block')).toBeTruthy();
    fireEvent.click(screen.getByText('Cancel'));
    fireEvent.click(screen.getByText('1', { selector: 'b' }).closest('button')!);
    expect(onPickDay).toHaveBeenCalledWith('2026-12-01');
  });

  it('shows a skeleton while the Local copy loads', () => {
    mount({ loading: true, blocks: [] });
    expect(screen.queryByText(/No plan for/)).toBeNull();
  });
});

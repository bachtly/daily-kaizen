import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PlanBlockRow } from '../data/db';
import { WeekPlanView, type WeekPlanViewProps } from './WeekPlanScreen';

const ok = { ok: true as const, data: null };
const block = (id: string, text: string, starts: string, ends: string, over: Partial<PlanBlockRow> = {}): PlanBlockRow =>
  ({ id, text, starts, ends, weekday: 1, on_date: null, ...over });
const blocks = [block('a', 'Standup', '09:00:00', '09:30:00'), block('b', 'Deep work', '09:30:00', '11:00:00'), block('c', 'Once', '12:00:00', '13:00:00', { weekday: null, on_date: '2026-11-30' })];

function mount(extra: Partial<WeekPlanViewProps> = {}) {
  const actions = { addBlock: vi.fn(async () => ok), editBlock: vi.fn(async () => ok), deleteBlock: vi.fn(async () => ok), copyDay: vi.fn(async () => ok) };
  render(
    <MemoryRouter>
      <WeekPlanView blocks={blocks} planDays={[1, 2, 3, 4, 5]} refreshedAt={null} actions={actions} {...extra} />
    </MemoryRouter>,
  );
  return actions;
}
afterEach(cleanup);

describe('WeekPlanView', () => {
  it('AC5: only Plan days get a button', () => {
    mount();
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
    cleanup();
    mount({ planDays: [1, 6] });
    expect(screen.getAllByRole('tab').map((t) => t.textContent)).toEqual(['Mon', 'Sat']);
  });

  it('lists the weekly blocks of the selected day only', () => {
    mount();
    expect(screen.getByLabelText('Edit Standup, every Monday 09:00–09:30')).toBeTruthy();
    expect(screen.queryByText('Once')).toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: 'Tue' }));
    expect(screen.getByText('No plan for Tuesday.')).toBeTruthy();
  });

  it('copies Monday to the picked days', async () => {
    const actions = mount();
    fireEvent.click(screen.getByText('Copy Monday to…'));
    fireEvent.click(screen.getByRole('button', { name: 'Tue' }));
    fireEvent.click(screen.getByRole('button', { name: 'Thu' }));
    fireEvent.click(screen.getByText('Copy to 2 days'));
    await waitFor(() => expect(actions.copyDay).toHaveBeenCalledWith(1, [2, 4], blocks));
  });

  it('offline: read-only with Needs a connection', () => {
    mount({ connection: 'offline' });
    expect((screen.getByLabelText(/^Edit Standup/) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByText('+ Add block') as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByText('Copy Monday to…') as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText('Needs a connection.')).toBeTruthy();
  });
});

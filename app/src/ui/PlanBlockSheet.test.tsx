import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PlanBlockRow } from '../data/db';
import { PlanBlockSheet, type PlanBlockSheetProps } from './PlanBlockSheet';

const ok = { ok: true as const, data: null };
const weekly: PlanBlockRow = { id: 'b1', text: 'Standup', starts: '09:00:00', ends: '09:30:00', weekday: 1, on_date: null };

function mount(extra: Partial<PlanBlockSheetProps> = {}) {
  const w = { onAdd: vi.fn(async () => ok), onEdit: vi.fn(async () => ok), onDelete: vi.fn(async () => ok), onSaved: vi.fn(), onClose: vi.fn() };
  render(<MemoryRouter><PlanBlockSheet date="2026-11-30" {...w} {...extra} /></MemoryRouter>);
  return w;
}
const type = (v: string) => fireEvent.change(screen.getByLabelText('What'), { target: { value: v } });
afterEach(cleanup);

describe('PlanBlockSheet', () => {
  it('refuses empty text on the text field and does not write', () => {
    const w = mount();
    fireEvent.click(screen.getByText('Save'));
    expect(screen.getByLabelText('What').getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByText('Say what you plan to do.')).toBeTruthy();
    expect(w.onAdd).not.toHaveBeenCalled();
  });

  it('refuses end not after start on the End field', () => {
    const w = mount();
    type('Plan');
    fireEvent.change(screen.getByLabelText('End'), { target: { value: '08:00' } });
    fireEvent.click(screen.getByText('Save'));
    expect(screen.getByLabelText('End').getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByLabelText('What').getAttribute('aria-invalid')).toBeNull();
    expect(w.onAdd).not.toHaveBeenCalled();
  });

  it('shows the server refusal on the wrong field', async () => {
    mount({ onAdd: vi.fn(async () => ({ ok: false as const, error: 'plan_end_not_after_start' as const })) });
    type('Plan');
    fireEvent.click(screen.getByText('Save'));
    await waitFor(() => expect(screen.getByLabelText('End').getAttribute('aria-invalid')).toBe('true'));
  });

  it('adds a weekly block on that weekday by default, or one for the date only', async () => {
    const w = mount();
    type(' Plan ');
    expect(screen.getByLabelText('Every Monday')).toBeTruthy();
    fireEvent.click(screen.getByText('Save'));
    await waitFor(() => expect(w.onSaved).toHaveBeenCalled());
    expect(w.onAdd).toHaveBeenCalledWith(expect.objectContaining({ text: 'Plan', starts: '09:00', ends: '10:00', weekday: 1, on_date: null }));
    cleanup();
    const w2 = mount();
    type('Plan');
    fireEvent.click(screen.getByLabelText('Only Mon 30 Nov'));
    fireEvent.click(screen.getByText('Save'));
    await waitFor(() => expect(w2.onAdd).toHaveBeenCalled());
    expect(w2.onAdd).toHaveBeenCalledWith(expect.objectContaining({ weekday: null, on_date: '2026-11-30' }));
  });

  it('adds a weekly block from the Week plan without asking', async () => {
    const w = mount({ date: undefined, weekday: 3 });
    expect(screen.queryByRole('radio')).toBeNull();
    type('Plan');
    fireEvent.click(screen.getByText('Save'));
    await waitFor(() => expect(w.onAdd).toHaveBeenCalled());
    expect(w.onAdd).toHaveBeenCalledWith(expect.objectContaining({ weekday: 3, on_date: null }));
  });

  it('edit and delete pass the chosen scope', async () => {
    const w = mount({ block: weekly });
    fireEvent.click(screen.getByLabelText('Only Mon 30 Nov'));
    type('Standup 2');
    fireEvent.click(screen.getByText('Save'));
    await waitFor(() => expect(w.onEdit).toHaveBeenCalledWith('b1', '2026-11-30', { text: 'Standup 2', starts: '09:00', ends: '09:30' }, 'day'));
    fireEvent.click(screen.getByLabelText('Every Monday'));
    fireEvent.click(screen.getByText('Delete block'));
    await waitFor(() => expect(w.onDelete).toHaveBeenCalledWith('b1', '2026-11-30', 'every'));
  });

  it('disables Save and Delete offline', () => {
    const w = mount({ block: weekly, connection: 'offline' });
    expect((screen.getByText('Save') as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByText('Delete block') as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText('Needs a connection.')).toBeTruthy();
    expect(w.onEdit).not.toHaveBeenCalled();
  });
});

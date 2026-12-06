import type { Meta, StoryObj } from '@storybook/react-vite';
import { PlanBlockSheet } from './PlanBlockSheet';

const ok = async () => ({ ok: true as const, data: null });
const standup = { id: 'b1', text: 'Standup', starts: '09:00:00', ends: '09:30:00', weekday: 1, on_date: null };

const meta = {
  title: 'Screens/Plan block sheet',
  component: PlanBlockSheet,
  parameters: { layout: 'fullscreen' },
  args: { date: '2026-11-30', onAdd: ok, onEdit: ok, onDelete: ok, onSaved: () => {}, onClose: () => {} },
} satisfies Meta<typeof PlanBlockSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const New: Story = { name: 'New block' };
export const Edit: Story = { name: 'Edit: only this day or every Monday', args: { block: standup } };
export const EmptyTextRefused: Story = { name: 'Empty text refused', args: { initialText: '', initialError: 'plan_text_empty' } };
export const EndBeforeStartRefused: Story = {
  name: 'End before start refused',
  args: { initialText: 'Deep work', initialStart: '13:30', initialEnd: '13:00', initialError: 'plan_end_not_after_start' },
};
export const Offline: Story = { args: { block: standup, connection: 'offline' } };

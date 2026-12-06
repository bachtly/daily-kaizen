import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PlanBlockRow } from '../data/db';
import { WeekPlanView } from './WeekPlanScreen';

const ok = async () => ({ ok: true as const, data: null });
const block = (id: string, text: string, starts: string, ends: string, weekday = 1): PlanBlockRow =>
  ({ id, text, starts, ends, weekday, on_date: null });
const blocks = [
  block('a', 'Standup', '09:00:00', '09:30:00'),
  block('b', 'Deep work: design doc', '09:30:00', '11:00:00'),
  block('c', 'Review PRs', '14:00:00', '15:00:00'),
  block('d', 'Weekend run', '08:00:00', '09:00:00', 6),
];

const meta = {
  title: 'Screens/Week plan',
  component: WeekPlanView,
  args: {
    blocks, planDays: [1, 2, 3, 4, 5], refreshedAt: '2026-11-30T10:15:00Z',
    actions: { addBlock: ok, editBlock: ok, deleteBlock: ok, copyDay: ok },
  },
} satisfies Meta<typeof WeekPlanView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Monday: Story = {};
export const EmptyDay: Story = { name: 'Tuesday (empty)', args: { initialDay: 2 } };
export const SaturdayOn: Story = { args: { planDays: [1, 2, 3, 4, 5, 6], initialDay: 6 } };
export const CopyPicker: Story = { args: { initialSheet: 'copy' } };
export const Offline: Story = { args: { connection: 'offline' } };

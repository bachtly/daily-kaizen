import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PlanBlockRow } from '../data/db';
import { PlanView } from './PlanScreen';

const ok = async () => ({ ok: true as const, data: null });
const block = (id: string, text: string, starts: string, ends: string, over: Partial<PlanBlockRow> = {}): PlanBlockRow =>
  ({ id, text, starts, ends, weekday: 1, on_date: null, ...over });
const blocks = [
  block('a', 'Standup', '09:00:00', '09:30:00'),
  block('b', 'Deep work: design doc', '09:30:00', '10:00:00'),
  block('c', 'Review PRs', '10:30:00', '11:00:00'),
  block('d', 'Planning', '14:00:00', '15:00:00', { weekday: null, on_date: '2026-11-30' }),
];

const meta = {
  title: 'Screens/Plan tab',
  component: PlanView,
  args: {
    date: '2026-11-30', timeZone: 'UTC', now: Date.parse('2026-11-30T10:20:00Z'), blocks, skips: [], planDays: [1, 2, 3, 4, 5],
    entries: [{
      id: 'e1', text: 'Standup', started_at: '2026-11-30T09:00:00Z', ended_at: '2026-11-30T09:30:00Z', created_at: '2026-11-30T09:30:00Z',
      time_zone: 'UTC', category_id: null, tag_source: null, suggested_category_id: null, tagging_gave_up_at: null,
    }],
    refreshedAt: '2026-11-30T10:15:00Z', onPickDay: () => {},
    actions: { createEntry: ok, addBlock: ok, editBlock: ok, deleteBlock: ok },
  },
} satisfies Meta<typeof PlanView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Today: Story = {};
export const NoPlanYet: Story = { name: 'No plan yet', args: { blocks: [] } };
export const Offline: Story = { args: { connection: 'offline' } };

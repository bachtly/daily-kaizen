import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { BlockSheet, CopySheet, DayLogOnly, HeadsUpPush, PlanTab, SettingsPlan, WeekFromIcon, WeekPlan } from './PlanMockups';
import { mondayPlan, tuesdayPlan } from './plan.mocks';

// #128 Plan your day: mockups for the design review. Mock data only. Today is Mon 30 Nov 2026, 10:35.

const meta = {
  title: 'Mockups/128 Plan your day',
  parameters: {
    docs: {
      description: {
        component:
          'Design mockups for #128 (docs/design/128-plan-your-day.md), with the owner\'s picks: the plan has its own Plan tab (Q1 B) ' +
          'as an agenda list (Q2 A). The tab bar is Day, Plan, Settings; the Week page opens from an analysis icon on the Day view.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const standup = mondayPlan.find((b) => b.id === 'p3')!;

// ---- Navigation: Day, Plan, Settings; Week behind the analysis icon ----
export const DayView: Story = {
  name: 'Day view: Week behind the analysis icon',
  render: () => <DayLogOnly />,
  parameters: { docs: { description: { story: 'The Day view stays log-only. The bar-chart icon at the top right opens the Week page.' } } },
};
export const WeekPage: Story = { name: 'Week page: opened from the icon', render: () => <WeekFromIcon /> };

// ---- Plan tab ----
export const PlanToday: Story = {
  name: 'Plan tab: today',
  render: () => <PlanTab blocks={mondayPlan} />,
  parameters: { docs: { description: { story: 'Done blocks are struck through, a missed block offers Log as planned, the next block is marked "in 10 min".' } } },
};
export const PlanEmpty: Story = { name: 'Plan tab: no plan yet', render: () => <PlanTab blocks={[]} /> };
export const PlanOffline: Story = { name: 'Plan tab: offline', render: () => <PlanTab blocks={mondayPlan} connection="offline" /> };

// ---- Sheets and the Week plan ----
export const NewBlock: Story = { name: 'Block sheet: new block', render: () => <WeekPlanOverlay sheet={<BlockSheet />} /> };
export const EditBlock: Story = { name: 'Block sheet: edit, only this day or every Monday', render: () => <WeekPlanOverlay sheet={<BlockSheet block={standup} scope="day" />} /> };
export const BlockTextEmpty: Story = { name: 'Block sheet: empty text refused', render: () => <WeekPlanOverlay sheet={<BlockSheet block={standup} error="text" />} /> };
export const BlockEndBeforeStart: Story = { name: 'Block sheet: end before start refused', render: () => <WeekPlanOverlay sheet={<BlockSheet error="end" />} /> };
export const WeekPlanMonday: Story = { name: 'Week plan: Monday', render: () => <WeekPlan day="Mon" blocks={mondayPlan} /> };
export const WeekPlanTuesday: Story = { name: 'Week plan: Tuesday', render: () => <WeekPlan day="Tue" blocks={tuesdayPlan} /> };
export const WeekPlanEmpty: Story = { name: 'Week plan: empty day', render: () => <WeekPlan day="Wed" blocks={[]} /> };
export const WeekPlanSaturday: Story = { name: 'Week plan: Saturday on', render: () => <WeekPlan day="Sat" blocks={[]} days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']} /> };
export const CopyDays: Story = { name: 'Week plan: copy Monday to…', render: () => <WeekPlanOverlay sheet={<CopySheet from="Mon" />} /> };

// ---- Settings and push ----
export const SettingsPlanPanel: Story = { name: 'Settings: Plan days and Heads-up', render: () => <SettingsPlan /> };
export const SettingsHeadsUpOff: Story = { name: 'Settings: Heads-up off, Saturday on', render: () => <SettingsPlan days={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']} lead={0} /> };
export const Push: Story = { name: 'Heads-up push (lock screen)', render: () => <HeadsUpPush /> };

function WeekPlanOverlay({ sheet }: { sheet: ReactNode }) {
  return <WeekPlan day="Mon" blocks={mondayPlan} overlay={sheet} />;
}

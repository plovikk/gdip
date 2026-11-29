import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = { title: 'UI/Badge', component: Badge };
export default meta;
type Story = StoryObj<typeof Badge>;

export const Mint: Story = { args: { children: '7 мин', tone: 'mint' } };
export const Warning: Story = { args: { children: 'Умеренный', tone: 'warning' } };
export const Danger: Story = { args: { children: 'Выраженное эмоциональное истощение (26 баллов)', tone: 'danger' } };
export const Neutral: Story = { args: { children: 'Шкала Ликерта 1–7', tone: 'neutral' } };
export const Outline: Story = { args: { children: 'WCAG 2.2 AA', tone: 'outline', size: 'md' } };
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = { title: 'UI/Alert', component: Alert };
export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    tone: 'info',
    children: 'Инструмент предназначен для скрининга и саморефлексии, а не для постановки клинического диагноза.',
  },
};
export const Warning: Story = {
  args: {
    tone: 'warning',
    children: 'Дышите в своём темпе. При появлении головокружения сделайте паузу или завершите практику.',
  },
};
export const CrisisDanger: Story = {
  args: {
    tone: 'danger',
    title: 'Экстренная психологическая помощь',
    children: 'Если вам грозит опасность, позвоните 112 или 8-800-2000-122 (круглосуточно, бесплатно).',
    isLive: true,
  },
};
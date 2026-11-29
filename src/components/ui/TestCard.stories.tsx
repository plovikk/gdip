import type { Meta, StoryObj } from '@storybook/react-vite';
import { TestCard } from './TestCard';

const meta: Meta<typeof TestCard> = {
  title: 'UI/TestCard',
  component: TestCard,
  argTypes: { onStartTest: { action: 'start-test' }, onRetry: { action: 'retry' } },
};
export default meta;
type Story = StoryObj<typeof TestCard>;

export const GridDefault: Story = {
  args: {
    layout: 'grid',
    title: 'Опросник выгорания Маслач (MBI)',
    category: 'Выгорание',
    durationMinutes: 7,
    description: 'Кристина Маслач · 22 вопроса. Эмоциональное истощение, деперсонализация и личные достижения.',
  },
};
export const ListLayout: Story = { args: { ...GridDefault.args, layout: 'list' } };
export const CompactRelated: Story = { args: { ...GridDefault.args, layout: 'compact' } };
export const LoadingSkeleton: Story = { args: { ...GridDefault.args, loading: true } };
export const ErrorState: Story = {
  args: { ...GridDefault.args, error: 'Не удалось загрузить описание методики. Проверьте соединение.' },
};
export const LongTitleEdgeCase: Story = {
  args: {
    ...GridDefault.args,
    title: 'Шкала комплексной оценки профессионального стресса и эмоциональной устойчивости (расширенная версия)',
  },
};
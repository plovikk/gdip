import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  argTypes: { onClick: { action: 'clicked' } },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { children: 'Пройти тест', variant: 'primary', size: 'md' } };
export const CtaHero: Story = { args: { children: 'Начать экспресс-чекап (4 мин)', variant: 'ctaHero', size: 'lg' } };
export const Secondary: Story = { args: { children: 'Войти через GitHub', variant: 'secondary' } };
export const Ghost: Story = { args: { children: 'Отмена', variant: 'ghost' } };
export const Danger: Story = { args: { children: 'Прервать тестирование', variant: 'danger' } };
export const Loading: Story = { args: { children: 'Сохранение…', loading: true } };
export const Disabled: Story = { args: { children: 'Недоступно', disabled: true } };
export const LongLabelEdgeCase: Story = {
  args: { children: 'Очень длинный заголовок кнопки для проверки переноса на 320px', fullWidth: true },
};
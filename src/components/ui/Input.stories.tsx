import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta: Meta<typeof Input> = { title: 'UI/Input', component: Input };
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = { args: { label: 'Электронная почта', placeholder: 'name@example.ru', type: 'email' } };
export const SearchWithShortcut: Story = {
  args: { label: 'Поиск методики', placeholder: 'Поиск по симптомам (Маслач, Бек)...', shortcutBadge: '⌘ K' },
};
export const WithHint: Story = {
  args: { label: 'Пароль', type: 'password', hint: 'Минимум 8 символов' },
};
export const ErrorState: Story = {
  args: { label: 'Email', defaultValue: 'artem@', error: 'Введите корректный email, например artem@mail.ru' },
};
export const Disabled: Story = { args: { label: 'Email', defaultValue: 'user@gmail.com', disabled: true } };
export const ReadOnly: Story = {
  args: { label: 'Анонимная ссылка', defaultValue: 'https://mindmetric.app/r/anon-8F2K', readOnly: true },
};
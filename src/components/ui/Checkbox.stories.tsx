import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = { title: 'UI/Checkbox', component: Checkbox };
export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Unchecked: Story = { args: { label: 'Только клинически верифицированные', checked: false } };
export const Checked: Story = { args: { label: 'Сохранять результаты без IP-адреса', checked: true } };
export const Disabled: Story = { args: { label: 'Недоступный фильтр', checked: false, disabled: true } };
export const Interactive: Story = {
  render: () => {
    const [val, setVal] = React.useState(false);
    return <Checkbox label="Тревожность" checked={val} onCheckedChange={setVal} />;
  },
};
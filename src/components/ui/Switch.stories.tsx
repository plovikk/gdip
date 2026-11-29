import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = { title: 'UI/Switch', component: Switch };
export default meta;
type Story = StoryObj<typeof Switch>;

export const Off: Story = { args: { label: 'Отключить анимацию (prefers-reduced-motion)', checked: false } };
export const On: Story = { args: { label: 'Ежемесячные напоминания о чекапе', checked: true } };
export const Disabled: Story = { args: { label: 'Режим высокой контрастности (системный)', checked: true, disabled: true } };
export const Interactive: Story = {
  render: () => {
    const [on, setOn] = React.useState(true);
    return <Switch label="Озвучивание фаз дыхания" checked={on} onCheckedChange={setOn} />;
  },
};
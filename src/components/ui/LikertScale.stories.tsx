import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { LikertScale } from './LikertScale';

const meta: Meta<typeof LikertScale> = { title: 'UI/LikertScale', component: LikertScale };
export default meta;
type Story = StoryObj<typeof LikertScale>;

const options7 = [
  { value: 1, label: 'Никогда' },
  { value: 2, label: 'Очень редко' },
  { value: 3, label: 'Редко' },
  { value: 4, label: 'Иногда' },
  { value: 5, label: 'Часто' },
  { value: 6, label: 'Очень часто' },
  { value: 7, label: 'Ежедневно' },
];

export const Unselected: Story = { args: { legend: 'Я чувствую себя эмоционально опустошённым', options: options7 } };
export const SelectedValue4: Story = { args: { ...Unselected.args, selectedValue: 4 } };
export const Interactive: Story = {
  render: () => {
    const [val, setVal] = React.useState<number | undefined>(4);
    return <LikertScale legend="Шкала ответа MBI" options={options7} selectedValue={val} onSelect={setVal} />;
  },
};
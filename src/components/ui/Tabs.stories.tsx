import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = { title: 'UI/Tabs', component: Tabs };
export default meta;
type Story = StoryObj<typeof Tabs>;

const sampleItems = [
  { id: 'about', label: 'О методике', content: <p className="text-[14px]">Методика MBI (1981) оценивает три компонента выгорания.</p> },
  { id: 'scales', label: 'Оцениваемые шкалы', content: <p className="text-[14px]">Эмоциональное истощение, деперсонализация, редукция достижений.</p> },
  { id: 'science', label: 'Научная база', content: <p className="text-[14px]">Альфа Кронбаха α = 0.88 по выборке.</p> },
];

export const Underline: Story = {
  render: () => {
    const [id, setId] = React.useState('about');
    return <Tabs appearance="underline" ariaLabel="Разделы методики MBI" items={sampleItems} activeId={id} onChange={setId} />;
  },
};
export const PillPeriods: Story = {
  render: () => {
    const [id, setId] = React.useState('3m');
    const items = [
      { id: '1m', label: '1 месяц', content: <p>Данные за 1 месяц</p> },
      { id: '3m', label: '3 месяца', content: <p>Данные за 3 месяца</p> },
      { id: '1y', label: '1 год', content: <p>Данные за год</p> },
    ];
    return <Tabs appearance="pill" ariaLabel="Период графика" items={items} activeId={id} onChange={setId} />;
  },
};
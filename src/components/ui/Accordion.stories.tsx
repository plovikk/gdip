import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from './Accordion';

const meta: Meta<typeof Accordion> = { title: 'UI/Accordion', component: Accordion };
export default meta;
type Story = StoryObj<typeof Accordion>;

const faq = [
  { id: '1', question: 'Является ли MindMetric медицинским диагностическим инструментом?', answer: 'Нет. Тесты MindMetric — это инструменты самонаблюдения и скрининга.' },
  { id: '2', question: 'Как защищены мои данные и анонимность?', answer: 'Результаты хранятся без привязки к IP-адресу и не передаются третьим лицам.' },
];

export const AllCollapsed: Story = { args: { items: faq, tone: 'default' } };
export const FirstExpanded: Story = { args: { items: faq, tone: 'bordered', defaultOpenId: '1' } };
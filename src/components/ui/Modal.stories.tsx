import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal } from './Modal';
import { Button } from './Button';

const meta: Meta<typeof Modal> = { title: 'UI/Modal', component: Modal };
export default meta;
type Story = StoryObj<typeof Modal>;

export const ConfirmDangerOpen: Story = {
  args: {
    open: true,
    intent: 'confirm-danger',
    size: 'sm',
    title: 'Прервать тестирование?',
    description: 'Ответы не сохранятся. Вы уверены?',
    cancelLabel: 'Отмена',
    confirmLabel: 'Прервать',
  },
};
export const InfoDialogOpen: Story = {
  args: {
    open: true,
    intent: 'info',
    size: 'md',
    title: 'Анонимная ссылка создана',
    description: 'Вы можете передать эту ссылку специалисту для обсуждения результатов MBI.',
    cancelLabel: 'Закрыть',
  },
};
export const InteractiveTrigger: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>Прервать чекап</Button>
        <Modal
          open={open}
          intent="confirm-danger"
          title="Прервать тестирование?"
          description="Ответы не сохранятся. Вы уверены?"
          confirmLabel="Прервать"
          onClose={() => setOpen(false)}
          onConfirm={() => setOpen(false)}
        />
      </>
    );
  },
};
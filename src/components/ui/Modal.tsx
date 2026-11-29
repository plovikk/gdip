import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';
import { Button } from './Button';

const modalBoxVariants = cva(
  'relative w-full rounded-lg border border-primary-base bg-surface-card shadow-lg',
  {
    variants: {
      size: {
        sm: 'max-w-[440px] p-lg',
        md: 'max-w-[560px] p-[28px]',
      },
      intent: {
        'confirm-danger': '',
        info: '',
        form: '',
      },
    },
    defaultVariants: { size: 'sm', intent: 'info' },
  }
);

export interface ModalProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof modalBoxVariants> {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onClose: () => void;
  onConfirm?: () => void;
}

export const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  ({ className, open, size, intent, title, description, confirmLabel = 'Подтвердить', cancelLabel = 'Отмена', onClose, onConfirm, children, ...props }, ref) => {
    const titleId = React.useId();
    const descId = React.useId();
    const cancelBtnRef = React.useRef<HTMLButtonElement>(null);
    const lastActiveRef = React.useRef<HTMLElement | null>(null);

    React.useEffect(() => {
      if (!open) return;
      lastActiveRef.current = document.activeElement as HTMLElement | null;
      cancelBtnRef.current?.focus();

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      document.addEventListener('keydown', onKeyDown);
      return () => {
        document.removeEventListener('keydown', onKeyDown);
        lastActiveRef.current?.focus();
      };
    }, [open, onClose]);

    if (!open) return null;

    return (
      <div className="fixed inset-0 z-modal flex items-center justify-center bg-[#18232C]/55 p-md">
        <div
          ref={ref}
          role={intent === 'confirm-danger' ? 'alertdialog' : 'dialog'}
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descId : undefined}
          className={cn(modalBoxVariants({ size, intent }), className)}
          {...props}
        >
          <h2 id={titleId} className="text-[22px] font-bold text-text-primary">{title}</h2>
          {description && <p id={descId} className="mt-sm text-[15px] text-text-secondary">{description}</p>}
          {children && <div className="mt-md">{children}</div>}
          <div className="mt-lg flex justify-end gap-sm">
            <Button ref={cancelBtnRef} variant="secondary" onClick={onClose}>{cancelLabel}</Button>
            {onConfirm && (
              <Button variant={intent === 'confirm-danger' ? 'danger' : 'primary'} onClick={onConfirm}>
                {confirmLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }
);
Modal.displayName = 'Modal';
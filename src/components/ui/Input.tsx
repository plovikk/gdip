import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const inputVariants = cva(
  'w-full rounded-md bg-surface-card text-text-primary placeholder:text-text-muted border transition-colors duration-fast focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary-base focus-visible:outline-offset-1 disabled:bg-surface-canvas disabled:opacity-65',
  {
    variants: {
      state: {
        default: 'border-text-muted hover:border-primary-base',
        error: 'border-2 border-semantic-error pr-10',
      },
      inputSize: {
        md: 'min-h-[44px] px-[14px] py-[10px] text-[15px]',
        lg: 'min-h-[50px] px-md py-[14px] text-[15px]',
      },
    },
    defaultVariants: {
      state: 'default',
      inputSize: 'md',
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label: string;
  hint?: string;
  error?: string;
  shortcutBadge?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, id, label, hint, error, shortcutBadge, state, inputSize, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = hint ? `${inputId}-hint` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

    return (
      <div className="flex flex-col gap-[6px]">
        <label htmlFor={inputId} className="text-[14px] font-semibold text-text-primary">
          {label}
        </label>
        <div className="relative flex items-center">
          <input
            ref={ref}
            id={inputId}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={describedBy}
            className={cn(inputVariants({ state: error ? 'error' : state, inputSize }), className)}
            {...props}
          />
          {shortcutBadge && !error && (
            <kbd className="pointer-events-none absolute right-3 rounded-sm bg-surface-canvas px-2 py-0.5 text-[12px] text-text-muted border border-surface-border">
              {shortcutBadge}
            </kbd>
          )}
        </div>
        {hint && <p id={hintId} className="text-[13px] text-text-muted">{hint}</p>}
        {error && <p id={errorId} role="alert" className="text-[13px] font-medium text-semantic-error">{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
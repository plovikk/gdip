import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const checkboxBoxVariants = cva(
  'h-5 w-5 shrink-0 rounded-sm border flex items-center justify-center transition-colors duration-fast',
  {
    variants: {
      checked: {
        true: 'bg-primary-base border-primary-base text-text-inverse',
        false: 'bg-surface-card border-text-muted',
      },
    },
    defaultVariants: { checked: false },
  }
);

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'checked'>,
    VariantProps<typeof checkboxBoxVariants> {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, id, label, checked, disabled, onCheckedChange, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'inline-flex min-h-[44px] cursor-pointer items-center gap-[10px] select-none',
          disabled && 'cursor-not-allowed opacity-60',
          className
        )}
      >
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onCheckedChange(e.target.checked)}
          className="peer sr-only"
          {...props}
        />
        <span
          aria-hidden="true"
          className={cn(
            checkboxBoxVariants({ checked }),
            'peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-primary-base peer-focus-visible:outline-offset-2'
          )}
        >
          {checked && '✓'}
        </span>
        <span className="text-[14px] text-text-primary">{label}</span>
      </label>
    );
  }
);
Checkbox.displayName = 'Checkbox';
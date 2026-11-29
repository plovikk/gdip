import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const switchTrackVariants = cva(
  'relative inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-full p-[3px] transition-colors duration-fast focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary-base focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed',
  {
    variants: {
      checked: {
        true: 'bg-primary-base',
        false: 'bg-text-muted',
      },
    },
    defaultVariants: { checked: false },
  }
);

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'>,
    VariantProps<typeof switchTrackVariants> {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, label, checked, disabled, onCheckedChange, ...props }, ref) => {
    const labelId = React.useId();

    return (
      <div className={cn('flex min-h-[44px] items-center justify-between gap-md', className)}>
        <span id={labelId} className="text-[14px] text-text-primary">{label}</span>
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={checked}
          aria-labelledby={labelId}
          disabled={disabled}
          onClick={() => onCheckedChange(!checked)}
          className={switchTrackVariants({ checked })}
          {...props}
        >
          <span
            aria-hidden="true"
            className={cn(
              'h-[18px] w-[18px] rounded-full bg-surface-card transition-transform duration-fast',
              checked ? 'translate-x-[20px]' : 'translate-x-0'
            )}
          />
        </button>
      </div>
    );
  }
);
Switch.displayName = 'Switch';
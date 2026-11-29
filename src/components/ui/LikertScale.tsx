import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const optionVariants = cva(
  'flex flex-col items-center justify-center gap-sm border p-sm text-center cursor-pointer transition-colors duration-fast focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary-base focus-visible:outline-offset-2',
  {
    variants: {
      selected: {
        true: 'border-primary-base bg-primary-light text-primary-dark',
        false: 'border-surface-border bg-surface-card text-text-primary hover:border-primary-base',
      },
    },
    defaultVariants: { selected: false },
  }
);

export interface ScaleOption {
  value: number;
  label: string;
}

export interface LikertScaleProps
  extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onSelect'>,
    VariantProps<typeof optionVariants> {
  legend: string;
  options: ScaleOption[];
  selectedValue?: number;
  enableNumberShortcuts?: boolean;
  onSelect: (value: number) => void;
}

export const LikertScale = React.forwardRef<HTMLFieldSetElement, LikertScaleProps>(
  ({ className, legend, options, selectedValue, enableNumberShortcuts = true, onSelect, ...props }, ref) => {
    const groupRef = React.useRef<HTMLDivElement>(null);

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (!enableNumberShortcuts || e.ctrlKey || e.metaKey || e.altKey) return;
      const num = Number(e.key);
      if (num >= 1 && num <= options.length) {
        onSelect(options[num - 1].value);
      }
    };

    const selectedLabel = options.find((o) => o.value === selectedValue)?.label;

    return (
      <fieldset ref={ref} className={cn('flex flex-col gap-md', className)} {...props}>
        <legend className="sr-only">{legend}</legend>
        <div
          ref={groupRef}
          role="radiogroup"
          aria-label={legend}
          onKeyDown={handleKeyDown}
          className="grid grid-cols-1 sm:grid-cols-7"
        >
          {options.map((opt) => {
            const isSelected = opt.value === selectedValue;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(opt.value)}
                className={optionVariants({ selected: isSelected })}
              >
                <span className={cn(
                  'flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold',
                  isSelected ? 'bg-primary-base text-text-inverse' : 'bg-surface-canvas text-text-primary'
                )}>
                  {opt.value}
                </span>
                <span className="text-[13px] font-medium">{opt.label}</span>
              </button>
            );
          })}
        </div>
        <div role="status" aria-live="polite" className="text-right text-[13px] text-text-muted">
          {selectedLabel ? `Выбран ответ «${selectedLabel}»` : 'Выберите один из вариантов'}
        </div>
      </fieldset>
    );
  }
);
LikertScale.displayName = 'LikertScale';
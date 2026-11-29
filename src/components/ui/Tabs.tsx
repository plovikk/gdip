import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const tabButtonVariants = cva(
  'px-md py-[10px] text-[14px] font-semibold transition-colors duration-fast focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary-base focus-visible:outline-offset-2',
  {
    variants: {
      appearance: {
        underline: 'border-b-2',
        pill: 'rounded-md',
      },
      selected: {
        true: '',
        false: 'text-text-secondary hover:text-text-primary border-transparent',
      },
    },
    compoundVariants: [
      { appearance: 'underline', selected: true, className: 'border-primary-base text-text-primary' },
      { appearance: 'pill', selected: true, className: 'bg-primary-light text-primary-dark' },
    ],
    defaultVariants: { appearance: 'underline', selected: false },
  }
);

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'>,
    VariantProps<typeof tabButtonVariants> {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel: string;
}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ className, items, activeId, onChange, ariaLabel, appearance, ...props }, ref) => {
    const baseId = React.useId();

    const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
      if (e.key === 'ArrowRight') onChange(items[(idx + 1) % items.length].id);
      if (e.key === 'ArrowLeft') onChange(items[(idx - 1 + items.length) % items.length].id);
      if (e.key === 'Home') onChange(items[0].id);
      if (e.key === 'End') onChange(items[items.length - 1].id);
    };

    return (
      <div ref={ref} className={cn('flex flex-col gap-md', className)} {...props}>
        <div role="tablist" aria-label={ariaLabel} className="flex flex-wrap gap-1 border-b border-surface-border">
          {items.map((item, idx) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                role="tab"
                id={`${baseId}-tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel-${item.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onChange(item.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={tabButtonVariants({ appearance, selected: isSelected })}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        {items.map((item) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`${baseId}-panel-${item.id}`}
            aria-labelledby={`${baseId}-tab-${item.id}`}
            hidden={item.id !== activeId}
            tabIndex={0}
          >
            {item.content}
          </div>
        ))}
      </div>
    );
  }
);
Tabs.displayName = 'Tabs';
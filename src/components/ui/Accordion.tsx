import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const accordionItemVariants = cva('rounded-lg bg-surface-card transition-colors duration-fast', {
  variants: {
    tone: {
      default: 'border border-surface-border',
      bordered: 'border-2 border-primary-base/40',
    },
  },
  defaultVariants: { tone: 'default' },
});

export interface AccordionItemData {
  id: string;
  question: string;
  answer: React.ReactNode;
}

export interface AccordionProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof accordionItemVariants> {
  items: AccordionItemData[];
  defaultOpenId?: string;
}

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ className, tone, items, defaultOpenId, ...props }, ref) => {
    const [openIds, setOpenIds] = React.useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

    const toggle = (id: string) =>
      setOpenIds((prev) => (prev.indexOf(id) !== -1 ? prev.filter((x) => x !== id) : [...prev, id]));

    return (
      <div ref={ref} className={cn('flex flex-col gap-sm', className)} {...props}>
        {items.map((item) => {
          const isOpen = openIds.indexOf(item.id) !== -1;
          const btnId = `acc-btn-${item.id}`;
          const panelId = `acc-panel-${item.id}`;
          return (
            <div key={item.id} className={accordionItemVariants({ tone })}>
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-center justify-between px-lg py-[18px] text-left text-[16px] font-semibold text-text-primary focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary-base"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="px-lg pb-[18px] text-[14px] text-text-secondary">
                {item.answer}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);
Accordion.displayName = 'Accordion';
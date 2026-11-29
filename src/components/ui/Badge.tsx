import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-[6px] rounded-sm font-semibold w-fit',
  {
    variants: {
      tone: {
        mint: 'bg-primary-light text-primary-dark',
        neutral: 'bg-surface-canvas text-text-primary border border-surface-border',
        warning: 'bg-[#FEF3C7] text-[#92400E]',
        danger: 'bg-semantic-error text-text-inverse',
        outline: 'bg-surface-card text-primary-base border border-primary-base',
      },
      size: {
        sm: 'px-[10px] py-1 text-[12px]',
        md: 'px-[12px] py-[6px] text-[13px]',
      },
    },
    defaultVariants: {
      tone: 'mint',
      size: 'sm',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  icon?: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, tone, size, icon, children, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ tone, size }), className)} {...props}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </span>
  )
);
Badge.displayName = 'Badge';
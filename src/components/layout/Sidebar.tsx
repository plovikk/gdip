import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const sidebarVariants = cva(
  'w-full shrink-0 rounded-lg border border-surface-border bg-surface-card p-lg',
  {
    variants: {
      width: {
        sm: 'md:w-[240px]',
        md: 'md:w-[260px]',
        lg: 'md:w-[320px]',
      },
      sticky: {
        true: 'md:sticky md:top-[88px]',
        false: '',
      },
    },
    defaultVariants: { width: 'md', sticky: true },
  }
);

export interface SidebarProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sidebarVariants> {
  ariaLabel?: string;
}

export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ className, width, sticky, ariaLabel = 'Боковая панель', ...props }, ref) => (
    <aside ref={ref} aria-label={ariaLabel} className={cn(sidebarVariants({ width, sticky }), className)} {...props} />
  )
);
Sidebar.displayName = 'Sidebar';
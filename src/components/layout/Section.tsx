import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const sectionVariants = cva('w-full', {
  variants: {
    spacing: {
      sm: 'py-lg',
      md: 'py-xl md:py-2xl',
      lg: 'py-2xl md:py-[64px]',
    },
    tone: {
      canvas: 'bg-surface-canvas',
      card: 'bg-surface-card',
      mint: 'bg-primary-light',
    },
  },
  defaultVariants: { spacing: 'md', tone: 'canvas' },
});

export interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, spacing, tone, ...props }, ref) => (
    <section ref={ref} className={cn(sectionVariants({ spacing, tone }), className)} {...props} />
  )
);
Section.displayName = 'Section';
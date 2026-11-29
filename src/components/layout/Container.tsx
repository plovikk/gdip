import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const containerVariants = cva('mx-auto w-full px-md md:px-xl', {
  variants: {
    size: {
      md: 'max-w-[960px]',
      lg: 'max-w-[1120px]',
      xl: 'max-w-[1280px]',
    },
  },
  defaultVariants: { size: 'lg' },
});

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, size, ...props }, ref) => (
    <div ref={ref} className={cn(containerVariants({ size }), className)} {...props} />
  )
);
Container.displayName = 'Container';
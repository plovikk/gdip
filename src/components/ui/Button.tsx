import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-sm rounded-md font-semibold transition-colors duration-fast focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary-base focus-visible:outline-offset-2 disabled:opacity-65 disabled:pointer-events-none active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary: 'bg-primary-base text-text-inverse hover:bg-primary-dark',
        ctaHero: 'bg-accent-cta text-text-inverse hover:opacity-90',
        secondary: 'bg-surface-card text-primary-base border border-primary-base hover:bg-primary-light',
        ghost: 'bg-transparent text-primary-base hover:bg-primary-light',
        danger: 'bg-semantic-error text-text-inverse hover:opacity-90',
      },
      size: {
        sm: 'min-h-[36px] px-[14px] py-sm text-[13px]',
        md: 'min-h-[44px] px-md py-[10px] text-[14px]',
        lg: 'min-h-[48px] px-lg py-[14px] text-[15px]',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, loading = false, disabled, children, type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    >
      {loading && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {children}
    </button>
  )
);
Button.displayName = 'Button';
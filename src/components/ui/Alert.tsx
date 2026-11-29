import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const alertVariants = cva(
  'flex items-start gap-[12px] rounded-md border px-[18px] py-[14px] text-[14px]',
  {
    variants: {
      tone: {
        info: 'bg-primary-light border-secondary-light text-text-primary',
        warning: 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E]',
        danger: 'bg-[#FEF2F2] border-[#FCA5A5] text-semantic-error',
      },
    },
    defaultVariants: {
      tone: 'info',
    },
  }
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
  isLive?: boolean;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, tone, title, isLive = false, children, ...props }, ref) => (
    <div
      ref={ref}
      role={isLive || tone === 'danger' ? 'alert' : 'note'}
      className={cn(alertVariants({ tone }), className)}
      {...props}
    >
      <div className="flex flex-col gap-1">
        {title && <strong className="font-semibold">{title}</strong>}
        <div>{children}</div>
      </div>
    </div>
  )
);
Alert.displayName = 'Alert';
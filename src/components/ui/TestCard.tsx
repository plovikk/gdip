import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';
import { Badge } from './Badge';
import { Button } from './Button';

const testCardVariants = cva(
  'rounded-lg border border-surface-border bg-surface-card transition-all duration-fast',
  {
    variants: {
      layout: {
        grid: 'flex h-full flex-col gap-md p-lg hover:-translate-y-[2px] hover:border-primary-base hover:shadow-md',
        list: 'flex flex-col md:flex-row md:items-center md:justify-between gap-md px-lg py-[18px] hover:border-primary-base',
        compact: 'flex h-full flex-col gap-[10px] p-[20px] hover:border-primary-base',
      },
    },
    defaultVariants: { layout: 'grid' },
  }
);

export interface TestCardProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof testCardVariants> {
  title: string;
  category: string;
  durationMinutes: number;
  description: string;
  loading?: boolean;
  error?: string;
  onStartTest?: () => void;
  onRetry?: () => void;
}

export const TestCard = React.forwardRef<HTMLElement, TestCardProps>(
  ({ className, layout, title, category, durationMinutes, description, loading, error, onStartTest, onRetry, ...props }, ref) => {
    if (loading) {
      return (
        <article ref={ref} aria-busy="true" className={cn(testCardVariants({ layout }), 'animate-pulse', className)}>
          <div className="h-5 w-20 rounded-sm bg-surface-border" />
          <div className="h-6 w-3/4 rounded-sm bg-surface-border" />
          <div className="h-10 w-full rounded-sm bg-surface-border" />
          <div className="mt-auto h-11 w-full rounded-md bg-surface-border" />
        </article>
      );
    }

    if (error) {
      return (
        <article ref={ref} role="alert" className={cn(testCardVariants({ layout }), 'border-[#FCA5A5] bg-[#FEF2F2]', className)}>
          <p className="text-[14px] text-semantic-error">{error}</p>
          {onRetry && <Button variant="secondary" onClick={onRetry}>Повторить</Button>}
        </article>
      );
    }

    return (
      <article ref={ref} className={cn(testCardVariants({ layout }), className)} {...props}>
        <div className="flex flex-col gap-[10px]">
          <div className="flex items-center justify-between gap-sm">
            <Badge tone="mint">{durationMinutes} мин</Badge>
            <span className="text-[13px] font-medium text-text-muted">{category}</span>
          </div>
          <h3 className="text-[20px] font-bold leading-snug text-text-primary">{title}</h3>
          <p className="text-[14px] leading-relaxed text-text-secondary">{description}</p>
        </div>
        <div className={cn(layout !== 'list' && 'mt-auto pt-sm')}>
          <Button
            variant={layout === 'compact' ? 'secondary' : 'primary'}
            fullWidth={layout !== 'list'}
            aria-label={`Пройти тест: ${title}`}
            onClick={onStartTest}
          >
            {layout === 'compact' ? 'Смотреть тест →' : 'Пройти тест'}
          </Button>
        </div>
      </article>
    );
  }
);
TestCard.displayName = 'TestCard';
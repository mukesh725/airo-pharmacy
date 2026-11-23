import React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'subtle' | 'bordered';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const variants = {
      default:
        'bg-white text-[#222222] border border-[#EAE6DF] hover:border-seed-red/40 shadow-sm hover:shadow-md',
      subtle:
        'bg-seed-surface-strong text-[#222222] border border-[#EAE6DF] hover:border-seed-red/30 shadow-xs',
      bordered:
        'bg-transparent text-[#222222] border border-[#EAE6DF]',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-200',
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

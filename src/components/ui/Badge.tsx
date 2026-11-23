import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'brand' | 'cream' | 'outline' | 'forest';
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'cream', children, ...props }, ref) => {
    const variants = {
      brand: 'bg-seed-red text-white font-medium',
      forest: 'bg-seed-red text-white font-medium', // Backwards-compatible alias to brand red
      cream: 'bg-seed-red-light text-seed-red border border-seed-red/20 font-medium',
      outline: 'bg-transparent text-seed-red border border-seed-red font-medium',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-seed-md px-seed-10 py-seed-3 text-seed-xs uppercase tracking-wider',
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

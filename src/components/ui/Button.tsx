import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-primary font-medium transition-colors duration-seed-fast select-none rounded-seed-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-seed-red focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

    const variants = {
      primary:
        'bg-seed-red text-white hover:bg-seed-red-dark active:bg-seed-red-dark shadow-sm',
      secondary:
        'bg-seed-red-light text-seed-red border border-seed-red/20 hover:bg-seed-red-subtle active:bg-seed-red-subtle',
      outline:
        'bg-transparent text-seed-red border-2 border-seed-red hover:bg-seed-red hover:text-white active:bg-seed-red-dark',
      ghost:
        'bg-transparent text-seed-text-primary hover:bg-seed-red-light hover:text-seed-red active:bg-seed-red-light',
    };

    const sizes = {
      sm: 'min-h-[36px] min-w-[36px] px-seed-16 py-seed-6 text-seed-sm',
      md: 'min-h-[44px] min-w-[44px] px-seed-24 py-seed-8 text-seed-md', // 44px min touch target
      lg: 'min-h-[50px] min-w-[50px] px-seed-32 py-seed-16 text-seed-lg',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-seed-6">
            <svg
              className="h-4 w-4 animate-spin text-current"
              fill="none"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

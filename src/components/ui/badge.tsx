import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: React.ReactNode;
}

const Badge = React.forwardRef<HTMLButtonElement, BadgeProps>(
  ({ className, active = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-medium whitespace-nowrap transition-colors',
          'focus-visible:ring-primary focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
          'cursor-pointer border border-gray-200 disabled:pointer-events-none disabled:opacity-50',
          active
            ? 'bg-primary hover:bg-primary/90 text-white'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };

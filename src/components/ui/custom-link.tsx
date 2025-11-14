import * as React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

export interface LinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  to: string;
}

const CustomLink = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, variant = 'primary', size = 'md', to, ...props }, ref) => {
    return (
      <RouterLink
        to={to}
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium transition-colors',
          'focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
          'cursor-pointer',
          {
            'bg-primary hover:bg-primary/90 text-white': variant === 'primary',
            'bg-secondary hover:bg-secondary/90 text-white':
              variant === 'secondary',
            'border-primary text-primary hover:bg-primary/10 border bg-transparent':
              variant === 'outline',
            'text-primary hover:bg-primary/10': variant === 'ghost',
            'text-primary underline-offset-4 hover:underline':
              variant === 'link',
            'h-9 px-4 text-sm': size === 'sm',
            'h-10 px-6 text-base': size === 'md',
            'h-11 px-8 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);

CustomLink.displayName = 'Link';
export { CustomLink };

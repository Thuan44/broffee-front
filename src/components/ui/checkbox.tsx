import * as React from 'react';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, checked, onChange, ...props }, ref) => {
    return (
      <label className="flex cursor-pointer items-center gap-2">
        <div className="relative inline-flex items-center">
          <input
            type="checkbox"
            className="sr-only"
            checked={checked}
            onChange={onChange}
            ref={ref}
            {...props}
          />
          <div
            className={cn(
              'flex size-5 items-center justify-center rounded border-2 transition-colors',
              checked
                ? 'border-primary bg-primary'
                : 'border-gray-300 bg-white',
              className
            )}
          >
            {checked && <Check className="size-3 text-white" />}
          </div>
        </div>
        {label && (
          <span className="text-sm text-gray-700 select-none">{label}</span>
        )}
      </label>
    );
  }
);
Checkbox.displayName = 'Checkbox';

export { Checkbox };

import * as React from 'react';
import { Input } from './input';
import { cn } from '@/lib/utils';

export interface SearchBarProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void;
  debounceMs?: number;
  placeholder?: string;
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  ({ className, onSearch, debounceMs = 1000, placeholder, ...props }, ref) => {
    const [searchValue, setSearchValue] = React.useState('');
    const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);

    React.useEffect(() => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        if (onSearch) {
          onSearch(searchValue);
        }
      }, debounceMs);

      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, [searchValue, onSearch, debounceMs]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchValue(e.target.value);
    };

    return (
      <Input
        ref={ref}
        type="search"
        placeholder={placeholder || 'Rechercher...'}
        value={searchValue}
        onChange={handleChange}
        className={cn(className)}
        {...props}
      />
    );
  }
);

SearchBar.displayName = 'SearchBar';

export { SearchBar };

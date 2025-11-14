import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export interface HeaderProps {
  title?: string;
  showBack?: boolean;
  actions?: React.ReactNode;
}

export function Header({ title, showBack, actions }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          {showBack && (
            <Link to="/">
              <Button variant="ghost" size="sm">←</Button>
            </Link>
          )}
          {title && <h1 className="text-lg font-semibold">{title}</h1>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}


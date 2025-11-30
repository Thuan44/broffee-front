import { Link } from 'react-router-dom';

export interface FooterProps {
  hide?: boolean;
}

export function Footer({}: FooterProps) {
  return (
    <footer className="bg-background border-t border-gray-200">
      <div className="mx-auto flex min-h-14 flex-col items-center justify-center gap-12 px-4 py-16">
        <Link to="/a-propos" className="text-sm text-gray-600 hover:underline">
          Qu'est-ce que Broffee ?
        </Link>
        <span className="text-xs text-gray-600">
          © Tous droits réservés - TS Code
        </span>
      </div>
    </footer>
  );
}

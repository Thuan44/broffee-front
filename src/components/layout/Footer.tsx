export interface FooterProps {
  hide?: boolean;
}

export function Footer({}: FooterProps) {
  return (
    <footer className="bg-background border-t border-gray-200">
      <div className="container mx-auto flex min-h-14 items-center justify-center px-4 py-3">
        <span className="text-sm text-gray-600">
          © Tous droits réservés - TS Code
        </span>
      </div>
    </footer>
  );
}

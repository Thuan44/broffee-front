import { Header, HeaderProps } from './Header';

export interface LayoutProps {
  children: React.ReactNode;
  headerProps?: HeaderProps;
}

export function Layout({ children, headerProps }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {headerProps && !headerProps.hide && <Header {...headerProps} />}
      <main className="flex-1">{children}</main>
    </div>
  );
}

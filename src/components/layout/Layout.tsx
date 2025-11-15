import { Header, HeaderProps } from './Header';
import { Footer, FooterProps } from './Footer';

export interface LayoutProps {
  children: React.ReactNode;
  headerProps?: HeaderProps;
  footerProps?: FooterProps;
}

export function Layout({ children, headerProps, footerProps }: LayoutProps) {
  return (
    <div className="bg-background flex min-h-screen flex-col">
      {!headerProps?.hide && <Header {...headerProps} />}
      <main className="flex-1 overflow-x-hidden">{children}</main>
      {!footerProps?.hide && <Footer {...footerProps} />}
    </div>
  );
}

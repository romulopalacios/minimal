import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import NotFound from '@/app/not-found';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';

// Mock Next.js navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
  usePathname: () => '/not-found',
}));

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img src={src} alt={alt} {...props} />;
  },
}));

const AllProviders = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider>
    <ToastProvider>
      <WishlistProvider>
        <CartProvider>{children}</CartProvider>
      </WishlistProvider>
    </ToastProvider>
  </ThemeProvider>
);

describe('NotFound Page', () => {
  it('renders 404 heading', () => {
    render(
      <AllProviders>
        <NotFound />
      </AllProviders>
    );

    expect(screen.getByText('404')).toBeInTheDocument();
  });

  it('renders "Página no encontrada" message', () => {
    render(
      <AllProviders>
        <NotFound />
      </AllProviders>
    );

    expect(screen.getByText('Página no encontrada')).toBeInTheDocument();
  });

  it('renders description text', () => {
    render(
      <AllProviders>
        <NotFound />
      </AllProviders>
    );

    expect(
      screen.getByText(/Lo sentimos, la página que buscas no existe/i)
    ).toBeInTheDocument();
  });

  it('renders "Volver al inicio" link', () => {
    render(
      <AllProviders>
        <NotFound />
      </AllProviders>
    );

    const homeLink = screen.getByRole('link', { name: /volver al inicio/i });
    expect(homeLink).toBeInTheDocument();
    expect(homeLink).toHaveAttribute('href', '/');
  });

  it('renders "Ver Catálogo" link', () => {
    render(
      <AllProviders>
        <NotFound />
      </AllProviders>
    );

    const catalogLink = screen.getByRole('link', { name: /ver catálogo/i });
    expect(catalogLink).toBeInTheDocument();
    expect(catalogLink).toHaveAttribute('href', '/#catalogo');
  });

  it('renders helpful links section', () => {
    render(
      <AllProviders>
        <NotFound />
      </AllProviders>
    );

    expect(screen.getByText('Enlaces útiles:')).toBeInTheDocument();
    const coleccionesLinks = screen.getAllByRole('link', { name: /colecciones/i });
    expect(coleccionesLinks.length).toBeGreaterThan(0);
    
    const nosotrosLinks = screen.getAllByRole('link', { name: /nosotros/i });
    expect(nosotrosLinks.length).toBeGreaterThan(0);
    
    expect(screen.getByRole('link', { name: /mis favoritos/i })).toBeInTheDocument();
  });

  it('renders search icon', () => {
    render(
      <AllProviders>
        <NotFound />
      </AllProviders>
    );

    // Check for SVG with lucide-search class
    const searchIcons = document.querySelectorAll('.lucide-search');
    expect(searchIcons.length).toBeGreaterThan(0);
  });

  it('renders Header and Footer', () => {
    render(
      <AllProviders>
        <NotFound />
      </AllProviders>
    );

    // Check for Header by role
    expect(screen.getByRole('banner')).toBeInTheDocument();
    
    // Check for Footer copyright
    expect(screen.getByText(/© 2025 Mobiliario Minimal/i)).toBeInTheDocument();
  });
});

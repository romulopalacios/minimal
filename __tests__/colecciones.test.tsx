import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ColeccionesPage from '@/app/colecciones/page';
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
  usePathname: () => '/colecciones',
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
      <CartProvider>
        <WishlistProvider>{children}</WishlistProvider>
      </CartProvider>
    </ToastProvider>
  </ThemeProvider>
);

describe('ColeccionesPage', () => {
  it('renders the page title', () => {
    render(
      <AllProviders>
        <ColeccionesPage />
      </AllProviders>
    );

    expect(screen.getByText('Nuestras Colecciones')).toBeInTheDocument();
  });

  it('renders the page description', () => {
    render(
      <AllProviders>
        <ColeccionesPage />
      </AllProviders>
    );

    expect(
      screen.getByText(/Explora nuestras cuidadas colecciones/i)
    ).toBeInTheDocument();
  });

  it('renders breadcrumbs', () => {
    render(
      <AllProviders>
        <ColeccionesPage />
      </AllProviders>
    );

    // Breadcrumbs should have specific aria-label
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  });

  it('renders category sections', () => {
    render(
      <AllProviders>
        <ColeccionesPage />
      </AllProviders>
    );

    // Check for some categories (they appear multiple times)
    const salaElements = screen.getAllByText('Sala de Estar');
    expect(salaElements.length).toBeGreaterThan(0);
    
    const mesasElements = screen.getAllByText('Mesas');
    expect(mesasElements.length).toBeGreaterThan(0);
  });

  it('renders products in each category', () => {
    render(
      <AllProviders>
        <ColeccionesPage />
      </AllProviders>
    );

    // Check for some product names
    expect(screen.getByText('Sillón Eames Lounge')).toBeInTheDocument();
    expect(screen.getByText('Mesa de Centro Nogal')).toBeInTheDocument();
  });

  it('renders CTA section', () => {
    render(
      <AllProviders>
        <ColeccionesPage />
      </AllProviders>
    );

    expect(screen.getByText('¿No encuentras lo que buscas?')).toBeInTheDocument();
    expect(screen.getByText('Contactar')).toBeInTheDocument();
  });

  it('renders Header and Footer', () => {
    render(
      <AllProviders>
        <ColeccionesPage />
      </AllProviders>
    );

    // Check for Header by role
    expect(screen.getByRole('banner')).toBeInTheDocument();
    
    // Check for Footer copyright (updated year)
    expect(screen.getByText(/© 2025 Mobiliario Minimal/i)).toBeInTheDocument();
  });
});

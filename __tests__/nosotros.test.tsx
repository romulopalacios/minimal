import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import NosotrosPage from '@/app/nosotros/page';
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
  usePathname: () => '/nosotros',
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

describe('NosotrosPage', () => {
  it('renders the page title', () => {
    render(
      <AllProviders>
        <NosotrosPage />
      </AllProviders>
    );

    // Use getByRole to get the h1 element specifically
    expect(screen.getByRole('heading', { name: 'Sobre Nosotros', level: 1 })).toBeInTheDocument();
  });

  it('renders the page description', () => {
    render(
      <AllProviders>
        <NosotrosPage />
      </AllProviders>
    );

    expect(
      screen.getByText(/Creando espacios que inspiran desde 2015/i)
    ).toBeInTheDocument();
  });

  it('renders breadcrumbs', () => {
    render(
      <AllProviders>
        <NosotrosPage />
      </AllProviders>
    );

    // Breadcrumbs should have specific aria-label
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  });

  it('renders the story section', () => {
    render(
      <AllProviders>
        <NosotrosPage />
      </AllProviders>
    );

    expect(screen.getByText('Nuestra Historia')).toBeInTheDocument();
    expect(screen.getByText(/Minimal nació de la visión/i)).toBeInTheDocument();
  });

  it('renders all company values', () => {
    render(
      <AllProviders>
        <NosotrosPage />
      </AllProviders>
    );

    expect(screen.getByText('Nuestros Valores')).toBeInTheDocument();
    expect(screen.getByText('Pasión por el Diseño')).toBeInTheDocument();
    expect(screen.getByText('Sostenibilidad')).toBeInTheDocument();
    expect(screen.getByText('Calidad Premium')).toBeInTheDocument();
    expect(screen.getByText('Servicio Personalizado')).toBeInTheDocument();
  });

  it('renders team section with all members', () => {
    render(
      <AllProviders>
        <NosotrosPage />
      </AllProviders>
    );

    expect(screen.getByText('Nuestro Equipo')).toBeInTheDocument();
    expect(screen.getByText('Ana Martínez')).toBeInTheDocument();
    expect(screen.getByText('Carlos Ruiz')).toBeInTheDocument();
    expect(screen.getByText('Laura García')).toBeInTheDocument();
    expect(screen.getByText('Miguel Torres')).toBeInTheDocument();
  });

  it('renders contact information', () => {
    render(
      <AllProviders>
        <NosotrosPage />
      </AllProviders>
    );

    expect(screen.getByText('¿Tienes alguna pregunta?')).toBeInTheDocument();
    expect(screen.getByText('Visítanos')).toBeInTheDocument();
    expect(screen.getByText('Escríbenos')).toBeInTheDocument();
    expect(screen.getByText('Llámanos')).toBeInTheDocument();
  });

  it('renders contact links', () => {
    render(
      <AllProviders>
        <NosotrosPage />
      </AllProviders>
    );

    const emailLink = screen.getByText('info@minimal.com');
    expect(emailLink).toHaveAttribute('href', 'mailto:info@minimal.com');

    const phoneLink = screen.getByText('+34 912 345 678');
    expect(phoneLink).toHaveAttribute('href', 'tel:+34912345678');
  });

  it('renders Header and Footer', () => {
    render(
      <AllProviders>
        <NosotrosPage />
      </AllProviders>
    );

    // Check for Header by role
    expect(screen.getByRole('banner')).toBeInTheDocument();
    
    // Check for Footer copyright (updated year)
    expect(screen.getByText(/© 2025 Mobiliario Minimal/i)).toBeInTheDocument();
  });
});

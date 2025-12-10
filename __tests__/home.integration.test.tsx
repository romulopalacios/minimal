import { render, screen } from '@testing-library/react';
import Home from '@/app/page';
import { ToastProvider } from '@/context/ToastContext';

// Mock CartContext
jest.mock('@/context/CartContext', () => ({
  useCart: () => ({
    totalItems: 0,
    openCart: jest.fn(),
    addItem: jest.fn(),
  }),
}));

// Mock WishlistContext
jest.mock('@/context/WishlistContext', () => ({
  useWishlist: () => ({
    items: [],
    itemCount: 0,
    addToWishlist: jest.fn(),
    removeFromWishlist: jest.fn(),
    isInWishlist: jest.fn(),
  }),
}));

// Mock next/link
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>;
  };
});

// Mock ThemeToggle component
jest.mock('@/components/ThemeToggle', () => ({
  ThemeToggle: () => <button>Theme Toggle</button>,
}));

// Helper to render with Toast provider
const renderWithProviders = (component: React.ReactElement) => {
  return render(<ToastProvider>{component}</ToastProvider>);
};

describe('Home Page Integration', () => {
  it('should render Hero section', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText(/Diseño que respira/i)).toBeInTheDocument();
  });

  it('should render ProductCatalog section', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText('Todos')).toBeInTheDocument();
  });

  it('should render Footer', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText(/Todos los derechos reservados/i)).toBeInTheDocument();
    expect(screen.getByText('MOBILIARIO.')).toBeInTheDocument();
  });

  it('should have catalog section with proper ID', () => {
    const { container } = renderWithProviders(<Home />);
    const catalogSection = container.querySelector('#catalogo');
    expect(catalogSection).toBeInTheDocument();
  });

  it('should render multiple product cards', () => {
    renderWithProviders(<Home />);
    // Check for specific products instead
    expect(screen.getByText('Sillón Eames Lounge')).toBeInTheDocument();
    expect(screen.getByText(/9\s+productos/)).toBeInTheDocument();
  });

  it('should render CTA button linking to catalog', () => {
    renderWithProviders(<Home />);
    const ctaButton = screen.getByRole('link', { name: /Explorar Catálogo/i });
    expect(ctaButton).toHaveAttribute('href', '#catalogo');
  });

  it('should have proper page structure', () => {
    const { container } = renderWithProviders(<Home />);
    expect(container.querySelector('main')).toBeInTheDocument();
  });
});

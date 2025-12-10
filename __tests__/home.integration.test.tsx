import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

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

describe('Home Page Integration', () => {
  it('should render Hero section', () => {
    render(<Home />);
    expect(screen.getByText(/Diseño que respira/i)).toBeInTheDocument();
  });

  it('should render ProductCatalog section', () => {
    render(<Home />);
    expect(screen.getByText('Todos')).toBeInTheDocument();
  });

  it('should render Footer', () => {
    render(<Home />);
    expect(screen.getByText(/Todos los derechos reservados/i)).toBeInTheDocument();
    expect(screen.getByText('MOBILIARIO.')).toBeInTheDocument();
  });

  it('should have catalog section with proper ID', () => {
    const { container } = render(<Home />);
    const catalogSection = container.querySelector('#catalogo');
    expect(catalogSection).toBeInTheDocument();
  });

  it('should render multiple product cards', () => {
    render(<Home />);
    // Check for specific products instead
    expect(screen.getByText('Sillón Eames Lounge')).toBeInTheDocument();
    expect(screen.getByText(/9\s+productos/)).toBeInTheDocument();
  });

  it('should render CTA button linking to catalog', () => {
    render(<Home />);
    const ctaButton = screen.getByRole('link', { name: /Explorar Catálogo/i });
    expect(ctaButton).toHaveAttribute('href', '#catalogo');
  });

  it('should have proper page structure', () => {
    const { container } = render(<Home />);
    expect(container.querySelector('main')).toBeInTheDocument();
  });
});

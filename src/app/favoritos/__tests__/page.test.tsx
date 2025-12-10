import React from 'react';
import { render, screen } from '@testing-library/react';
import type { Product } from '@/types';

// Mock the WishlistContext first
const mockUseWishlist = jest.fn();
jest.mock('@/context/WishlistContext', () => ({
  useWishlist: () => mockUseWishlist(),
}));

// Mock ProductCard component
jest.mock('@/components/ProductCard', () => ({
  ProductCard: function MockProductCard({ product }: { product: Product }) {
    return <div data-testid={`product-${product.id}`}>{product.name}</div>;
  },
}));

// Mock Header component
jest.mock('@/components/Header', () => ({
  Header: function MockHeader() {
    return <header data-testid="header">Header</header>;
  },
}));

// Mock Footer component
jest.mock('@/components/Footer', () => ({
  Footer: function MockFooter() {
    return <footer data-testid="footer">Footer</footer>;
  },
}));

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Product 1',
    price: 99.99,
    category: 'Electronics',
    image: '/test1.jpg',
    description: 'Test description 1',
  },
  {
    id: '2',
    name: 'Product 2',
    price: 149.99,
    category: 'Electronics',
    image: '/test2.jpg',
    description: 'Test description 2',
  },
  {
    id: '3',
    name: 'Product 3',
    price: 199.99,
    category: 'Electronics',
    image: '/test3.jpg',
    description: 'Test description 3',
  },
];

// Import the page component after mocks
import FavoritosPage from '@/app/favoritos/page';

describe('Favoritos Page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render page with header and footer', () => {
    mockUseWishlist.mockReturnValue({
      items: [],
      itemCount: 0,
    });

    render(<FavoritosPage />);

    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });

  it('should display empty state when wishlist is empty', () => {
    mockUseWishlist.mockReturnValue({
      items: [],
      itemCount: 0,
    });

    render(<FavoritosPage />);

    expect(screen.getByText('Tu lista de favoritos está vacía')).toBeInTheDocument();
    expect(screen.getByText(/Explora nuestro catálogo/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /ver catálogo/i })).toBeInTheDocument();
  });

  it('should display correct item count in empty state', () => {
    mockUseWishlist.mockReturnValue({
      items: [],
      itemCount: 0,
    });

    render(<FavoritosPage />);

    expect(screen.getByText('Aún no has agregado productos a tu lista de favoritos')).toBeInTheDocument();
  });

  it('should display wishlist items when present', () => {
    mockUseWishlist.mockReturnValue({
      items: mockProducts,
      itemCount: mockProducts.length,
    });

    render(<FavoritosPage />);

    expect(screen.getByTestId('product-1')).toBeInTheDocument();
    expect(screen.getByTestId('product-2')).toBeInTheDocument();
    expect(screen.getByTestId('product-3')).toBeInTheDocument();
  });

  it('should display correct item count with multiple items', () => {
    mockUseWishlist.mockReturnValue({
      items: mockProducts,
      itemCount: mockProducts.length,
    });

    render(<FavoritosPage />);

    expect(screen.getByText('3 productos en tu lista de deseos')).toBeInTheDocument();
  });

  it('should display singular "producto" for one item', () => {
    mockUseWishlist.mockReturnValue({
      items: [mockProducts[0]],
      itemCount: 1,
    });

    render(<FavoritosPage />);

    expect(screen.getByText('1 producto en tu lista de deseos')).toBeInTheDocument();
  });

  it('should display page title', () => {
    mockUseWishlist.mockReturnValue({
      items: [],
      itemCount: 0,
    });

    render(<FavoritosPage />);

    expect(screen.getByRole('heading', { name: 'Mis Favoritos', level: 1 })).toBeInTheDocument();
  });

  it('should render products in a grid layout when items exist', () => {
    mockUseWishlist.mockReturnValue({
      items: mockProducts,
      itemCount: mockProducts.length,
    });

    const { container } = render(<FavoritosPage />);

    // Check for grid container
    const gridContainer = container.querySelector('.grid');
    expect(gridContainer).toBeInTheDocument();
  });

  it('should not render empty state when items exist', () => {
    mockUseWishlist.mockReturnValue({
      items: mockProducts,
      itemCount: mockProducts.length,
    });

    render(<FavoritosPage />);

    expect(screen.queryByText('No tienes favoritos aún')).not.toBeInTheDocument();
    expect(screen.queryByText(/Explora nuestros productos/i)).not.toBeInTheDocument();
  });

  it('should not render product grid when wishlist is empty', () => {
    mockUseWishlist.mockReturnValue({
      items: [],
      itemCount: 0,
    });

    const { container } = render(<FavoritosPage />);

    expect(container.querySelector('.grid')).not.toBeInTheDocument();
  });

  it('should link back to catalog in empty state', () => {
    mockUseWishlist.mockReturnValue({
      items: [],
      itemCount: 0,
    });

    render(<FavoritosPage />);

    const link = screen.getByRole('link', { name: /ver catálogo/i });
    expect(link).toHaveAttribute('href', '/#catalogo');
  });
});

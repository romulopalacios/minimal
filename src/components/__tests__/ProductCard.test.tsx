import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from '../ProductCard';
import type { Product } from '@/types';
import { ToastProvider } from '@/context/ToastContext';

// Mock CartContext
const mockAddItem = jest.fn();
const mockOpenCart = jest.fn();

jest.mock('@/context/CartContext', () => ({
  useCart: () => ({
    addItem: mockAddItem,
    openCart: mockOpenCart,
  }),
}));

// Mock WishlistContext
const mockAddToWishlist = jest.fn();
const mockRemoveFromWishlist = jest.fn();
const mockIsInWishlist = jest.fn();

jest.mock('@/context/WishlistContext', () => ({
  useWishlist: () => ({
    addToWishlist: mockAddToWishlist,
    removeFromWishlist: mockRemoveFromWishlist,
    isInWishlist: mockIsInWishlist,
    items: [],
    itemCount: 0,
  }),
}));

// Helper to render with Toast provider
const renderWithProviders = (component: React.ReactElement) => {
  return render(<ToastProvider>{component}</ToastProvider>);
};

// Mock ThemeToggle
jest.mock('../ThemeToggle', () => ({
  ThemeToggle: () => <div>Theme Toggle Mock</div>,
}));

const mockProduct: Product = {
  id: '1',
  name: 'Test Product',
  category: 'Test Category',
  price: 500,
  image: 'https://example.com/image.jpg',
  description: 'Test description',
  stock: 10,
};

describe('ProductCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it('should render product name', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('should render product category', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Category')).toBeInTheDocument();
  });

  it('should render formatted price', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    expect(screen.getByText('$500')).toBeInTheDocument();
  });

  it('should render product image with correct alt text', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    const image = screen.getByAltText('Test Product');
    expect(image).toBeInTheDocument();
  });

  it('should show "Nuevo" badge for new products', () => {
    const newProduct = { ...mockProduct, isNew: true };
    renderWithProviders(<ProductCard product={newProduct} />);
    expect(screen.getByText('Nuevo')).toBeInTheDocument();
  });

  it('should not show "Nuevo" badge for regular products', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    expect(screen.queryByText('Nuevo')).not.toBeInTheDocument();
  });

  it('should link to product detail page', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    const link = screen.getByLabelText('Ver detalles de Test Product');
    expect(link).toHaveAttribute('href', '/producto/1');
  });

  it('should have link with proper aria-label', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    const link = screen.getByLabelText(/Ver detalles de Test Product/i);
    expect(link).toBeInTheDocument();
  });

  it('should apply hover effects class', () => {
    const { container } = renderWithProviders(<ProductCard product={mockProduct} />);
    const card = container.querySelector('.group');
    expect(card).toBeInTheDocument();
  });

  it('should render add to cart button', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    const addButton = screen.getByLabelText(/Añadir.*al carrito/i);
    expect(addButton).toBeInTheDocument();
  });

  it('should call addItem and openCart when clicking add to cart button', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    const addButton = screen.getByLabelText(/Añadir.*al carrito/i);
    
    fireEvent.click(addButton);
    
    expect(mockAddItem).toHaveBeenCalledWith(mockProduct);
    expect(mockOpenCart).toHaveBeenCalledTimes(1);
  });

  it('should have accessible add to cart button', () => {
    renderWithProviders(<ProductCard product={mockProduct} />);
    const addButton = screen.getByLabelText('Añadir Test Product al carrito');
    expect(addButton).toHaveAttribute('aria-label', 'Añadir Test Product al carrito');
  });
});

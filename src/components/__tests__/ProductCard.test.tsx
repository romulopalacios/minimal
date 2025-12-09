import { render, screen } from '@testing-library/react';
import { ProductCard } from '../ProductCard';
import type { Product } from '@/types';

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
  it('should render product name', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('should render product category', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Category')).toBeInTheDocument();
  });

  it('should render formatted price', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('$500')).toBeInTheDocument();
  });

  it('should render product image with correct alt text', () => {
    render(<ProductCard product={mockProduct} />);
    const image = screen.getByAltText('Test Product');
    expect(image).toBeInTheDocument();
  });

  it('should show "Nuevo" badge for new products', () => {
    const newProduct = { ...mockProduct, isNew: true };
    render(<ProductCard product={newProduct} />);
    expect(screen.getByText('Nuevo')).toBeInTheDocument();
  });

  it('should not show "Nuevo" badge for regular products', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.queryByText('Nuevo')).not.toBeInTheDocument();
  });

  it('should link to product detail page', () => {
    render(<ProductCard product={mockProduct} />);
    const link = screen.getByLabelText('Ver detalles de Test Product');
    expect(link).toHaveAttribute('href', '/producto/1');
  });

  it('should have link with proper aria-label', () => {
    render(<ProductCard product={mockProduct} />);
    const link = screen.getByLabelText(/Ver detalles de Test Product/i);
    expect(link).toBeInTheDocument();
  });

  it('should apply hover effects class', () => {
    const { container } = render(<ProductCard product={mockProduct} />);
    const card = container.querySelector('.group');
    expect(card).toBeInTheDocument();
  });
});

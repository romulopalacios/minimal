import { render, screen } from '@testing-library/react';
import ProductDetailPage, { generateStaticParams, generateMetadata } from '@/app/producto/[id]/page';
import { getProductById } from '@/data/products';

// Mock next/link
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>;
  };
});

// Mock next/navigation
jest.mock('next/navigation', () => ({
  notFound: jest.fn(),
}));

describe('Product Detail Page Integration', () => {
  const mockParams = { id: '1' };

  it('should render product details for valid ID', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    render(Page);

    expect(screen.getByText('Sillón Eames Lounge')).toBeInTheDocument();
    expect(screen.getByText('Sala de Estar')).toBeInTheDocument();
    expect(screen.getByText('$1,200')).toBeInTheDocument();
  });

  it('should render product description', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    render(Page);

    expect(
      screen.getByText(/Icónico sillón de diseño con estructura/i)
    ).toBeInTheDocument();
  });

  it('should render stock information', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    render(Page);

    expect(screen.getByText(/En stock/i)).toBeInTheDocument();
  });

  it('should render back to catalog button', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    render(Page);

    expect(screen.getByText('Volver al catálogo')).toBeInTheDocument();
  });

  it('should have back button with correct link', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    render(Page);

    const backButton = screen.getByText('Volver al catálogo').closest('a');
    expect(backButton).toHaveAttribute('href', '/');
  });

  it('should render add to cart button', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    render(Page);

    const addButton = screen.getByRole('button', { name: /Añadir al carrito/i });
    expect(addButton).toBeInTheDocument();
  });

  it('should generate static params for all products', async () => {
    const params = await generateStaticParams();
    
    expect(params).toHaveLength(9);
    expect(params).toEqual([
      { id: '1' },
      { id: '2' },
      { id: '3' },
      { id: '4' },
      { id: '5' },
      { id: '6' },
      { id: '7' },
      { id: '8' },
      { id: '9' },
    ]);
  });

  it('should generate metadata for product', async () => {
    const metadata = await generateMetadata({ params: mockParams });
    
    expect(metadata.title).toBe('Sillón Eames Lounge | Mobiliario Minimal');
    expect(metadata.description).toContain('Icónico sillón de diseño');
  });

  it('should handle different product IDs', async () => {
    const params = { id: '5' };
    const Page = await ProductDetailPage({ params });
    render(Page);

    expect(screen.getByText('Sofá Modular Beige')).toBeInTheDocument();
    expect(screen.getByText('$2,100')).toBeInTheDocument();
  });

  it('should show "Nuevo" badge for new products', async () => {
    const params = { id: '1' }; // Sillón Eames is new
    const Page = await ProductDetailPage({ params });
    render(Page);

    expect(screen.getByText('Nuevo')).toBeInTheDocument();
  });

  it('should not show "Nuevo" badge for regular products', async () => {
    const params = { id: '2' }; // Mesa de Centro is not new
    const Page = await ProductDetailPage({ params });
    render(Page);

    expect(screen.queryByText('Nuevo')).not.toBeInTheDocument();
  });
});

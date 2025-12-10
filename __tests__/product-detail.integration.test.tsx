import { render, screen } from '@testing-library/react';
import ProductDetailPage, { generateStaticParams, generateMetadata } from '@/app/producto/[id]/page';
import { getProductById } from '@/data/products';
import { ToastProvider } from '@/context/ToastContext';

// Mock CartContext
jest.mock('@/context/CartContext', () => ({
  useCart: () => ({
    addItem: jest.fn(),
    openCart: jest.fn(),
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

// Helper to render with Toast provider
const renderWithProviders = (component: React.ReactElement) => {
  return render(<ToastProvider>{component}</ToastProvider>);
};

// Mock next/navigation
jest.mock('next/navigation', () => ({
  notFound: jest.fn(),
}));

describe('Product Detail Page Integration', () => {
  const mockParams = { id: '1' };

  it('should render product details for valid ID', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    renderWithProviders(Page);

    // Use getByRole for h1 heading to avoid breadcrumb duplication
    expect(screen.getByRole('heading', { name: 'Sillón Eames Lounge', level: 1 })).toBeInTheDocument();
    // Check for category, which may appear in multiple places (breadcrumbs and category label)
    const salaDeEstarElements = screen.getAllByText('Sala de Estar');
    expect(salaDeEstarElements.length).toBeGreaterThan(0);
    expect(screen.getByText('$1,200')).toBeInTheDocument();
  });

  it('should render product description', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    renderWithProviders(Page);

    expect(
      screen.getByText(/Icónico sillón de diseño con estructura/i)
    ).toBeInTheDocument();
  });

  it('should render stock information', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    renderWithProviders(Page);

    expect(screen.getByText(/En stock/i)).toBeInTheDocument();
  });

  it('should render breadcrumbs navigation', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    renderWithProviders(Page);

    // Check for breadcrumbs navigation
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  });

  it('should render add to cart button', async () => {
    const Page = await ProductDetailPage({ params: mockParams });
    renderWithProviders(Page);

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
    renderWithProviders(Page);

    // Use getByRole to get the h1 heading specifically
    expect(screen.getByRole('heading', { name: 'Sofá Modular Beige', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('$2,100')).toBeInTheDocument();
  });

  it('should show "Nuevo" badge for new products', async () => {
    const params = { id: '1' }; // Sillón Eames is new
    const Page = await ProductDetailPage({ params });
    renderWithProviders(Page);

    expect(screen.getByText('Nuevo')).toBeInTheDocument();
  });

  it('should not show "Nuevo" badge for regular products', async () => {
    const params = { id: '2' }; // Mesa de Centro is not new
    const Page = await ProductDetailPage({ params });
    renderWithProviders(Page);

    expect(screen.queryByText('Nuevo')).not.toBeInTheDocument();
  });
});

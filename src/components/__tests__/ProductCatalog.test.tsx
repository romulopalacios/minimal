import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ProductCatalog } from '../ProductCatalog';
import { PRODUCTS } from '@/data/products';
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

// Mock ThemeToggle
jest.mock('../ThemeToggle', () => ({
  ThemeToggle: () => <div>Theme Toggle Mock</div>,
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

describe('ProductCatalog', () => {
  it('should render all products initially', () => {
    renderWithProviders(<ProductCatalog />);
    // Check that all products are rendered
    expect(screen.getByText('Sillón Eames Lounge')).toBeInTheDocument();
    expect(screen.getByText('Mesa de Centro Nogal')).toBeInTheDocument();
    expect(screen.getByText(/9\s+productos/)).toBeInTheDocument();
  });

  it('should render category filter buttons', () => {
    renderWithProviders(<ProductCatalog />);
    expect(screen.getByRole('button', { name: 'Todos' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sala de Estar' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Comedor' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dormitorio' })).toBeInTheDocument();
  });

  it('should render search input', () => {
    renderWithProviders(<ProductCatalog />);
    const searchInput = screen.getByPlaceholderText(/Buscar productos/i);
    expect(searchInput).toBeInTheDocument();
  });

  it('should filter products by category', async () => {
    renderWithProviders(<ProductCatalog />);
    
    const salaButton = screen.getByRole('button', { name: 'Sala de Estar' });
    fireEvent.click(salaButton);

    await waitFor(() => {
      // Should show only Sala de Estar products
      expect(screen.getByText('Sillón Eames Lounge')).toBeInTheDocument();
      expect(screen.getByText('Sofá Modular Beige')).toBeInTheDocument();
      expect(screen.getByText(/2\s+productos/)).toBeInTheDocument();
    });
  });

  it('should show all products when "Todos" is clicked', async () => {
    renderWithProviders(<ProductCatalog />);
    
    // First filter by a category
    const salaButton = screen.getByRole('button', { name: 'Sala de Estar' });
    fireEvent.click(salaButton);

    await waitFor(() => {
      expect(screen.getByText(/2\s+productos/)).toBeInTheDocument();
    });

    // Then click "Todos"
    const todosButton = screen.getByRole('button', { name: 'Todos' });
    fireEvent.click(todosButton);

    await waitFor(() => {
      expect(screen.getByText(/9\s+productos/)).toBeInTheDocument();
    });
  });

  it('should filter products by search term', async () => {
    jest.useFakeTimers();
    renderWithProviders(<ProductCatalog />);
    
    const searchInput = screen.getByPlaceholderText(/Buscar productos/i);
    fireEvent.change(searchInput, { target: { value: 'Lámpara' } });

    // Fast-forward the debounce timer
    jest.advanceTimersByTime(300);

    await waitFor(() => {
      // Should show only products with "Lámpara" in name
      expect(screen.getByText('Lámpara de Pie Arco')).toBeInTheDocument();
      expect(screen.getByText('Lámpara Colgante Esfera')).toBeInTheDocument();
    });

    jest.useRealTimers();
  });

  it('should show no results message when search has no matches', async () => {
    jest.useFakeTimers();
    renderWithProviders(<ProductCatalog />);
    
    const searchInput = screen.getByPlaceholderText(/Buscar productos/i);
    fireEvent.change(searchInput, { target: { value: 'producto inexistente xyz' } });

    // Fast-forward the debounce timer
    jest.advanceTimersByTime(300);

    await waitFor(() => {
      expect(screen.getByText(/No se encontraron productos/i)).toBeInTheDocument();
    });

    jest.useRealTimers();
  });

  it('should clear search when input is emptied', async () => {
    jest.useFakeTimers();
    renderWithProviders(<ProductCatalog />);
    
    const searchInput = screen.getByPlaceholderText(/Buscar productos/i) as HTMLInputElement;
    
    // Enter search term
    fireEvent.change(searchInput, { target: { value: 'Lámpara' } });
    jest.advanceTimersByTime(300);
    
    await waitFor(() => {
      expect(screen.getByText('Lámpara de Pie Arco')).toBeInTheDocument();
      expect(screen.getByText(/2\s+productos/)).toBeInTheDocument();
    });

    // Clear search
    fireEvent.change(searchInput, { target: { value: '' } });
    jest.advanceTimersByTime(300);
    
    await waitFor(() => {
      expect(screen.getByText(/9\s+productos/)).toBeInTheDocument();
    });

    jest.useRealTimers();
  });

  it('should combine category filter and search', async () => {
    jest.useFakeTimers();
    renderWithProviders(<ProductCatalog />);
    
    // Filter by Iluminación
    const iluminacionButton = screen.getByRole('button', { name: 'Iluminación' });
    fireEvent.click(iluminacionButton);

    await waitFor(() => {
      expect(screen.getByText(/2\s+productos/)).toBeInTheDocument();
    });

    // Then search for "Colgante"
    const searchInput = screen.getByPlaceholderText(/Buscar productos/i);
    fireEvent.change(searchInput, { target: { value: 'Colgante' } });
    jest.advanceTimersByTime(300);

    await waitFor(() => {
      expect(screen.getByText('Lámpara Colgante Esfera')).toBeInTheDocument();
      expect(screen.queryByText('Lámpara de Pie Arco')).not.toBeInTheDocument();
    });

    jest.useRealTimers();
  });

  it('should highlight active category button', () => {
    renderWithProviders(<ProductCatalog />);
    
    const todosButton = screen.getByRole('button', { name: 'Todos' });
    expect(todosButton).toHaveClass('bg-neutral-900');
  });

  it('should render product grid layout', () => {
    const { container } = renderWithProviders(<ProductCatalog />);
    const grid = container.querySelector('.grid');
    expect(grid).toBeInTheDocument();
  });
});

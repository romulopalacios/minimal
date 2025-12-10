import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Footer } from '../Footer';
import { ToastProvider } from '@/context/ToastContext';

// Helper to render with Toast provider
const renderWithProviders = (component: React.ReactElement) => {
  return render(<ToastProvider>{component}</ToastProvider>);
};

describe('Footer', () => {
  it('should render company name', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByText('MOBILIARIO.')).toBeInTheDocument();
  });

  it('should render company description', () => {
    renderWithProviders(<Footer />);
    expect(
      screen.getByText(/Elevando el estándar del diseño interior/i)
    ).toBeInTheDocument();
  });

  it('should render Explorar section', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByText('Explorar')).toBeInTheDocument();
  });

  it('should render all explore links', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByText('Sofás')).toBeInTheDocument();
    expect(screen.getByText('Mesas')).toBeInTheDocument();
    expect(screen.getByText('Iluminación')).toBeInTheDocument();
    expect(screen.getByText('Accesorios')).toBeInTheDocument();
  });

  it('should render Compañía section', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByText('Compañía')).toBeInTheDocument();
    expect(screen.getByText('Sobre Nosotros')).toBeInTheDocument();
    expect(screen.getByText('Showrooms')).toBeInTheDocument();
    expect(screen.getByText('Contacto')).toBeInTheDocument();
  });

  it('should render Newsletter section', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByText('Newsletter')).toBeInTheDocument();
    expect(
      screen.getByText(/Recibe actualizaciones sobre nuevos lanzamientos/i)
    ).toBeInTheDocument();
  });

  it('should render email input field', () => {
    renderWithProviders(<Footer />);
    const input = screen.getByPlaceholderText(/Email/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'email');
  });

  it('should render subscribe button', () => {
    renderWithProviders(<Footer />);
    const button = screen.getByRole('button', { name: /OK/i });
    expect(button).toBeInTheDocument();
  });

  it('should handle form submission', async () => {
    renderWithProviders(<Footer />);
    const input = screen.getByPlaceholderText(/Email/i);
    const button = screen.getByRole('button', { name: /OK/i });

    fireEvent.change(input, { target: { value: 'test@example.com' } });
    fireEvent.click(button);

    // Wait for any async operations
    await waitFor(() => {
      expect(input).toHaveValue('test@example.com');
    });
  });

  it('should render copyright text', () => {
    renderWithProviders(<Footer />);
    const currentYear = new Date().getFullYear();
    expect(
      screen.getByText(new RegExp(`${currentYear} Mobiliario Minimal`, 'i'))
    ).toBeInTheDocument();
  });

  it('should render privacy and terms links', () => {
    renderWithProviders(<Footer />);
    expect(screen.getByText('Privacidad')).toBeInTheDocument();
    expect(screen.getByText('Términos')).toBeInTheDocument();
  });

  it('should have proper layout structure', () => {
    const { container } = renderWithProviders(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toBeInTheDocument();
    expect(footer).toHaveClass('bg-neutral-900');
  });
});

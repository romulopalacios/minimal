import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from '../Header';

// Mock next/link
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>;
  };
});

// Mock ThemeToggle component
jest.mock('../ThemeToggle', () => ({
  ThemeToggle: () => <button>Theme Toggle</button>,
}));

describe('Header', () => {
  it('should render logo/brand name', () => {
    render(<Header />);
    expect(screen.getByText('MOBILIARIO')).toBeInTheDocument();
  });

  it('should render navigation links', () => {
    render(<Header />);
    expect(screen.getByText('Catálogo')).toBeInTheDocument();
    expect(screen.getByText('Colecciones')).toBeInTheDocument();
    expect(screen.getByText('Nosotros')).toBeInTheDocument();
  });

  it('should have logo with correct branding', () => {
    render(<Header />);
    expect(screen.getByText('MOBILIARIO')).toBeInTheDocument();
    expect(screen.getByText('.')).toBeInTheDocument();
  });

  it('should render mobile menu button', () => {
    render(<Header />);
    const menuButtons = screen.getAllByRole('button');
    // Should have at least one button (mobile menu)
    expect(menuButtons.length).toBeGreaterThan(0);
  });

  it('should have mobile menu button', () => {
    render(<Header />);
    const menuButton = screen.getByLabelText('Toggle menu');
    expect(menuButton).toBeInTheDocument();
  });

  it('should render theme toggle button', () => {
    render(<Header />);
    expect(screen.getByText('Theme Toggle')).toBeInTheDocument();
  });

  it('should have fixed positioning classes', () => {
    const { container } = render(<Header />);
    const header = container.querySelector('header');
    expect(header?.className).toContain('fixed');
  });

  it('should have transition classes', () => {
    const { container } = render(<Header />);
    const header = container.querySelector('header');
    expect(header?.className).toContain('transition-all');
  });
});

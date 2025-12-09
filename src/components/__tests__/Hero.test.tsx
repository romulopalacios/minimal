import { render, screen } from '@testing-library/react';
import { Hero } from '../Hero';

describe('Hero', () => {
  it('should render main heading', () => {
    render(<Hero />);
    expect(screen.getByText(/Diseño que respira/i)).toBeInTheDocument();
  });

  it('should render subtitle text', () => {
    render(<Hero />);
    expect(
      screen.getByText(/Mobiliario minimalista creado para la vida moderna/i)
    ).toBeInTheDocument();
  });

  it('should render CTA button', () => {
    render(<Hero />);
    const button = screen.getByRole('link', { name: /Explorar Catálogo/i });
    expect(button).toBeInTheDocument();
  });

  it('should link CTA to catalog section', () => {
    render(<Hero />);
    const button = screen.getByRole('link', { name: /Explorar Catálogo/i });
    expect(button).toHaveAttribute('href', '#catalogo');
  });

  it('should have proper heading hierarchy', () => {
    render(<Hero />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
  });

  it('should render with background image', () => {
    const { container } = render(<Hero />);
    const hero = container.firstChild;
    expect(hero).toHaveClass('relative');
    expect(hero).toHaveClass('flex');
  });

  it('should have proper spacing and layout', () => {
    const { container } = render(<Hero />);
    const hero = container.firstChild;
    expect(hero).toHaveClass('h-[90vh]');
  });
});

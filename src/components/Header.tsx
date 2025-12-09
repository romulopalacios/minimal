'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 py-4 shadow-sm backdrop-blur-md dark:bg-neutral-900/90'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-tighter text-neutral-900 dark:text-white">
          MOBILIARIO<span className="text-neutral-400">.</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden space-x-8 text-sm font-medium text-neutral-600 dark:text-neutral-300 md:flex">
          <a href="#catalogo" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Catálogo
          </a>
          <a href="#colecciones" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Colecciones
          </a>
          <a href="#nosotros" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Nosotros
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <button className="relative text-neutral-900 transition-colors hover:text-neutral-600 dark:text-white dark:hover:text-neutral-400">
            <ShoppingBag size={22} strokeWidth={1.5} />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] text-white dark:bg-white dark:text-black">
              0
            </span>
          </button>
          <button
            className="text-neutral-900 dark:text-white md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="animate-fade-in absolute left-0 top-full w-full border-t border-neutral-100 bg-white p-6 shadow-lg dark:border-neutral-800 dark:bg-neutral-900 md:hidden">
          <nav className="flex flex-col space-y-4">
            <a
              href="#catalogo"
              className="text-lg font-medium text-neutral-900 dark:text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Catálogo
            </a>
            <a
              href="#colecciones"
              className="text-lg font-medium text-neutral-900 dark:text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Colecciones
            </a>
            <a
              href="#nosotros"
              className="text-lg font-medium text-neutral-900 dark:text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Nosotros
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

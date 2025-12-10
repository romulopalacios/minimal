'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Heart } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import Link from 'next/link';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const { itemCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 py-3 shadow-sm backdrop-blur-md dark:bg-neutral-900/90'
          : 'bg-white/80 py-3 backdrop-blur-md dark:bg-neutral-900/80'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tighter text-neutral-900 transition-opacity hover:opacity-80 dark:text-white">
          MOBILIARIO<span className="text-neutral-400">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden space-x-8 text-sm font-medium text-neutral-600 dark:text-neutral-300 md:flex">
          <Link href="/#catalogo" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Catálogo
          </Link>
          <Link href="/colecciones" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Colecciones
          </Link>
          <Link href="/nosotros" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Nosotros
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <Link
            href="/favoritos"
            className="relative text-neutral-900 transition-colors hover:text-neutral-600 dark:text-white dark:hover:text-neutral-400"
            aria-label={`Favoritos (${itemCount} items)`}
          >
            <Heart size={22} strokeWidth={1.5} fill={itemCount > 0 ? 'currentColor' : 'none'} />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                {itemCount}
              </span>
            )}
          </Link>
          <button 
            onClick={openCart}
            className="relative text-neutral-900 transition-colors hover:text-neutral-600 dark:text-white dark:hover:text-neutral-400"
            aria-label={`Carrito de compras (${totalItems} items)`}
          >
            <ShoppingBag size={22} strokeWidth={1.5} />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] text-white dark:bg-white dark:text-black">
                {totalItems}
              </span>
            )}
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

      {/* Mobile Menu Overlay & Content */}
      {isMobileMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 top-[72px] z-30 bg-black/50 backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          
          {/* Menu */}
          <div className="fixed left-0 right-0 top-[72px] z-40 animate-slide-down border-t border-neutral-100 bg-white p-6 shadow-lg dark:border-neutral-800 dark:bg-neutral-900 md:hidden">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/#catalogo"
                className="text-lg font-medium text-neutral-900 transition-colors hover:text-neutral-600 dark:text-white dark:hover:text-neutral-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Catálogo
              </Link>
              <Link
                href="/colecciones"
                className="text-lg font-medium text-neutral-900 transition-colors hover:text-neutral-600 dark:text-white dark:hover:text-neutral-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Colecciones
              </Link>
              <Link
                href="/nosotros"
                className="text-lg font-medium text-neutral-900 transition-colors hover:text-neutral-600 dark:text-white dark:hover:text-neutral-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Nosotros
              </Link>
              <Link
                href="/favoritos"
                className="text-lg font-medium text-neutral-900 transition-colors hover:text-neutral-600 dark:text-white dark:hover:text-neutral-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Mis Favoritos {itemCount > 0 && `(${itemCount})`}
              </Link>
              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
                <Link
                  href="/#contacto"
                  className="block rounded-full bg-neutral-900 py-3 text-center font-semibold text-white transition-all hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contactar
                </Link>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

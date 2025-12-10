'use client';

import React from 'react';
import { useWishlist } from '@/context/WishlistContext';
import { ProductCard } from '@/components/ProductCard';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Heart, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export default function FavoritosPage() {
  const { items, itemCount } = useWishlist();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-neutral-50 pt-24 dark:bg-neutral-900">
        <div className="container mx-auto px-6 py-12">
          {/* Breadcrumbs */}
          <Breadcrumbs items={[{ label: 'Mis Favoritos' }]} />

          {/* Header */}
          <div className="mb-12 mt-6">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="text-red-500" size={32} fill="currentColor" />
              <h1 className="text-4xl font-bold text-neutral-900 dark:text-white md:text-5xl">
                Mis Favoritos
              </h1>
            </div>
            <p className="text-lg text-neutral-600 dark:text-neutral-400">
              {itemCount === 0
                ? 'Aún no has agregado productos a tu lista de favoritos'
                : `${itemCount} ${itemCount === 1 ? 'producto' : 'productos'} en tu lista de deseos`}
            </p>
          </div>

          {/* Content */}
          {itemCount === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="mb-6 rounded-full bg-neutral-100 p-8 dark:bg-neutral-800">
                <Heart size={64} className="text-neutral-400" />
              </div>
              <h2 className="mb-4 text-2xl font-semibold text-neutral-900 dark:text-white">
                Tu lista de favoritos está vacía
              </h2>
              <p className="mb-8 max-w-md text-center text-neutral-600 dark:text-neutral-400">
                Explora nuestro catálogo y guarda los productos que más te gusten
              </p>
              <Link
                href="/#catalogo"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-8 py-4 font-semibold text-white transition-all hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
              >
                <ShoppingBag size={20} />
                Ver Catálogo
              </Link>
            </div>
          ) : (
            <>
              {/* Products Grid */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Actions */}
              <div className="mt-12 flex justify-center">
                <Link
                  href="/#catalogo"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-neutral-900 px-8 py-4 font-semibold text-neutral-900 transition-all hover:bg-neutral-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-neutral-900"
                >
                  <ShoppingBag size={20} />
                  Seguir Comprando
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

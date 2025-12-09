import React from 'react';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from './ProductCard';
import type { ProductGridProps } from '@/types';

export const ProductGrid: React.FC<ProductGridProps> = ({ products = PRODUCTS }) => {
  return (
    <section id="catalogo" className="bg-white py-24 dark:bg-neutral-900">
      <div className="container mx-auto px-6">
        <div className="mb-12 flex flex-col items-end justify-between md:flex-row">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-neutral-900 dark:text-white">Piezas Seleccionadas</h2>
            <p className="max-w-md text-neutral-500 dark:text-neutral-400">
              Una curaduría de objetos que transforman el espacio a través de la forma, la luz y la
              materialidad.
            </p>
          </div>

          <div className="hidden md:block">
            <button className="border-b border-neutral-300 pb-1 text-sm font-semibold transition-colors hover:border-neutral-900 dark:border-neutral-600 dark:hover:border-white">
              Ver todo el inventario
            </button>
          </div>
        </div>

        {/* Grid System: 1 col mobile, 2 tablet, 3 desktop */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 3} />
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <button className="border-b border-neutral-300 pb-1 text-sm font-semibold transition-colors hover:border-neutral-900 dark:border-neutral-600 dark:hover:border-white">
            Ver todo el inventario
          </button>
        </div>
      </div>
    </section>
  );
};

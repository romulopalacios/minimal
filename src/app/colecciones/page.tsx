import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Palette, Sofa, Lightbulb, Bed, Table, Archive } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Colecciones - Minimal',
  description: 'Explora nuestras colecciones de muebles organizadas por categoría',
};

// Agrupar productos por categoría
const getProductsByCategory = () => {
  const categories = new Map<string, typeof PRODUCTS>();
  
  PRODUCTS.forEach(product => {
    const current = categories.get(product.category) || [];
    categories.set(product.category, [...current, product]);
  });
  
  return Array.from(categories.entries()).map(([category, products]) => ({
    category,
    products,
  }));
};

// Iconos por categoría
const categoryIcons: Record<string, React.ReactNode> = {
  'Sala de Estar': <Sofa size={32} />,
  'Mesas': <Table size={32} />,
  'Iluminación': <Lightbulb size={32} />,
  'Comedor': <Palette size={32} />,
  'Dormitorio': <Bed size={32} />,
  'Almacenaje': <Archive size={32} />,
};

export default function ColeccionesPage() {
  const collections = getProductsByCategory();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-neutral-50 pt-24 dark:bg-neutral-900">
        <div className="container mx-auto px-6 py-12">
          {/* Breadcrumbs */}
          <Breadcrumbs items={[{ label: 'Colecciones' }]} />

          {/* Hero Section */}
          <div className="mb-16 mt-6 text-center">
            <h1 className="mb-4 text-5xl font-bold text-neutral-900 dark:text-white md:text-6xl">
              Nuestras Colecciones
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
              Explora nuestras cuidadas colecciones de muebles y accesorios, organizadas por
              categoría para facilitar tu búsqueda del estilo perfecto.
            </p>
          </div>

          {/* Collections Grid */}
          <div className="space-y-20">
            {collections.map(({ category, products }) => (
              <section key={category} id={category.toLowerCase().replace(/\s+/g, '-')}>
                {/* Category Header */}
                <div className="mb-8 flex items-center gap-4">
                  <div className="rounded-xl bg-neutral-900 p-4 text-white dark:bg-white dark:text-neutral-900">
                    {categoryIcons[category] || <Palette size={32} />}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-neutral-900 dark:text-white md:text-4xl">
                      {category}
                    </h2>
                    <p className="text-neutral-600 dark:text-neutral-400">
                      {products.length} {products.length === 1 ? 'producto' : 'productos'}
                    </p>
                  </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 rounded-2xl bg-neutral-900 p-12 text-center dark:bg-neutral-800">
            <h2 className="mb-4 text-3xl font-bold text-white">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="mb-8 text-lg text-neutral-300">
              Contáctanos y te ayudaremos a encontrar el mueble perfecto para tu espacio
            </p>
            <a
              href="mailto:info@minimal.com"
              className="inline-block rounded-full bg-white px-8 py-4 font-semibold text-neutral-900 transition-all hover:bg-neutral-100"
            >
              Contactar
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

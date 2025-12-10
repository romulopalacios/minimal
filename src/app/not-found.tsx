import React from 'react';
import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 - Página no encontrada | Mobiliario Minimal',
  description: 'La página que buscas no existe o ha sido movida.',
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6 pt-24 dark:bg-neutral-900">
        <div className="mx-auto max-w-2xl text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-neutral-200 dark:text-neutral-800 md:text-[12rem]">
              404
            </h1>
          </div>

          {/* Icon */}
          <div className="mb-8 flex justify-center">
            <div className="rounded-full bg-neutral-100 p-6 dark:bg-neutral-800">
              <Search size={48} className="text-neutral-400" />
            </div>
          </div>

          {/* Message */}
          <h2 className="mb-4 text-3xl font-bold text-neutral-900 dark:text-white md:text-4xl">
            Página no encontrada
          </h2>
          <p className="mb-8 text-lg text-neutral-600 dark:text-neutral-400">
            Lo sentimos, la página que buscas no existe o ha sido movida. Puede que el enlace esté
            roto o la URL sea incorrecta.
          </p>

          {/* Actions */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3 font-semibold text-white transition-all hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
            >
              <Home size={20} />
              Volver al inicio
            </Link>
            <Link
              href="/#catalogo"
              className="inline-flex items-center gap-2 rounded-full border-2 border-neutral-900 px-6 py-3 font-semibold text-neutral-900 transition-all hover:bg-neutral-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-neutral-900"
            >
              <Search size={20} />
              Ver Catálogo
            </Link>
          </div>

          {/* Helpful Links */}
          <div className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
            <p className="mb-4 text-sm font-medium text-neutral-500 dark:text-neutral-400">
              Enlaces útiles:
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link
                href="/colecciones"
                className="text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                Colecciones
              </Link>
              <span className="text-neutral-300 dark:text-neutral-700">•</span>
              <Link
                href="/nosotros"
                className="text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                Nosotros
              </Link>
              <span className="text-neutral-300 dark:text-neutral-700">•</span>
              <Link
                href="/favoritos"
                className="text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                Mis Favoritos
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

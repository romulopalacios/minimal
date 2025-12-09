import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, ShoppingCart, Heart, Share2, Check } from 'lucide-react';
import Link from 'next/link';
import { getProductById, PRODUCTS } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import type { Metadata } from 'next';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProductById(params.id);

  if (!product) {
    return {
      title: 'Producto no encontrado',
    };
  }

  return {
    title: `${product.name} | Mobiliario Minimal`,
    description: product.description || `Compra ${product.name} - ${product.category}`,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  const features = [
    'Diseño minimalista y atemporal',
    'Materiales de alta calidad',
    'Fabricación artesanal',
    'Garantía de 2 años',
    'Envío gratuito',
  ];

  return (
    <div className="min-h-screen bg-neutral-50 pt-24 dark:bg-neutral-900">
      <div className="container mx-auto px-6 py-12">
        {/* Back Button */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
        >
          <ArrowLeft size={16} />
          Volver al catálogo
        </Link>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Image Section */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-neutral-200 dark:bg-neutral-800">
            {product.isNew && (
              <span className="absolute left-4 top-4 z-10 bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neutral-900 backdrop-blur-sm">
                Nuevo
              </span>
            )}
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Info Section */}
          <div className="flex flex-col">
            <div className="mb-4">
              <p className="mb-2 text-sm text-neutral-500 dark:text-neutral-400">{product.category}</p>
              <h1 className="mb-4 text-4xl font-bold text-neutral-900 dark:text-white">
                {product.name}
              </h1>
              <p className="text-3xl font-bold text-neutral-900 dark:text-white">
                {formatPrice(product.price)}
              </p>
            </div>

            {/* Description */}
            <div className="mb-8 border-t border-neutral-200 pt-8 dark:border-neutral-700">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-white">
                Descripción
              </h2>
              <p className="leading-relaxed text-neutral-600 dark:text-neutral-300">
                {product.description}
              </p>
            </div>

            {/* Features */}
            <div className="mb-8 border-t border-neutral-200 pt-8 dark:border-neutral-700">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-white">
                Características
              </h2>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check
                      size={20}
                      className="mt-0.5 flex-shrink-0 text-green-600 dark:text-green-400"
                    />
                    <span className="text-neutral-600 dark:text-neutral-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stock */}
            <div className="mb-8">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {product.stock && product.stock > 0 ? (
                  <span className="text-green-600 dark:text-green-400">
                    ✓ En stock ({product.stock} disponibles)
                  </span>
                ) : (
                  <span className="text-red-600 dark:text-red-400">Sin stock</span>
                )}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button className="flex-1 rounded-full bg-neutral-900 px-8 py-4 font-semibold text-white transition-all hover:bg-neutral-800 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100">
                <span className="flex items-center justify-center gap-2">
                  <ShoppingCart size={20} />
                  Añadir al carrito
                </span>
              </button>
              <button className="rounded-full border border-neutral-300 p-4 transition-all hover:bg-neutral-100 active:scale-95 dark:border-neutral-600 dark:hover:bg-neutral-800">
                <Heart size={20} />
              </button>
              <button className="rounded-full border border-neutral-300 p-4 transition-all hover:bg-neutral-100 active:scale-95 dark:border-neutral-600 dark:hover:bg-neutral-800">
                <Share2 size={20} />
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-8 space-y-2 text-sm text-neutral-500 dark:text-neutral-400">
              <p>• Entrega estimada: 5-7 días hábiles</p>
              <p>• Devoluciones gratuitas hasta 30 días</p>
              <p>• Atención al cliente: WhatsApp disponible</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import Image from 'next/image';
import { ShoppingCart, Heart } from 'lucide-react';
import type { ProductCardProps } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';

export const ProductCard: React.FC<ProductCardProps> = ({ product, priority = false }) => {
  const { addItem, openCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { success } = useToast();
  const isFavorite = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    success(`${product.name} añadido al carrito`);
    openCart();
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite) {
      removeFromWishlist(product.id);
      success('Eliminado de favoritos');
    } else {
      addToWishlist(product);
      success('Añadido a favoritos');
    }
  };

  return (
    <article className="group relative flex flex-col">
      {/* Image Container */}
      <a href={`/producto/${product.id}`} className="relative mb-4 block aspect-[4/5] overflow-hidden rounded-md bg-neutral-200">
        {product.isNew && (
          <span className="absolute right-3 top-3 z-10 bg-white/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-neutral-900 backdrop-blur-sm">
            Nuevo
          </span>
        )}
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="h-full w-full transform-gpu object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-110"
        />

        {/* Wishlist Button - Always visible */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute left-3 top-3 z-20 rounded-full p-2 shadow-lg transition-all duration-300 ${
            isFavorite
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-white/90 text-neutral-900 backdrop-blur-sm hover:bg-white dark:bg-neutral-800/90 dark:text-white dark:hover:bg-neutral-800'
          }`}
          aria-label={isFavorite ? `Quitar ${product.name} de favoritos` : `Agregar ${product.name} a favoritos`}
        >
          <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* Quick Add Button - Appears on Hover */}
        <button
          onClick={handleAddToCart}
          className="focus:translate-y-0 focus:opacity-100 absolute bottom-4 right-4 z-10 translate-y-4 rounded-full bg-white p-3 text-neutral-900 opacity-0 shadow-lg transition-all duration-300 hover:bg-neutral-900 hover:text-white group-hover:translate-y-0 group-hover:opacity-100 dark:bg-neutral-800 dark:text-white dark:hover:bg-white dark:hover:text-neutral-900"
          aria-label={`Añadir ${product.name} al carrito`}
        >
          <ShoppingCart size={20} />
        </button>
      </a>

      {/* Info */}
      <div className="flex items-start justify-between">
        <div>
          <p className="mb-1 text-xs text-neutral-500 dark:text-neutral-400">{product.category}</p>
          <h3 className="text-lg font-medium text-neutral-900 transition-colors group-hover:text-neutral-600 dark:text-white dark:group-hover:text-neutral-300">
            {product.name}
          </h3>
        </div>
        <p className="text-lg font-semibold text-neutral-900 dark:text-white">{formatPrice(product.price)}</p>
      </div>
      <a href={`/producto/${product.id}`} className="absolute inset-0 z-0" aria-label={`Ver detalles de ${product.name}`} />
    </article>
  );
};

'use client';

import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import { Product } from '@/types';

interface ProductActionsProps {
  product: Product;
}

export function ProductActions({ product }: ProductActionsProps) {
  const { addItem, openCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { success } = useToast();
  const isFavorite = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product);
    success(`${product.name} añadido al carrito`);
    openCart();
  };

  const handleToggleWishlist = () => {
    if (isFavorite) {
      removeFromWishlist(product.id);
      success(`${product.name} eliminado de favoritos`);
    } else {
      addToWishlist(product);
      success(`${product.name} añadido a favoritos`);
    }
  };

  return (
    <div className="flex gap-4">
      <button 
        onClick={handleAddToCart}
        className="flex-1 rounded-full bg-neutral-900 px-8 py-4 font-semibold text-white transition-all hover:bg-neutral-800 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
      >
        <span className="flex items-center justify-center gap-2">
          <ShoppingCart size={20} />
          Añadir al carrito
        </span>
      </button>
      <button 
        onClick={handleToggleWishlist}
        className={`rounded-full p-4 transition-all active:scale-95 ${
          isFavorite 
            ? 'bg-red-500 text-white hover:bg-red-600' 
            : 'border border-neutral-300 hover:bg-neutral-100 dark:border-neutral-600 dark:hover:bg-neutral-800'
        }`}
        title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      >
        <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
    </div>
  );
}

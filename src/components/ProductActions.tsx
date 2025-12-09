'use client';

import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types';

interface ProductActionsProps {
  product: Product;
}

export function ProductActions({ product }: ProductActionsProps) {
  const { addItem, openCart } = useCart();

  const handleAddToCart = () => {
    addItem(product);
    openCart();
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
      <button className="rounded-full border border-neutral-300 p-4 transition-all hover:bg-neutral-100 active:scale-95 dark:border-neutral-600 dark:hover:bg-neutral-800">
        <Heart size={20} />
      </button>
    </div>
  );
}

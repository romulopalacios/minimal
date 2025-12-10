'use client';

import React from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import type { Product } from '@/types';

interface WishlistButtonProps {
  product: Product;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const WishlistButton: React.FC<WishlistButtonProps> = ({ 
  product, 
  size = 'md',
  showLabel = false 
}) => {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const isFavorite = isInWishlist(product.id);

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const sizeClasses = {
    sm: 'p-2',
    md: 'p-2',
    lg: 'p-3',
  };

  const iconSizes = {
    sm: 16,
    md: 18,
    lg: 24,
  };

  return (
    <button
      onClick={handleToggle}
      className={`${sizeClasses[size]} rounded-full shadow-lg transition-all duration-300 ${
        isFavorite
          ? 'bg-red-500 text-white hover:bg-red-600 hover:scale-110'
          : 'bg-white/90 text-neutral-900 backdrop-blur-sm hover:bg-white hover:scale-110 dark:bg-neutral-800/90 dark:text-white dark:hover:bg-neutral-800'
      }`}
      aria-label={isFavorite ? `Quitar ${product.name} de favoritos` : `Agregar ${product.name} a favoritos`}
      title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
    >
      <div className="flex items-center gap-2">
        <Heart size={iconSizes[size]} fill={isFavorite ? 'currentColor' : 'none'} />
        {showLabel && (
          <span className="text-sm font-medium">
            {isFavorite ? 'En favoritos' : 'Agregar a favoritos'}
          </span>
        )}
      </div>
    </button>
  );
};

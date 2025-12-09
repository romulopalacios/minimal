'use client';

import { useCart } from '@/context/CartContext';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import { useEffect } from 'react';

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 z-50 flex h-full w-full flex-col bg-white shadow-2xl transition-transform dark:bg-neutral-900 sm:w-[400px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 p-6 dark:border-neutral-700">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            <h2 className="text-lg font-semibold">
              Carrito ({totalItems})
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="rounded-full p-2 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
            aria-label="Cerrar carrito"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <ShoppingBag className="h-16 w-16 text-neutral-300 dark:text-neutral-600" />
            <div>
              <p className="mb-2 text-lg font-medium">Tu carrito está vacío</p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Agrega productos para comenzar tu compra
              </p>
            </div>
            <button
              onClick={closeCart}
              className="mt-4 rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-800 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
            >
              Explorar Catálogo
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-700"
                  >
                    {/* Image */}
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-neutral-100 dark:bg-neutral-800">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-medium line-clamp-1">
                          {item.product.name}
                        </h3>
                        <p className="mt-1 text-xs text-neutral-500">
                          {item.product.category}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            className="rounded-full p-1 transition-colors hover:bg-neutral-100 disabled:opacity-50 dark:hover:bg-neutral-800"
                            aria-label="Disminuir cantidad"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="rounded-full p-1 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
                            aria-label="Aumentar cantidad"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="rounded-full p-1 text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-950"
                          aria-label="Eliminar producto"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="flex flex-col items-end justify-between">
                      <p className="text-sm font-semibold">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-neutral-500">
                          {formatPrice(item.product.price)} c/u
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Clear Cart */}
              {items.length > 0 && (
                <button
                  onClick={clearCart}
                  className="mt-4 w-full text-center text-sm text-red-600 transition-colors hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                >
                  Vaciar carrito
                </button>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-neutral-200 p-6 dark:border-neutral-700">
              {/* Subtotal */}
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-neutral-600 dark:text-neutral-400">
                  Subtotal
                </span>
                <span className="font-medium">{formatPrice(totalPrice)}</span>
              </div>

              {/* Shipping */}
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-neutral-600 dark:text-neutral-400">
                  Envío
                </span>
                <span className="font-medium text-green-600 dark:text-green-400">
                  Gratis
                </span>
              </div>

              {/* Total */}
              <div className="mb-6 flex items-center justify-between border-t border-neutral-200 pt-4 dark:border-neutral-700">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-xl font-bold">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              {/* Checkout Button */}
              <button className="w-full rounded-full bg-neutral-900 px-6 py-4 text-center font-semibold text-white transition-all hover:bg-neutral-800 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100">
                Proceder al Pago
              </button>

              <p className="mt-4 text-center text-xs text-neutral-500">
                Envío gratuito • Devoluciones en 30 días
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
}

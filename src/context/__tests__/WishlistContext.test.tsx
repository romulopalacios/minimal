import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { WishlistProvider, useWishlist } from '../WishlistContext';
import type { Product } from '@/types';

// Mock product for testing
const mockProduct: Product = {
  id: '1',
  name: 'Test Product',
  price: 99.99,
  category: 'Electronics',
  image: '/test.jpg',
  description: 'Test description',
};

const mockProduct2: Product = {
  id: '2',
  name: 'Test Product 2',
  price: 149.99,
  category: 'Electronics',
  image: '/test2.jpg',
  description: 'Test description 2',
};

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    },
    removeItem: (key: string) => {
      delete store[key];
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('WishlistContext', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('should initialize with empty wishlist', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    expect(result.current.items).toEqual([]);
    expect(result.current.itemCount).toBe(0);
  });

  it('should add product to wishlist', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    act(() => {
      result.current.addToWishlist(mockProduct);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0]).toEqual(mockProduct);
    expect(result.current.itemCount).toBe(1);
  });

  it('should not add duplicate products to wishlist', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    act(() => {
      result.current.addToWishlist(mockProduct);
      result.current.addToWishlist(mockProduct);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.itemCount).toBe(1);
  });

  it('should add multiple different products to wishlist', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    act(() => {
      result.current.addToWishlist(mockProduct);
      result.current.addToWishlist(mockProduct2);
    });

    expect(result.current.items).toHaveLength(2);
    expect(result.current.itemCount).toBe(2);
  });

  it('should remove product from wishlist', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    act(() => {
      result.current.addToWishlist(mockProduct);
      result.current.addToWishlist(mockProduct2);
    });

    expect(result.current.items).toHaveLength(2);

    act(() => {
      result.current.removeFromWishlist(mockProduct.id);
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0]).toEqual(mockProduct2);
    expect(result.current.itemCount).toBe(1);
  });

  it('should check if product is in wishlist', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    expect(result.current.isInWishlist(mockProduct.id)).toBe(false);

    act(() => {
      result.current.addToWishlist(mockProduct);
    });

    expect(result.current.isInWishlist(mockProduct.id)).toBe(true);
    expect(result.current.isInWishlist(mockProduct2.id)).toBe(false);
  });

  it('should clear entire wishlist', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    act(() => {
      result.current.addToWishlist(mockProduct);
      result.current.addToWishlist(mockProduct2);
    });

    expect(result.current.items).toHaveLength(2);

    act(() => {
      result.current.clearWishlist();
    });

    expect(result.current.items).toEqual([]);
    expect(result.current.itemCount).toBe(0);
  });

  it('should persist wishlist to localStorage', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    act(() => {
      result.current.addToWishlist(mockProduct);
    });

    const stored = localStorageMock.getItem('wishlist');
    expect(stored).toBeTruthy();
    
    const parsed = JSON.parse(stored!);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].id).toBe(mockProduct.id);
  });

  it('should load wishlist from localStorage on mount', () => {
    // Pre-populate localStorage
    localStorageMock.setItem('wishlist', JSON.stringify([mockProduct, mockProduct2]));

    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    expect(result.current.items).toHaveLength(2);
    expect(result.current.itemCount).toBe(2);
    expect(result.current.items[0]).toEqual(mockProduct);
    expect(result.current.items[1]).toEqual(mockProduct2);
  });

  it('should handle corrupted localStorage data gracefully', () => {
    localStorageMock.setItem('wishlist', 'invalid json');

    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    expect(result.current.items).toEqual([]);
    expect(result.current.itemCount).toBe(0);
  });

  it('should throw error when useWishlist is used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => useWishlist());
    }).toThrow('useWishlist must be used within a WishlistProvider');

    consoleSpy.mockRestore();
  });

  it('should update itemCount when items change', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    expect(result.current.itemCount).toBe(0);

    act(() => {
      result.current.addToWishlist(mockProduct);
    });

    expect(result.current.itemCount).toBe(1);

    act(() => {
      result.current.addToWishlist(mockProduct2);
    });

    expect(result.current.itemCount).toBe(2);

    act(() => {
      result.current.removeFromWishlist(mockProduct.id);
    });

    expect(result.current.itemCount).toBe(1);
  });

  it('should persist changes after clearing wishlist', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    act(() => {
      result.current.addToWishlist(mockProduct);
      result.current.clearWishlist();
    });

    const stored = localStorageMock.getItem('wishlist');
    expect(stored).toBeTruthy();
    
    const parsed = JSON.parse(stored!);
    expect(parsed).toEqual([]);
  });

  it('should handle removing non-existent product gracefully', () => {
    const { result } = renderHook(() => useWishlist(), {
      wrapper: WishlistProvider,
    });

    act(() => {
      result.current.addToWishlist(mockProduct);
    });

    expect(result.current.items).toHaveLength(1);

    act(() => {
      result.current.removeFromWishlist('non-existent-id');
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0]).toEqual(mockProduct);
  });
});

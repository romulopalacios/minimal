import { supabase } from '@/lib/supabase';
import type { Product } from '@/types';
import type { Database } from '../types/database';
import { PRODUCTS as MOCK_PRODUCTS } from '@/data/products';

type ProductRow = Database['public']['Tables']['products']['Row'];

const USE_SUPABASE = !!(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

/**
 * Get all products from Supabase or fallback to mock data
 */
export async function getAllProducts(): Promise<Product[]> {
  if (!USE_SUPABASE) {
    console.log('Using mock products data');
    return MOCK_PRODUCTS;
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching products from Supabase:', error);
      return MOCK_PRODUCTS;
    }

    // Map Supabase data to Product type
    return (data || []).map((item: ProductRow) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      image: item.image,
      description: item.description,
      stock: item.stock,
      isNew: item.isNew,
    }));
  } catch (error) {
    console.error('Error connecting to Supabase:', error);
    return MOCK_PRODUCTS;
  }
}

/**
 * Get a single product by ID from Supabase or fallback to mock data
 */
export async function getProductById(id: string): Promise<Product | null> {
  if (!USE_SUPABASE) {
    return MOCK_PRODUCTS.find((p) => p.id === id) || null;
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching product from Supabase:', error);
      return MOCK_PRODUCTS.find((p) => p.id === id) || null;
    }

    if (!data) {
      return MOCK_PRODUCTS.find((p) => p.id === id) || null;
    }

    const product: ProductRow = data;
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image,
      description: product.description,
      stock: product.stock,
      isNew: product.isNew,
    };
  } catch (error) {
    console.error('Error connecting to Supabase:', error);
    return MOCK_PRODUCTS.find((p) => p.id === id) || null;
  }
}

/**
 * Get products by category from Supabase or fallback to mock data
 */
export async function getProductsByCategory(category: string): Promise<Product[]> {
  if (!USE_SUPABASE) {
    return MOCK_PRODUCTS.filter((p) => p.category === category);
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching products by category from Supabase:', error);
      return MOCK_PRODUCTS.filter((p) => p.category === category);
    }

    return (data || []).map((item: ProductRow) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      image: item.image,
      description: item.description,
      stock: item.stock,
      isNew: item.isNew,
    }));
  } catch (error) {
    console.error('Error connecting to Supabase:', error);
    return MOCK_PRODUCTS.filter((p) => p.category === category);
  }
}

/**
 * Search products by query from Supabase or fallback to mock data
 */
export async function searchProducts(query: string): Promise<Product[]> {
  if (!USE_SUPABASE) {
    const lowerQuery = query.toLowerCase();
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        (p.description?.toLowerCase().includes(lowerQuery) ?? false)
    );
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error searching products in Supabase:', error);
      const lowerQuery = query.toLowerCase();
      return MOCK_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(lowerQuery) ||
          (p.description?.toLowerCase().includes(lowerQuery) ?? false)
      );
    }

    return (data || []).map((item: ProductRow) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      image: item.image,
      description: item.description,
      stock: item.stock,
      isNew: item.isNew,
    }));
  } catch (error) {
    console.error('Error connecting to Supabase:', error);
    const lowerQuery = query.toLowerCase();
    return MOCK_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        (p.description?.toLowerCase().includes(lowerQuery) ?? false)
    );
  }
}

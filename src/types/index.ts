/**
 * Product interface representing a furniture item
 */
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  isNew?: boolean;
  description?: string;
  stock?: number;
}

/**
 * Category type for filtering products
 */
export type ProductCategory = 
  | 'Sala de Estar' 
  | 'Mesas' 
  | 'Iluminación' 
  | 'Comedor' 
  | 'Almacenaje' 
  | 'Dormitorio';

/**
 * Props for components that handle products
 */
export interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  priority?: boolean;
}

export interface ProductGridProps {
  products?: Product[];
  columns?: 1 | 2 | 3 | 4;
}

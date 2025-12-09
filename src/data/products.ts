import type { Product } from '@/types';

/**
 * Mock data for furniture catalog
 * In production, this would be fetched from Supabase
 */
export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sillón Eames Lounge',
    category: 'Sala de Estar',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&auto=format&fit=crop',
    isNew: true,
    description: 'Icónico sillón de diseño con estructura de madera contrachapada y cuero premium.',
    stock: 5,
  },
  {
    id: '2',
    name: 'Mesa de Centro Nogal',
    category: 'Mesas',
    price: 450,
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=800&auto=format&fit=crop',
    description: 'Mesa de centro minimalista en madera maciza de nogal con acabado natural.',
    stock: 8,
  },
  {
    id: '3',
    name: 'Lámpara de Pie Arco',
    category: 'Iluminación',
    price: 299,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop',
    description: 'Lámpara de pie con brazo arqueado en acero inoxidable y base de mármol.',
    stock: 12,
  },
  {
    id: '4',
    name: 'Silla Minimalista Gris',
    category: 'Comedor',
    price: 180,
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&auto=format&fit=crop',
    description: 'Silla de comedor con tapizado de tela gris y patas de roble.',
    stock: 20,
  },
  {
    id: '5',
    name: 'Sofá Modular Beige',
    category: 'Sala de Estar',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop',
    isNew: true,
    description: 'Sofá modular de tres piezas con tapizado en lino beige y relleno de plumas.',
    stock: 3,
  },
  {
    id: '6',
    name: 'Estantería Industrial',
    category: 'Almacenaje',
    price: 520,
    image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&auto=format&fit=crop',
    description: 'Estantería de estilo industrial con estructura de acero y estantes de madera recuperada.',
    stock: 6,
  },
  {
    id: '7',
    name: 'Cama King Size Roble',
    category: 'Dormitorio',
    price: 890,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop',
    description: 'Cama king size con cabecero tapizado y estructura de roble europeo.',
    stock: 4,
  },
  {
    id: '8',
    name: 'Escritorio Ejecutivo',
    category: 'Mesas',
    price: 750,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&auto=format&fit=crop',
    description: 'Escritorio de líneas limpias en nogal con cajones integrados y tapa de cuero.',
    stock: 7,
  },
  {
    id: '9',
    name: 'Lámpara Colgante Esfera',
    category: 'Iluminación',
    price: 350,
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop',
    isNew: true,
    description: 'Lámpara colgante esférica en vidrio soplado con soporte de latón.',
    stock: 10,
  },
];

/**
 * Get products by category
 */
export const getProductsByCategory = (category: string): Product[] => {
  return PRODUCTS.filter((product) => product.category === category);
};

/**
 * Get featured products (new arrivals)
 */
export const getFeaturedProducts = (): Product[] => {
  return PRODUCTS.filter((product) => product.isNew);
};

/**
 * Get product by ID
 */
export const getProductById = (id: string): Product | undefined => {
  return PRODUCTS.find((product) => product.id === id);
};

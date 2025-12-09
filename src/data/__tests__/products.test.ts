import { PRODUCTS, getProductsByCategory, getFeaturedProducts, getProductById } from '../products';

describe('PRODUCTS data', () => {
  it('should have 9 products', () => {
    expect(PRODUCTS).toHaveLength(9);
  });

  it('should have all required properties', () => {
    PRODUCTS.forEach((product) => {
      expect(product).toHaveProperty('id');
      expect(product).toHaveProperty('name');
      expect(product).toHaveProperty('category');
      expect(product).toHaveProperty('price');
      expect(product).toHaveProperty('image');
      expect(product).toHaveProperty('description');
      expect(product).toHaveProperty('stock');
    });
  });

  it('should have valid price values', () => {
    PRODUCTS.forEach((product) => {
      expect(product.price).toBeGreaterThan(0);
      expect(typeof product.price).toBe('number');
    });
  });

  it('should have valid stock values', () => {
    PRODUCTS.forEach((product) => {
      expect(product.stock).toBeGreaterThanOrEqual(0);
      expect(typeof product.stock).toBe('number');
    });
  });

  it('should have unique IDs', () => {
    const ids = PRODUCTS.map((p) => p.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(PRODUCTS.length);
  });

  it('should have valid image URLs', () => {
    PRODUCTS.forEach((product) => {
      expect(product.image).toMatch(/^https?:\/?\//);
    });
  });
});

describe('getProductsByCategory', () => {
  it('should return products for "Sala de Estar" category', () => {
    const products = getProductsByCategory('Sala de Estar');
    expect(products.length).toBeGreaterThan(0);
    products.forEach((product) => {
      expect(product.category).toBe('Sala de Estar');
    });
  });

  it('should return products for "Mesas" category', () => {
    const products = getProductsByCategory('Mesas');
    expect(products.length).toBeGreaterThan(0);
    products.forEach((product) => {
      expect(product.category).toBe('Mesas');
    });
  });

  it('should return products for "Iluminación" category', () => {
    const products = getProductsByCategory('Iluminación');
    expect(products.length).toBeGreaterThan(0);
    products.forEach((product) => {
      expect(product.category).toBe('Iluminación');
    });
  });

  it('should return empty array for non-existent category', () => {
    const products = getProductsByCategory('Categoria Inexistente');
    expect(products).toEqual([]);
  });

  it('should return correct number of products per category', () => {
    const salaDeEstar = getProductsByCategory('Sala de Estar');
    const mesas = getProductsByCategory('Mesas');
    const iluminacion = getProductsByCategory('Iluminación');
    
    expect(salaDeEstar.length).toBe(2); // Sillón Eames + Sofá Modular
    expect(mesas.length).toBe(2); // Mesa de Centro + Escritorio
    expect(iluminacion.length).toBe(2); // Lámpara de Pie + Lámpara Colgante
  });
});

describe('getFeaturedProducts', () => {
  it('should return only products marked as new', () => {
    const featured = getFeaturedProducts();
    featured.forEach((product) => {
      expect(product.isNew).toBe(true);
    });
  });

  it('should return correct number of featured products', () => {
    const featured = getFeaturedProducts();
    expect(featured.length).toBe(3); // Sillón Eames, Sofá Modular, Lámpara Colgante
  });

  it('should include Sillón Eames Lounge in featured', () => {
    const featured = getFeaturedProducts();
    const silloEames = featured.find((p) => p.id === '1');
    expect(silloEames).toBeDefined();
    expect(silloEames?.name).toBe('Sillón Eames Lounge');
  });

  it('should not include non-new products', () => {
    const featured = getFeaturedProducts();
    const nonNewProduct = featured.find((p) => p.isNew !== true);
    expect(nonNewProduct).toBeUndefined();
  });
});

describe('getProductById', () => {
  it('should return product with ID "1"', () => {
    const product = getProductById('1');
    expect(product).toBeDefined();
    expect(product?.name).toBe('Sillón Eames Lounge');
  });

  it('should return product with ID "5"', () => {
    const product = getProductById('5');
    expect(product).toBeDefined();
    expect(product?.name).toBe('Sofá Modular Beige');
  });

  it('should return undefined for non-existent ID', () => {
    const product = getProductById('999');
    expect(product).toBeUndefined();
  });

  it('should return undefined for empty string', () => {
    const product = getProductById('');
    expect(product).toBeUndefined();
  });

  it('should return correct product properties', () => {
    const product = getProductById('2');
    expect(product).toMatchObject({
      id: '2',
      name: 'Mesa de Centro Nogal',
      category: 'Mesas',
      price: 450,
    });
  });

  it('should work for all product IDs', () => {
    for (let i = 1; i <= 9; i++) {
      const product = getProductById(i.toString());
      expect(product).toBeDefined();
      expect(product?.id).toBe(i.toString());
    }
  });
});

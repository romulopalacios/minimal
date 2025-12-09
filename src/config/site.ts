/**
 * Metadata configuration for the site
 */
export const siteConfig = {
  name: 'Mobiliario Minimal',
  description:
    'Catálogo interactivo de muebles de alta gama con diseño minimalista y alto rendimiento.',
  url: 'https://mobiliario-minimal.vercel.app',
  ogImage: 'https://mobiliario-minimal.vercel.app/og.jpg',
  links: {
    twitter: 'https://twitter.com/mobiliariominimal',
    instagram: 'https://instagram.com/mobiliariominimal',
  },
};

/**
 * Performance configuration
 */
export const performanceConfig = {
  // Image optimization settings
  imageQuality: 80,
  imagePriority: 3, // Number of above-the-fold images to prioritize

  // Lazy loading settings
  lazyLoadingOffset: 200, // px from viewport

  // Cache settings
  cacheTime: 3600, // seconds
};

/**
 * Feature flags
 */
export const features = {
  darkMode: true, // Phase 2 ✅
  productDetails: true, // Phase 2 ✅
  filters: true, // Phase 2 ✅
  search: true, // Phase 2 ✅
  database: false, // Phase 3
  whatsappIntegration: false, // Phase 4
  cart: false, // Future
};

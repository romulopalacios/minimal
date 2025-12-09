# 📋 Plan de Mejoras - Mobiliario Minimal

## 🔴 Prioridad Alta (Funcionalidad Crítica)

### 1. Implementar Carrito de Compras
**Problema**: Botones "Añadir al carrito" no funcionan
**Impacto**: No se puede completar el flujo de compra
**Solución**:
```typescript
// Crear context/CartContext.tsx
- Estado global con items del carrito
- Funciones: addItem, removeItem, updateQuantity, clearCart
- Persistir en localStorage

// Actualizar Header.tsx
- Mostrar cantidad real de items
- Abrir modal/drawer con carrito al hacer click

// Crear components/CartDrawer.tsx
- Lista de productos en carrito
- Totales y subtotales
- Botón "Proceder al pago"
```

### 2. Menú Móvil Funcional
**Problema**: Botón de menú móvil no abre navegación
**Impacto**: Navegación rota en dispositivos móviles
**Solución**:
```typescript
// components/Header.tsx
- Agregar useState para controlar apertura
- Implementar overlay con animación
- Agregar enlaces de navegación móvil
- Cerrar al hacer click en enlace
```

### 3. Integrar Theme Toggle
**Problema**: ThemeToggle no está conectado al ThemeContext
**Impacto**: Cambio de tema no funciona
**Solución**:
```typescript
// app/layout.tsx
- Envolver app en ThemeProvider
- Remover mock de ThemeToggle en tests
- Agregar tests reales para ThemeContext
```

---

## 🟡 Prioridad Media (Experiencia de Usuario)

### 4. Newsletter con Backend
**Problema**: Formulario sin funcionalidad
**Impacto**: No se capturan leads
**Solución**:
```typescript
// components/Footer.tsx
- Agregar handleSubmit con validación
- Integrar con Resend/Mailchimp/SendGrid
- Mostrar mensaje de éxito/error
- Validar email con regex
```

### 5. Sistema de Favoritos
**Problema**: Botón de corazón decorativo
**Impacto**: Usuarios no pueden guardar productos
**Solución**:
```typescript
// Crear context/FavoritesContext.tsx
- Estado con IDs de favoritos
- Toggle favorito on/off
- Persistir en localStorage

// Crear app/favoritos/page.tsx
- Página con productos favoritos
- Filtrar PRODUCTS por IDs guardados
```

### 6. Filtros Avanzados
**Problema**: Solo filtro básico por categoría
**Impacto**: Difícil encontrar productos específicos
**Solución**:
```typescript
// components/ProductCatalog.tsx
- Filtro por rango de precio ($500-$3000)
- Filtro por disponibilidad (en stock)
- Filtro por nuevo/regular
- Ordenar por: precio, nombre, fecha
```

---

## 🟢 Prioridad Baja (Optimización)

### 7. SEO Mejorado
**Problema**: robots.txt y sitemap no generados
**Impacto**: Menor visibilidad en buscadores
**Solución**:
```typescript
// app/robots.ts - Activar
- Definir rutas permitidas/bloqueadas

// app/sitemap.ts - Activar
- Generar URLs dinámicas de productos
- Agregar páginas estáticas
```

### 8. Variables de Entorno
**Problema**: config/env.ts sin usar
**Impacto**: URLs hardcodeadas, no configurables
**Solución**:
```env
# .env.local
NEXT_PUBLIC_SITE_URL=https://mobiliariominimal.com
NEXT_PUBLIC_API_URL=https://api.mobiliariominimal.com
RESEND_API_KEY=re_xxx
STRIPE_PUBLIC_KEY=pk_xxx
```

### 9. Analytics y Tracking
**Problema**: Sin métricas de uso
**Impacto**: No se conoce comportamiento del usuario
**Solución**:
```typescript
// Integrar Google Analytics 4
- Tracking de pageviews
- Eventos: add_to_cart, view_item
- Conversiones

// Alternativa: Vercel Analytics
- Más simple, sin cookies
- Built-in en Next.js
```

### 10. Validación Runtime de Types
**Problema**: types/index.ts solo TypeScript
**Impacto**: Datos inválidos pueden entrar
**Solución**:
```typescript
// Usar Zod para validación
import { z } from 'zod';

const ProductSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  price: z.number().positive(),
  // ...
});

// Validar en API routes
ProductSchema.parse(data);
```

---

## 🧪 Testing Adicional Sugerido

### 11. Tests E2E
```typescript
// __tests__/e2e/purchase-flow.spec.ts
- Usuario navega → producto → carrito → checkout
- Flujo completo de compra
- Usar Playwright o Cypress
```

### 12. Tests de Accesibilidad
```typescript
// Integrar jest-axe
- Verificar contraste de colores
- Labels en formularios
- Navegación por teclado
- Screen reader friendly
```

### 13. Visual Regression Tests
```typescript
// Usar Chromatic/Percy
- Detectar cambios visuales no intencionados
- Screenshots de componentes
- Comparación automática
```

---

## 📊 Métricas de Éxito

| Métrica | Actual | Objetivo |
|---------|--------|----------|
| Test Coverage (Functions) | 54% | 80% |
| Lighthouse Performance | ? | 90+ |
| Lighthouse Accessibility | ? | 100 |
| SEO Score | ? | 90+ |
| Time to Interactive | ? | <3s |

---

## 🚀 Roadmap Sugerido

### Sprint 1 (1-2 semanas)
- [ ] Carrito de compras funcional
- [ ] Menú móvil
- [ ] ThemeToggle integrado

### Sprint 2 (1 semana)
- [ ] Newsletter con backend
- [ ] Sistema de favoritos
- [ ] Tests para nuevas funcionalidades

### Sprint 3 (1 semana)
- [ ] Filtros avanzados
- [ ] SEO optimizado
- [ ] Analytics integrado

### Sprint 4 (1 semana)
- [ ] Tests E2E
- [ ] Optimización de performance
- [ ] Documentación final

---

## 🔧 Comandos Útiles

```bash
# Ejecutar tests
npm test

# Cobertura de tests
npm run test:coverage

# Lint y format
npm run lint
npm run format

# Build de producción
npm run build

# Analizar bundle size
npm run analyze
```

---

## 📚 Recursos Recomendados

- [Next.js Commerce](https://vercel.com/templates/next.js/nextjs-commerce) - Referencia para e-commerce
- [Zustand](https://zustand-demo.pmnd.rs/) - Estado global simple
- [React Hook Form](https://react-hook-form.com/) - Formularios optimizados
- [Stripe Checkout](https://stripe.com/docs/payments/checkout) - Pagos seguros
- [Vercel Analytics](https://vercel.com/analytics) - Métricas sin cookies

---

## 💡 Conclusión

El proyecto tiene una **base sólida** con buenos tests de componentes, pero le faltan **funcionalidades críticas** para ser un e-commerce completo. Las prioridades son:

1. **Carrito funcional** - Sin esto, no hay conversión
2. **Menú móvil** - El 60%+ del tráfico es mobile
3. **Theme toggle** - UX esperada en apps modernas

Con estas 3 mejoras, el proyecto pasa de **demo** a **MVP funcional**. El resto son optimizaciones incrementales.

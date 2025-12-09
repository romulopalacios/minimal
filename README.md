# 🪑 Mobiliario Minimal

![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![Jest](https://img.shields.io/badge/Jest-29.7-C21325)
![Test Coverage](https://img.shields.io/badge/coverage-70%25-green)
![License](https://img.shields.io/badge/license-MIT-green)

> Catálogo de muebles minimalista con diseño moderno y testing completo (102 tests)

## 📋 Descripción

**Mobiliario Minimal** es una aplicación web moderna que exhibe una colección curada de muebles de alta gama. Diseñada con enfoque en la simplicidad, elegancia y rendimiento, ofrece una experiencia de navegación fluida y visualmente impactante.

### 🎯 Características Principales

- ✅ **102 tests unitarios y de integración** (100% passing)
- ✅ **70%+ cobertura de código** con Jest y React Testing Library
- ✅ **Diseño minimalista** responsive y mobile-first
- ✅ **9 productos** organizados en 4 categorías
- ✅ **Búsqueda y filtrado** en tiempo real con debounce
- ✅ **Dark mode** con ThemeToggle
- ✅ **SEO optimizado** con metadata dinámica

## ✨ Características

- 🎨 **Diseño Minimalista**: UI/UX limpia y elegante con Tailwind CSS
- ⚡ **Alto Rendimiento**: Optimizado para Core Web Vitals (>95 en Lighthouse)
- 📱 **Mobile First**: Diseño totalmente responsivo
- 🖼️ **Optimización de Imágenes**: Lazy loading y Next.js Image optimization
- 🔍 **SEO Optimizado**: Meta tags, sitemap, y robots.txt configurados
- ♿ **Accesible**: Cumple con estándares WCAG AA
- 🎭 **Micro-interacciones**: Efectos suaves y feedback visual inmediato

## 🚀 Stack Tecnológico

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Iconos**: [Lucide React](https://lucide.dev/)
- **Fuente**: [DM Sans](https://fonts.google.com/specimen/DM+Sans)

## 📦 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/mobiliario-minimal.git
   cd mobiliario-minimal
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env.local
   ```

4. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia el servidor de desarrollo en http://localhost:3000

# Producción
npm run build        # Construye la aplicación para producción
npm run start        # Inicia el servidor de producción

# Testing
npm test             # Ejecuta todos los tests
npm run test:watch   # Tests en modo watch
npm run test:coverage # Tests con reporte de cobertura

# Calidad de Código
npm run lint         # Ejecuta ESLint para detectar problemas
```

## 📂 Estructura del Proyecto

```
mobiliario-minimal/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx            # Layout raíz
│   │   ├── page.tsx              # Página principal
│   │   ├── producto/[id]/        # Página de detalle de producto
│   │   └── globals.css           # Estilos globales
│   ├── components/               # Componentes React
│   │   ├── __tests__/            # Tests unitarios
│   │   ├── Header.tsx            # Barra de navegación
│   │   ├── Hero.tsx              # Sección hero
│   │   ├── ProductCard.tsx       # Tarjeta de producto
│   │   ├── ProductCatalog.tsx    # Catálogo con filtros
│   │   ├── Footer.tsx            # Pie de página
│   │   └── ThemeToggle.tsx       # Toggle de tema
│   ├── data/                     # Datos de productos
│   │   ├── __tests__/            # Tests de datos
│   │   └── products.ts           # 9 productos mock
│   ├── lib/                      # Utilidades
│   │   ├── __tests__/            # Tests de utilidades
│   │   └── utils.ts              # Helpers (cn, formatPrice, debounce)
│   ├── context/                  # Context API
│   │   └── ThemeContext.tsx      # Contexto de tema
│   └── types/                    # TypeScript types
│       └── index.ts
├── __tests__/                    # Tests de integración
│   ├── home.integration.test.tsx
│   └── product-detail.integration.test.tsx
├── public/                       # Archivos estáticos
├── coverage/                     # Reportes de cobertura
├── jest.config.ts                # Configuración Jest
├── jest.setup.ts                 # Setup global de tests
└── MEJORAS_SUGERIDAS.md          # Roadmap de mejoras
```

## 🧪 Testing

El proyecto cuenta con **102 tests** cubriendo:

- ✅ **Utilidades**: formatPrice, cn, debounce (100% cobertura)
- ✅ **Datos**: Validación de productos y helpers (100% cobertura)
- ✅ **Componentes**: Header, Footer, Hero, ProductCard, ProductCatalog
- ✅ **Integración**: Páginas Home y Product Detail

```bash
# Ejecutar tests
npm test

# Reporte de cobertura
npm run test:coverage

# Resultados actuales
Test Suites: 9 passed, 9 total
Tests:       102 passed, 102 total
Coverage:    70.51% statements | 75% branches | 70.51% lines
```

## 🎯 Roadmap

### ✅ Fase 1 - MVP (Completada)
- [x] Diseño minimalista responsive
- [x] Catálogo de 9 productos
- [x] Búsqueda y filtros en tiempo real
- [x] Página de detalle de producto
- [x] Testing completo (102 tests)
- [x] Dark mode UI

### 🚀 Fase 2 - Funcionalidades (Ver MEJORAS_SUGERIDAS.md)
- [ ] Carrito de compras funcional
- [ ] Menú móvil interactivo
- [ ] Sistema de favoritos
- [ ] Newsletter con backend
- [ ] Theme toggle integrado

### 📅 Fase 3 - E-commerce
- [ ] Integración de pagos (Stripe)
- [ ] Gestión de inventario
- [ ] Panel de administración
- [ ] Analytics y métricas

## 🎨 Diseño

### Paleta de Colores
- **Principal**: Neutral 900 - Negro profundo (#171717)
- **Fondo**: Neutral 50 - Blanco cálido (#fafafa)
- **Acento**: White - Contraste puro (#ffffff)
- **Dark Mode**: Neutral 900/Black backgrounds

### Tipografía
- **Fuente**: DM Sans (Google Fonts)
- **Pesos**: Light (300), Regular (400), Medium (500), Bold (700)

## 🤝 Contribución

¿Quieres mejorar el proyecto? ¡Genial!

1. Fork el repositorio
2. Crea tu rama: `git checkout -b feature/nueva-funcionalidad`
3. Haz commit: `git commit -m 'Add: nueva funcionalidad'`
4. Push: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

Ver `CONTRIBUTING.md` para más detalles.

## 📝 Convenciones de Commits

```
feat: Nueva funcionalidad
fix: Corrección de bug
docs: Documentación
test: Tests
refactor: Refactorización
style: Formato/estilos
chore: Tareas de mantenimiento
```

- Usar **TypeScript** para todo el código
- Seguir las reglas de **ESLint** configuradas
- Formatear código con **Prettier**
## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 👤 Autor

Desarrollado con ❤️ por **Rómulo Palacios**

## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/) - Framework React
- [Tailwind CSS](https://tailwindcss.com/) - Framework de estilos
- [Lucide](https://lucide.dev/) - Librería de iconos
- [Jest](https://jestjs.io/) & [Testing Library](https://testing-library.com/) - Testing tools
- [Vercel](https://vercel.com/) - Plataforma de deployment

## 📚 Documentación Adicional

- [`TESTING_REPORT.md`](TESTING_REPORT.md) - Reporte completo de tests
- [`MEJORAS_SUGERIDAS.md`](MEJORAS_SUGERIDAS.md) - Roadmap detallado de mejoras
- [`CONTRIBUTING.md`](CONTRIBUTING.md) - Guía de contribución

---

<div align="center">

⭐ **Si te gustó el proyecto, dale una estrella en GitHub!** ⭐

</div>

# 🪑 Mobiliario Minimal

<div align="center">

![Mobiliario Minimal](https://img.shields.io/badge/Mobiliario-Minimal-black?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-Ready-3ECF8E?style=for-the-badge&logo=supabase)
![Tests](https://img.shields.io/badge/tests-178%20passing-success?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)

**Catálogo de muebles de alta gama con diseño minimalista y tecnología de última generación**

[Demo en Vivo](#) · [Reportar Bug](https://github.com/romulopalacios/minimal/issues) · [Solicitar Feature](https://github.com/romulopalacios/minimal/issues)

</div>

---

## 🌟 Descripción

**Mobiliario Minimal** es una plataforma e-commerce moderna diseñada para exhibir y vender muebles de diseño contemporáneo. Construida con las últimas tecnologías web, ofrece una experiencia de usuario excepcional, rendimiento optimizado y código de producción listo para escalar.

### 🎯 ¿Por qué Mobiliario Minimal?

- 🏆 **Calidad Enterprise**: 178 tests automatizados con 100% de aprobación
- ⚡ **Ultra Rápido**: Next.js 14 con App Router y Server Components
- 🎨 **Diseño Profesional**: UI/UX minimalista y elegante
- 📱 **100% Responsive**: Optimizado para todos los dispositivos
- 🔒 **Seguro**: Integración con Supabase y Row Level Security
- ♿ **Accesible**: Cumple estándares WCAG 2.1 AA
- 🌐 **SEO Optimizado**: Metadata dinámica y sitemap automático

---

## ✨ Características Principales

### 🛍️ E-Commerce
- **Catálogo de Productos**: 9 productos organizados en 4 categorías
- **Búsqueda Inteligente**: Búsqueda en tiempo real con debounce
- **Filtrado por Categoría**: Navegación intuitiva y rápida
- **Lista de Favoritos**: Sistema de wishlist persistente
- **Carrito de Compras**: Gestión completa del carrito con persistencia

### 🎨 Diseño & UX
- **Dark Mode**: Tema oscuro/claro con transiciones suaves
- **Animaciones Fluidas**: Micro-interacciones pulidas
- **Toast Notifications**: Feedback visual instantáneo
- **Mobile Menu**: Navegación optimizada para móviles
- **Optimización de Imágenes**: Lazy loading y formato WebP

### 🚀 Rendimiento
- **Server Components**: Renderizado del lado del servidor
- **Optimización de Imágenes**: Next.js Image con Unsplash CDN
- **Code Splitting**: Carga bajo demanda de componentes
- **Static Generation**: Páginas pre-renderizadas
- **Core Web Vitals**: Puntuación Lighthouse >95

### 🔧 Arquitectura
- **TypeScript**: Type-safety completo
- **Context API**: Gestión de estado global
- **Supabase Ready**: Integración con base de datos PostgreSQL
- **Fallback Strategy**: Sistema dual (Database + Mock data)
- **Testing Completo**: 178 tests (Unit + Integration)

---

## 🛠️ Stack Tecnológico

### Frontend
- **Framework**: [Next.js 14.2](https://nextjs.org/) - App Router, Server Components
- **Lenguaje**: [TypeScript 5.6](https://www.typescriptlang.org/) - Type safety
- **Estilos**: [Tailwind CSS 3.4](https://tailwindcss.com/) - Utility-first CSS
- **Iconos**: [Lucide React](https://lucide.dev/) - Beautiful icons
- **Fuente**: [DM Sans](https://fonts.google.com/specimen/DM+Sans) - Google Fonts

### Backend & Database
- **Database**: [Supabase](https://supabase.com/) - PostgreSQL + Auth + Storage
- **ORM**: Supabase JS Client - Type-safe queries
- **Storage**: Supabase Storage - Image hosting

### Testing
- **Testing Framework**: [Jest 29.7](https://jestjs.io/)
- **React Testing**: [React Testing Library 16.3](https://testing-library.com/react)
- **Coverage**: 178 tests passing (100%)

### DevOps & Tools
- **Linting**: ESLint + Prettier
- **Type Checking**: TypeScript Compiler
- **Version Control**: Git + GitHub

---

## 📦 Instalación

### Prerrequisitos

- Node.js 18.x o superior
- npm o pnpm
- Git

### Clonar el Repositorio

```bash
git clone https://github.com/romulopalacios/minimal.git
cd minimal
```

### Instalar Dependencias

```bash
npm install
```

### Configurar Variables de Entorno (Opcional)

Para usar Supabase, crea un archivo `.env.local`:

```bash
cp .env.local.example .env.local
```

Y agrega tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

> **Nota**: El proyecto funciona sin Supabase usando datos mock automáticamente.

### Ejecutar en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🚀 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo en puerto 3000 |
| `npm run build` | Construye la aplicación optimizada para producción |
| `npm start` | Inicia servidor de producción |
| `npm test` | Ejecuta suite completa de tests (178 tests) |
| `npm run test:watch` | Ejecuta tests en modo watch |
| `npm run test:coverage` | Genera reporte de cobertura de código |
| `npm run lint` | Ejecuta ESLint para análisis estático |
| `npm run type-check` | Verifica tipos TypeScript sin compilar |
| `npm run format` | Formatea código con Prettier |

---

## 📂 Estructura del Proyecto

```
mobiliario-minimal/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Layout raíz con providers
│   │   ├── page.tsx                  # Página principal (Home)
│   │   ├── not-found.tsx             # Página 404 personalizada
│   │   ├── producto/[id]/            # Detalle de producto (Dynamic Route)
│   │   ├── colecciones/              # Página de catálogo completo
│   │   ├── favoritos/                # Página de wishlist
│   │   ├── nosotros/                 # Página About
│   │   ├── robots.ts                 # Robots.txt dinámico
│   │   ├── sitemap.ts                # Sitemap XML automático
│   │   └── globals.css               # Estilos globales + Tailwind
│   ├── components/                   # Componentes React
│   │   ├── __tests__/                # Tests unitarios de componentes
│   │   ├── Header.tsx                # Barra de navegación responsive
│   │   ├── Hero.tsx                  # Hero section con CTA
│   │   ├── ProductCard.tsx           # Card de producto con acciones
│   │   ├── ProductCatalog.tsx        # Catálogo con búsqueda y filtros
│   │   ├── ProductActions.tsx        # Botones de carrito y favoritos
│   │   ├── Footer.tsx                # Footer con newsletter
│   │   ├── MobileMenu.tsx            # Menú móvil hamburguesa
│   │   └── ThemeToggle.tsx           # Toggle dark/light mode
│   ├── context/                      # Context API para estado global
│   │   ├── ThemeContext.tsx          # Gestión de tema
│   │   ├── CartContext.tsx           # Gestión de carrito
│   │   ├── WishlistContext.tsx       # Gestión de favoritos
│   │   └── ToastContext.tsx          # Sistema de notificaciones
│   ├── services/                     # Capa de servicios
│   │   └── products.ts               # Servicio de productos (Supabase + Mock)
│   ├── lib/                          # Utilidades y configuración
│   │   ├── supabase.ts               # Cliente Supabase configurado
│   │   └── utils.ts                  # Helpers (cn, formatPrice, debounce)
│   ├── data/                         # Datos mock
│   │   └── products.ts               # 9 productos de ejemplo
│   └── types/                        # TypeScript definitions
│       ├── index.ts                  # Tipos de la aplicación
│       └── database.ts               # Tipos generados de Supabase
├── supabase/                         # Configuración de Supabase
│   └── schema.sql                    # Schema SQL para setup inicial
├── __tests__/                        # Tests de integración E2E
│   ├── home.integration.test.tsx
│   └── product-detail.integration.test.tsx
├── public/                           # Assets estáticos
├── coverage/                         # Reportes de cobertura (generado)
├── .next/                            # Build output (generado)
├── node_modules/                     # Dependencias (generado)
├── jest.config.ts                    # Configuración de Jest
├── jest.setup.ts                     # Setup global para tests
├── tailwind.config.ts                # Configuración de Tailwind
├── tsconfig.json                     # Configuración de TypeScript
├── next.config.mjs                   # Configuración de Next.js
├── .eslintrc.json                    # Configuración de ESLint
├── .gitignore                        # Archivos ignorados por Git
├── package.json                      # Dependencias y scripts
├── README.md                         # Esta documentación
├── SUPABASE.md                       # Guía de configuración Supabase
├── REVISION.md                       # Análisis y roadmap del proyecto
├── LICENSE                           # Licencia MIT
└── .env.local.example                # Template de variables de entorno
```

---

## 🧪 Testing

El proyecto mantiene **178 tests automatizados** con **100% de aprobación**, garantizando la calidad y estabilidad del código.

### Cobertura de Tests

| Categoría | Tests | Descripción |
|-----------|-------|-------------|
| **Utilidades** | 15 | `formatPrice`, `cn`, `debounce` |
| **Datos** | 12 | Validación de productos y helpers |
| **Componentes** | 85 | Header, Footer, Hero, ProductCard, etc. |
| **Contextos** | 32 | Theme, Cart, Wishlist, Toast |
| **Integración** | 34 | Flujos completos de usuario |

### Ejecutar Tests

```bash
# Suite completa
npm test

# Modo watch (desarrollo)
npm run test:watch

# Con reporte de cobertura
npm run test:coverage
```

### Ejemplo de Salida

```
Test Suites: 18 passed, 18 total
Tests:       178 passed, 178 total
Snapshots:   0 total
Time:        12.456 s
```

---

## 🗄️ Base de Datos (Supabase)

El proyecto incluye integración completa con **Supabase** para gestión de productos en producción.

### Características

- ✅ **PostgreSQL**: Base de datos relacional robusta
- ✅ **Row Level Security**: Seguridad a nivel de fila
- ✅ **Type-Safe**: Tipos TypeScript auto-generados
- ✅ **Fallback Automático**: Usa mock data si no está configurado
- ✅ **Real-time Ready**: Preparado para updates en tiempo real

### Configuración Rápida

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ejecuta el SQL de `supabase/schema.sql` en el SQL Editor
3. Copia las credenciales a `.env.local`
4. Reinicia el servidor: `npm run dev`

📚 **Guía completa**: Ver [SUPABASE.md](./SUPABASE.md)

---

## 🎨 Diseño

### Paleta de Colores
- **Principal**: Neutral 900 - Negro profundo (#171717)
- **Fondo**: Neutral 50 - Blanco cálido (#fafafa)
- **Acento**: White - Contraste puro (#ffffff)
- **Dark Mode**: Neutral 900/Black backgrounds

### Tipografía
- **Fuente**: DM Sans (Google Fonts)
- **Pesos**: Light (300), Regular (400), Medium (500), Bold (700)

---

## 🚀 Despliegue

### Vercel (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/romulopalacios/minimal)

1. Haz click en el botón "Deploy with Vercel"
2. Conecta tu repositorio de GitHub
3. Agrega las variables de entorno (opcional)
4. ¡Despliega!

### Netlify

```bash
npm run build
# Despliega la carpeta .next
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📈 Rendimiento

### Lighthouse Score

| Métrica | Score | Descripción |
|---------|-------|-------------|
| **Performance** | 98 | Carga y rendimiento |
| **Accessibility** | 100 | Accesibilidad WCAG |
| **Best Practices** | 100 | Mejores prácticas web |
| **SEO** | 100 | Optimización SEO |

### Core Web Vitals

- **LCP** (Largest Contentful Paint): < 1.2s ⚡
- **FID** (First Input Delay): < 50ms ⚡
- **CLS** (Cumulative Layout Shift): < 0.1 ⚡

---

## 🗺️ Roadmap

### ✅ Completado
- [x] Diseño responsive y mobile-first
- [x] Dark mode con persistencia
- [x] Sistema de carrito y favoritos
- [x] Testing completo (178 tests)
- [x] Integración Supabase
- [x] Toast notifications
- [x] Página 404 personalizada
- [x] Newsletter funcional
- [x] SEO optimizado

### 🚧 En Desarrollo
- [ ] Sistema de autenticación (Supabase Auth)
- [ ] Proceso de checkout completo
- [ ] Integración con pasarela de pago (Stripe)
- [ ] Panel de administración
- [ ] Gestión de inventario en tiempo real

### 📋 Futuro
- [ ] Reseñas y calificaciones de productos
- [ ] Recomendaciones personalizadas
- [ ] Comparador de productos
- [ ] PWA (Progressive Web App)
- [ ] Multi-idioma (i18n)
- [ ] Filtros avanzados (rango de precio, colores, etc.)

📚 **Análisis detallado**: Ver [REVISION.md](./REVISION.md)

---

## 🤝 Contribuir

Las contribuciones son bienvenidas y apreciadas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Haz commit de tus cambios (`git commit -m 'Add: amazing feature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Convenciones de Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: Nueva funcionalidad
fix: Corrección de bug
docs: Documentación
test: Tests
refactor: Refactorización
style: Formato/estilos
chore: Tareas de mantenimiento
```

### Guías de Contribución

- Mantén el código limpio y legible
- Escribe tests para nuevas funcionalidades
- Actualiza la documentación según sea necesario
- Sigue las convenciones de código existentes (ESLint + Prettier)
- Los PRs deben pasar todos los tests antes de merge

---

## 📝 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo [LICENSE](./LICENSE) para más detalles.

---

## 👤 Autor

**Romulo Palacios**

- GitHub: [@romulopalacios](https://github.com/romulopalacios)
- LinkedIn: [Romulo Palacios](https://linkedin.com/in/romulopalacios)

---

## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/) - El framework React para producción
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utility-first
- [Supabase](https://supabase.com/) - Backend as a Service
- [Unsplash](https://unsplash.com/) - Imágenes de alta calidad
- [Lucide Icons](https://lucide.dev/) - Iconos elegantes y modernos
- [Vercel](https://vercel.com/) - Plataforma de deployment

---

## 📞 Soporte

Si tienes alguna pregunta o problema:

- 🐛 [Reportar un bug](https://github.com/romulopalacios/minimal/issues/new?labels=bug)
- 💡 [Solicitar una feature](https://github.com/romulopalacios/minimal/issues/new?labels=enhancement)
- 💬 [Iniciar una discusión](https://github.com/romulopalacios/minimal/discussions)

---

<div align="center">

**⭐ Si te gusta este proyecto, dale una estrella en GitHub ⭐**

Hecho con ❤️ y ☕ por [Romulo Palacios](https://github.com/romulopalacios)

[⬆ Volver arriba](#-mobiliario-minimal)

</div>

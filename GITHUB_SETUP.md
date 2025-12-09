# 🚀 Instrucciones para Subir a GitHub

## ✅ Checklist Completado

- [x] `.gitignore` actualizado con archivos temporales
- [x] `README.md` profesional con badges y documentación
- [x] `LICENSE` MIT incluida
- [x] `CONTRIBUTING.md` con guía de contribución
- [x] Archivos de documentación redundantes eliminados
- [x] Commit inicial realizado
- [x] GitHub Actions CI/CD configurado

## 📦 Proyecto Listo

**50 archivos** preparados:
- ✅ Código fuente (src/)
- ✅ Tests (102 tests, 100% passing)
- ✅ Configuración (jest, eslint, prettier, tailwind)
- ✅ Documentación (README, CONTRIBUTING, TESTING_REPORT)
- ✅ Templates de GitHub (.github/)
- ✅ CI/CD workflow (GitHub Actions)

## 🌐 Pasos para Subir a GitHub

### 1. Crear Repositorio en GitHub

1. Ve a [github.com/new](https://github.com/new)
2. Nombre del repositorio: `mobiliario-minimal`
3. Descripción: `Catálogo de muebles minimalista con Next.js 14 y testing completo (102 tests)`
4. **NO inicialices** con README, .gitignore ni LICENSE (ya los tienes)
5. Click en "Create repository"

### 2. Conectar y Subir

```bash
# Agregar remote de GitHub (reemplaza TU_USUARIO con tu username)
git remote add origin https://github.com/TU_USUARIO/mobiliario-minimal.git

# Verificar remote
git remote -v

# Subir código
git push -u origin main
```

### 3. Configurar Repositorio en GitHub

#### a) Descripción y Topics
- **About**: "Catálogo de muebles minimalista - Next.js 14 | TypeScript | Tailwind CSS | 102 Tests"
- **Topics**: `nextjs`, `typescript`, `tailwindcss`, `react`, `jest`, `testing-library`, `ecommerce`, `minimalist-design`
- **Website**: Añadir URL de Vercel después del deploy

#### b) Habilitar GitHub Actions
- Ve a "Actions" → Los workflows se activarán automáticamente

#### c) Configurar GitHub Pages (Opcional)
- Settings → Pages → Source: Deploy from branch `main` → `/docs`

### 4. Deploy en Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deploy
vercel --prod
```

**O desde GitHub:**
1. Ve a [vercel.com/new](https://vercel.com/new)
2. Importa tu repositorio
3. Vercel detectará Next.js automáticamente
4. Click en "Deploy"

### 5. Agregar Badges al README

Después del deploy, agrega estos badges:

```markdown
![Deploy](https://github.com/TU_USUARIO/mobiliario-minimal/actions/workflows/ci.yml/badge.svg)
![Vercel](https://vercelbadge.vercel.app/api/TU_USUARIO/mobiliario-minimal)
```

## 🔒 Variables de Entorno (Futuro)

Cuando implementes features avanzados, configura en Vercel:

```bash
# Vercel Dashboard → Settings → Environment Variables
RESEND_API_KEY=re_xxx              # Newsletter
STRIPE_PUBLIC_KEY=pk_xxx           # Pagos
NEXT_PUBLIC_SITE_URL=https://...   # URL de producción
```

## 📊 Métricas Esperadas

Una vez desplegado:

| Métrica | Esperado |
|---------|----------|
| Lighthouse Performance | 95+ |
| Lighthouse Accessibility | 100 |
| Build Time | < 60s |
| Bundle Size | < 200KB |
| Tests Passing | 102/102 ✅ |

## 🎯 Próximos Pasos

1. **Subir a GitHub** ✅
2. **Deploy en Vercel** 
3. **Compartir proyecto** (LinkedIn, portfolio)
4. **Implementar mejoras** (ver `MEJORAS_SUGERIDAS.md`)
5. **Agregar CI/CD badges** al README
6. **Documentar API** (cuando la implementes)

## 📝 Comandos de Git Útiles

```bash
# Ver estado
git status

# Ver historial
git log --oneline --graph

# Crear nueva rama para features
git checkout -b feature/carrito-compras

# Ver diferencias
git diff

# Deshacer último commit (mantener cambios)
git reset --soft HEAD~1

# Actualizar desde GitHub
git pull origin main
```

## 🚨 Troubleshooting

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TU_USUARIO/mobiliario-minimal.git
```

### Error: "failed to push"
```bash
# Forzar push (primera vez)
git push -u origin main --force
```

### Error: "Authentication failed"
```bash
# Usar Personal Access Token en vez de password
# GitHub → Settings → Developer settings → Personal access tokens
```

## ✨ ¡Listo para GitHub!

Tu proyecto está **100% preparado** para ser compartido. Incluye:

✅ Código de calidad con TypeScript  
✅ 102 tests pasando  
✅ Documentación profesional  
✅ CI/CD configurado  
✅ Templates de contribución  
✅ Licencia MIT  

---

**Última actualización**: Diciembre 9, 2025  
**Commit actual**: `99d8feb` - Initial commit  
**Archivos**: 50 tracked, 13,627 líneas

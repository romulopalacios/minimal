# Guía de Contribución

¡Gracias por tu interés en contribuir a Mobiliario Minimal! 🎉

## 🚀 Cómo Contribuir

### 1. Fork y Clone

```bash
# Fork el repositorio en GitHub
# Luego clona tu fork
git clone https://github.com/tu-usuario/mobiliario-minimal.git
cd mobiliario-minimal
```

### 2. Crear una Rama

```bash
git checkout -b feature/nombre-de-tu-feature
# o
git checkout -b fix/nombre-del-fix
```

### 3. Hacer Cambios

- Sigue las convenciones de código del proyecto
- Escribe código limpio y mantenible
- Añade comentarios cuando sea necesario
- Asegúrate de que el código compila sin errores

### 4. Verificar Calidad

```bash
# Ejecutar tests
npm test

# Tests con cobertura
npm run test:coverage

# Ejecutar linter
npm run lint

# Build de producción
npm run build
```

### 5. Commit

Usa mensajes de commit descriptivos siguiendo este formato:

```
<tipo>: <descripción breve>

<descripción detallada opcional>
```

**Tipos de commit:**
- `feat`: Nueva funcionalidad
- `fix`: Corrección de bugs
- `docs`: Cambios en documentación
- `style`: Cambios de formato (no afectan funcionalidad)
- `refactor`: Refactorización de código
- `perf`: Mejoras de performance
- `test`: Añadir o modificar tests
- `chore`: Tareas de mantenimiento

**Ejemplos:**
```bash
git commit -m "feat: add dark mode toggle"
git commit -m "fix: resolve mobile menu z-index issue"
git commit -m "docs: update installation instructions"
```

### 6. Push y Pull Request

```bash
git push origin feature/nombre-de-tu-feature
```

Luego crea un Pull Request en GitHub con:
- Título descriptivo
- Descripción detallada de los cambios
- Screenshots si aplica
- Referencia a issues relacionados

## 📋 Checklist para Pull Requests

- [ ] El código compila sin errores
- [ ] Pasa todos los linters
- [ ] Sigue las convenciones de código
- [ ] La funcionalidad funciona correctamente
- [ ] Se actualizó la documentación si es necesario
- [ ] Se añadieron comentarios donde es necesario

## 🎨 Estándares de Código

### TypeScript
- Usa tipos explícitos cuando sea posible
- Evita `any`, usa `unknown` si es necesario
- Exporta interfaces y tipos desde archivos centralizados

### React
- Usa componentes funcionales
- Extrae lógica compleja a custom hooks
- Mantén componentes pequeños y enfocados
- Usa `React.FC` para componentes funcionales

### Tailwind CSS
- Usa clases de utilidad de Tailwind
- Agrupa clases relacionadas
- Usa el plugin de Prettier para ordenar clases
- Extrae patrones repetidos a componentes

### Nombres
- Componentes: `PascalCase`
- Funciones y variables: `camelCase`
- Constantes: `UPPER_SNAKE_CASE`
- Archivos: `PascalCase` para componentes, `camelCase` para utilidades

## 🐛 Reportar Bugs

Usa el formato de issue en GitHub con:

**Título:** Descripción breve del bug

**Descripción:**
- ¿Qué esperabas que pasara?
- ¿Qué pasó en realidad?
- Pasos para reproducir
- Screenshots si es relevante
- Versión del navegador/SO

## 💡 Sugerir Features

Usa el formato de issue en GitHub con:

**Título:** Descripción breve del feature

**Descripción:**
- ¿Qué problema resuelve?
- ¿Cómo debería funcionar?
- Mockups o ejemplos si es posible
- Beneficios esperados

## 📞 Contacto

Si tienes preguntas, abre un issue en GitHub o contacta al equipo.

---

¡Gracias por contribuir! 🙏

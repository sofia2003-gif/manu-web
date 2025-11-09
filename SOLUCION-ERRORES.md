# 🔧 Solución de Errores Comunes

## Error: middleware-manifest.json not found

**Solución:**
```powershell
# 1. Detener el servidor (Ctrl + C)

# 2. Limpiar cache
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

# 3. Volver a correr
pnpm dev
```

## Error: framer-motion en Server Component

**Solución:** Ya está corregido. Las páginas que usan framer-motion ahora tienen `"use client"` al inicio.

## Si persisten errores:

```powershell
# Limpiar TODO
Remove-Item -Recurse -Force .next, node_modules, .contentlayer -ErrorAction SilentlyContinue

# Reinstalar
pnpm install

# Reconstruir
pnpm dev
```


# 🚀 Comandos para Correr el Proyecto

## ✅ Pasos en Orden (ejecutar uno por uno):

### 1. Instalar dependencias (solo la primera vez)
```bash
pnpm install
```

### 2. Crear archivo .env.local (solo la primera vez)
Crea un archivo llamado `.env.local` en la raíz del proyecto con este contenido:

```
SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_URL="file:./prisma/dev.db"
NODE_ENV=development
```

### 3. Generar Prisma Client y Contentlayer
```bash
pnpm prisma generate
pnpm contentlayer build
```

### 4. Crear base de datos
```bash
pnpm prisma db push
```

### 5. Agregar datos de ejemplo (opcional)
```bash
pnpm db:seed
```

### 6. Correr el servidor de desarrollo
```bash
pnpm dev
```

## 🎉 ¡Listo!

Abre tu navegador en: **http://localhost:3000**

---

## 📝 Comandos Útiles

- **Ver el proyecto**: `pnpm dev`
- **Detener el servidor**: Presiona `Ctrl + C` en la terminal
- **Reconstruir todo**: 
  ```bash
  pnpm prisma generate
  pnpm contentlayer build
  pnpm dev
  ```

## ⚠️ Si hay errores:

### Error: "Cannot find module"
```bash
rm -rf node_modules .next
pnpm install
```

### Error: "Prisma Client not generated"
```bash
pnpm prisma generate
```

### Error: "Contentlayer not built"
```bash
pnpm contentlayer build
```


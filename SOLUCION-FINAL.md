# ✅ SOLUCIÓN FINAL - Comandos para Correr el Proyecto

## 🚀 PASOS EN ORDEN (ejecutar uno por uno):

### 1️⃣ Limpiar todo
```bash
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .contentlayer -ErrorAction SilentlyContinue
```

### 2️⃣ Crear/Verificar .env.local
Abre el archivo `.env.local` y asegúrate de que tenga EXACTAMENTE esto (con comillas en DATABASE_URL):

```
SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/tuusuario/45min
NODE_ENV=development
```

### 3️⃣ Instalar dependencias
```bash
pnpm install
```

### 4️⃣ Crear base de datos
```bash
$env:DATABASE_URL="file:./prisma/dev.db"; pnpm prisma db push
```

### 5️⃣ Agregar datos de ejemplo (opcional)
```bash
$env:DATABASE_URL="file:./prisma/dev.db"; pnpm db:seed
```

### 6️⃣ Correr el servidor
```bash
pnpm dev
```

## 🎉 ¡LISTO!

Abre tu navegador en: **http://localhost:3000**

---

## 📝 Si hay errores:

### Error de DATABASE_URL:
```bash
$env:DATABASE_URL="file:./prisma/dev.db"; pnpm prisma db push
```

### Error de Contentlayer:
**No te preocupes**, el proyecto funciona sin Contentlayer. Los posts del blog están en `lib/posts.ts` como fallback.

### Error de CSS:
Ya está corregido. Si persiste, ejecuta:
```bash
Remove-Item -Recurse -Force .next
pnpm dev
```


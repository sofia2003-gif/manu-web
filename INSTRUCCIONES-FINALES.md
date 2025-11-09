# ✅ COMANDOS PARA CORRER EL PROYECTO

## 🚀 Pasos Simples (copiar y pegar uno por uno):

### 1️⃣ Instalar dependencias (solo la primera vez)
```bash
pnpm install
```

### 2️⃣ Crear base de datos
```bash
pnpm prisma db push
```

### 3️⃣ Generar Contentlayer (para el blog)
```bash
pnpm contentlayer build
```

### 4️⃣ Correr el servidor
```bash
pnpm dev
```

## 🎉 ¡LISTO!

Abre tu navegador en: **http://localhost:3000**

---

## 📋 Resumen de Comandos

```bash
# Instalar (solo primera vez)
pnpm install

# Crear DB
pnpm prisma db push

# Build blog
pnpm contentlayer build

# Correr servidor
pnpm dev
```

## ⚠️ Si el servidor no arranca:

1. **Verifica que el archivo `.env.local` existe** con:
   ```
   SITE_URL=http://localhost:3000
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   DATABASE_URL="file:./prisma/dev.db"
   NODE_ENV=development
   ```

2. **Si hay errores, reconstruye todo:**
   ```bash
   pnpm prisma generate
   pnpm contentlayer build
   pnpm dev
   ```

## 🛑 Para detener el servidor:
Presiona `Ctrl + C` en la terminal


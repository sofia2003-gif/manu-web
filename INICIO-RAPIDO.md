# 🚀 Inicio Rápido - Correr el Proyecto Localmente

## Paso 1: Instalar Dependencias

```bash
pnpm install
```

## Paso 2: Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/tuusuario/45min
```

## Paso 3: Generar Prisma Client y Contentlayer

```bash
pnpm prisma generate
pnpm contentlayer build
```

## Paso 4: Crear Base de Datos

```bash
pnpm prisma db push
pnpm db:seed
```

## Paso 5: Correr el Servidor de Desarrollo

```bash
pnpm dev
```

## ✅ Listo!

Abre tu navegador en: **http://localhost:3000**

---

## 🐛 Si hay errores:

### Error: "Cannot find module"
```bash
rm -rf node_modules .next
pnpm install
```

### Error: Prisma Client
```bash
pnpm prisma generate
```

### Error: Contentlayer
```bash
pnpm contentlayer build
```

### Error: Database
```bash
pnpm prisma db push
```


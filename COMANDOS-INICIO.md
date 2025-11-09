# 🚀 COMANDOS PARA CORRER EL PROYECTO DESDE CERO

## 📋 Secuencia completa (ejecutar en orden):

```powershell
# 1. Limpiar todo el cache
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules/.cache -ErrorAction SilentlyContinue

# 2. Verificar/crear .env.local
if (-not (Test-Path .env.local)) {
    @"
SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/tuusuario/45min
NEXT_PUBLIC_WHATSAPP_PHONE=54911XXXXXXXX
NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG="Hola Manu, vengo desde tu web 😀"
NEXT_PUBLIC_EXCHANGE_RATE_USD_ARS=1000
NODE_ENV=development
"@ | Out-File -FilePath .env.local -Encoding utf8
    Write-Host "✅ .env.local creado" -ForegroundColor Green
} else {
    Write-Host "✅ .env.local ya existe" -ForegroundColor Green
}

# 3. Instalar dependencias
pnpm install

# 4. Generar Prisma Client y crear base de datos
$env:DATABASE_URL="file:./prisma/dev.db"
pnpm prisma generate
pnpm prisma db push

# 5. Seed de la base de datos (opcional, pero recomendado)
pnpm db:seed

# 6. Correr servidor de desarrollo
pnpm dev
```

## ✅ Listo!

Abre tu navegador en: **http://localhost:3000**

---

## 🔧 Si hay problemas:

### Error de módulos:
```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
pnpm install --force
```

### Error de Prisma:
```powershell
$env:DATABASE_URL="file:./prisma/dev.db"
pnpm prisma generate
pnpm prisma db push --force-reset
pnpm db:seed
```

### Error de Contentlayer:
```powershell
# No es crítico, el proyecto funciona con fallback
pnpm contentlayer build
```

---

## 📝 Notas:

- Los logos ahora usan iconos (no necesitas imágenes)
- El checkbox está instalado correctamente
- Si falta alguna ENV, el sitio funciona igual (oculta funciones)


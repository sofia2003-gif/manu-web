# 🚀 COMANDOS SIMPLES

## Ejecuta estos 3 comandos en orden:

```powershell
# 1. Limpiar cache
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

# 2. Crear base de datos
$env:DATABASE_URL="file:./prisma/dev.db"; pnpm prisma db push

# 3. Correr servidor
pnpm dev
```

## ✅ Listo!

Abre tu navegador en: **http://localhost:3000**

---

## Si es la primera vez, también ejecuta:

```powershell
pnpm install
```


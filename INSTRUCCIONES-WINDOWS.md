# 🪟 Instrucciones para Windows

## Requisitos Previos

1. **Instalar Node.js**:
   - Descarga desde: https://nodejs.org/
   - Instala la versión LTS (Long Term Support)
   - Durante la instalación, marca "Add to PATH"

2. **Instalar pnpm**:
   - Abre PowerShell o CMD como Administrador
   - Ejecuta:
   ```powershell
   npm install -g pnpm
   ```

## 🚀 Inicio Rápido

### Opción 1: Script Automático (Más Fácil)

1. Abre **PowerShell** (no CMD)

2. Navega a la carpeta del proyecto:
   ```powershell
   cd C:\Users\sofia\Desktop\web-manu
   ```

3. Ejecuta el script:
   ```powershell
   .\start.ps1
   ```

   Si aparece un error de política de ejecución:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
   Luego vuelve a ejecutar `.\start.ps1`

El script automáticamente:
- ✅ Limpia el cache
- ✅ Instala dependencias si faltan
- ✅ Crea `.env.local` si no existe
- ✅ Configura la base de datos
- ✅ Inicia el servidor

4. Abre tu navegador en: **http://localhost:3000**

### Opción 2: Manual (Paso a Paso)

1. **Abre PowerShell** y navega al proyecto:
   ```powershell
   cd C:\Users\sofia\Desktop\web-manu
   ```

2. **Instala dependencias**:
   ```powershell
   pnpm install
   ```

3. **Crea `.env.local`** (si no existe):
   ```powershell
   Copy-Item .env.example .env.local
   ```
   
   O créalo manualmente con este contenido:
   ```env
   SITE_URL=http://localhost:3000
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   DATABASE_URL="file:./prisma/dev.db"
   NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/manuops/45min
   NEXT_PUBLIC_WHATSAPP_PHONE=5491121806162
   NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG="Hola Manu, vengo desde tu web 😀"
   NEXT_PUBLIC_EXCHANGE_RATE_USD_ARS=1800
   NODE_ENV=development
   ```

4. **Configura la base de datos**:
   ```powershell
   $env:DATABASE_URL="file:./prisma/dev.db"
   pnpm prisma db push
   ```

5. **Seed de datos** (opcional):
   ```powershell
   pnpm db:seed
   ```

6. **Inicia el servidor**:
   ```powershell
   pnpm dev
   ```

7. **Abre en el navegador**: http://localhost:3000

## 🛠️ Comandos Útiles

### Desarrollo
```powershell
# Iniciar servidor de desarrollo
pnpm dev

# Build para producción
pnpm build

# Ejecutar producción local
pnpm start
```

### Base de Datos
```powershell
# Ver datos en Prisma Studio
pnpm prisma studio

# Resetear base de datos
pnpm prisma db push --force-reset
```

### Limpieza
```powershell
# Limpiar cache de Next.js
Remove-Item -Recurse -Force .next

# Limpiar node_modules y reinstalar
Remove-Item -Recurse -Force node_modules
pnpm install
```

## 🐛 Solución de Problemas

### Error: "pnpm no se reconoce como comando"
```powershell
npm install -g pnpm
```

### Error: "No se puede cargar porque la ejecución de scripts está deshabilitada"
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Error: "Port 3000 already in use"
```powershell
# Encontrar y matar el proceso
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# O usar otro puerto
$env:PORT=3001; pnpm dev
```

### Error: "Prisma Client not generated"
```powershell
pnpm prisma generate
```

### Error: "Contentlayer build failed"
No es crítico. El sitio funciona con fallback estático. Puedes ignorarlo.

### Error: "Cannot find module"
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Recurse -Force .next
pnpm install
```

## 📱 Abrir en el Navegador

Una vez que el servidor esté corriendo, verás:
```
✓ Ready in 2.3s
○ Local:        http://localhost:3000
```

Haz clic en el link o ábrelo manualmente en tu navegador.

## 🎯 Próximos Pasos

1. ✅ El sitio debería estar corriendo en http://localhost:3000
2. ✅ Explora las diferentes páginas: `/`, `/servicios`, `/resultados`, `/blog`
3. ✅ Configura las variables de entorno en `.env.local` según necesites
4. ✅ Personaliza el contenido en `content/blog/` y `components/`

## 💡 Tips

- **Hot Reload**: Los cambios se reflejan automáticamente al guardar
- **PowerShell**: Mantén la terminal abierta mientras desarrollas
- **Ctrl+C**: Para detener el servidor
- **Prisma Studio**: `pnpm prisma studio` para ver/editar datos de la DB

---

**¿Problemas?** Revisa la sección "Solución de Problemas" arriba o el README.md principal.


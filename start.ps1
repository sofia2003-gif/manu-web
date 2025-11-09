# Script para iniciar el proyecto en Windows (PowerShell)

Write-Host "🚀 Iniciando proyecto ManuOps..." -ForegroundColor Cyan

# 1. Limpiar cache de Next.js
Write-Host "Limpiando cache de Next.js..." -ForegroundColor Yellow
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules/.cache -ErrorAction SilentlyContinue
Write-Host "✓ Cache limpiado" -ForegroundColor Green

# 2. Verificar e instalar dependencias si es necesario
if (-not (Test-Path node_modules)) {
    Write-Host "Instalando dependencias (esto puede tardar un momento)..." -ForegroundColor Yellow
    pnpm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Error al instalar dependencias. Por favor, revisa el log." -ForegroundColor Red
        exit 1
    }
    Write-Host "✓ Dependencias instaladas" -ForegroundColor Green
} else {
    Write-Host "✓ Dependencias ya instaladas" -ForegroundColor Green
}

# 3. Asegurarse de que .env.local existe y tiene el formato correcto
Write-Host "Verificando .env.local..." -ForegroundColor Yellow
$envContent = @"
SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/manuops/45min
NEXT_PUBLIC_WHATSAPP_PHONE=5491121806162
NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG="Hola Manu, vengo desde tu web 😀"
NEXT_PUBLIC_EXCHANGE_RATE_USD_ARS=1800
NODE_ENV=development
"@
$envPath = Join-Path (Get-Location) ".env.local"
$currentEnvContent = Get-Content $envPath -ErrorAction SilentlyContinue | Out-String

if (-not (Test-Path $envPath) -or $currentEnvContent -notlike "*DATABASE_URL=`"file:./prisma/dev.db`"*") {
    Write-Host "Creando/actualizando .env.local con configuración base..." -ForegroundColor Yellow
    $envContent | Out-File -FilePath $envPath -Encoding utf8 -NoNewline
    Write-Host "✓ .env.local actualizado" -ForegroundColor Green
} else {
    Write-Host "✓ .env.local ya existe y es correcto" -ForegroundColor Green
}

# 4. Generar Prisma Client y empujar la base de datos
Write-Host "Generando Prisma Client y empujando la base de datos..." -ForegroundColor Yellow
$env:DATABASE_URL="file:./prisma/dev.db"
pnpm prisma db push
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error al empujar la base de datos. Por favor, revisa el log." -ForegroundColor Red
    exit 1
}
Write-Host "✓ Base de datos sincronizada" -ForegroundColor Green

# 5. Generar Contentlayer (blog)
Write-Host "Generando contenido de Contentlayer (blog)..." -ForegroundColor Yellow
pnpm contentlayer build 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Advertencia: Contentlayer generó warnings o errores, pero el proyecto debería funcionar con el fallback." -ForegroundColor DarkYellow
} else {
    Write-Host "✓ Contenido de Contentlayer generado" -ForegroundColor Green
}

# 6. Ejecutar el seed de la base de datos
Write-Host "Ejecutando seed de la base de datos..." -ForegroundColor Yellow
pnpm db:seed 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Advertencia: El seed de la base de datos generó warnings o errores (posiblemente por datos duplicados), pero el proyecto debería funcionar." -ForegroundColor DarkYellow
} else {
    Write-Host "✓ Seed de la base de datos ejecutado" -ForegroundColor Green
}

# 7. Iniciar el servidor de desarrollo
Write-Host "🚀 Iniciando servidor de desarrollo..." -ForegroundColor Cyan
Write-Host "✓ Abrí http://localhost:3000 en tu navegador" -ForegroundColor Green
Write-Host ""
pnpm dev

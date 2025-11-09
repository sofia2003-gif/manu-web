# Script de inicio rápido para Windows PowerShell

Write-Host "🚀 Iniciando proyecto..." -ForegroundColor Green

# Limpiar cache
Write-Host "🧹 Limpiando cache..." -ForegroundColor Yellow
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .contentlayer -ErrorAction SilentlyContinue

# Verificar .env.local
if (-not (Test-Path .env.local)) {
    Write-Host "📝 Creando .env.local..." -ForegroundColor Yellow
    @"
SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/tuusuario/45min
NODE_ENV=development
"@ | Out-File -FilePath .env.local -Encoding utf8
}

# Instalar dependencias si no existen
if (-not (Test-Path node_modules)) {
    Write-Host "📦 Instalando dependencias..." -ForegroundColor Yellow
    pnpm install
}

# Crear base de datos
Write-Host "💾 Configurando base de datos..." -ForegroundColor Yellow
$env:DATABASE_URL="file:./prisma/dev.db"
pnpm prisma db push

# Correr servidor
Write-Host "✅ Todo listo! Iniciando servidor..." -ForegroundColor Green
Write-Host "🌐 Abre http://localhost:3000 en tu navegador" -ForegroundColor Cyan
pnpm dev


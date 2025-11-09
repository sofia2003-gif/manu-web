#!/bin/bash

# Script para iniciar el proyecto en Mac/Linux

echo "🚀 Iniciando proyecto ManuOps..."

# Colores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 1. Limpiar cache de Next.js
echo -e "${YELLOW}Limpiando cache de Next.js...${NC}"
rm -rf .next
rm -rf node_modules/.cache
echo -e "${GREEN}✓ Cache limpiado${NC}"

# 2. Verificar e instalar dependencias si es necesario
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Instalando dependencias (esto puede tardar un momento)...${NC}"
    pnpm install
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Error al instalar dependencias. Por favor, revisa el log.${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ Dependencias instaladas${NC}"
else
    echo -e "${GREEN}✓ Dependencias ya instaladas${NC}"
fi

# 3. Asegurarse de que .env.local existe
if [ ! -f ".env.local" ]; then
    echo -e "${YELLOW}Creando .env.local con configuración base...${NC}"
    cat > .env.local << 'EOF'
SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DATABASE_URL="file:./prisma/dev.db"
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/manuops/45min
NEXT_PUBLIC_WHATSAPP_PHONE=5491121806162
NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG="Hola Manu, vengo desde tu web 😀"
NEXT_PUBLIC_EXCHANGE_RATE_USD_ARS=1800
NODE_ENV=development
EOF
    echo -e "${GREEN}✓ .env.local creado${NC}"
else
    echo -e "${GREEN}✓ .env.local ya existe${NC}"
fi

# 4. Generar Prisma Client y empujar la base de datos
echo -e "${YELLOW}Generando Prisma Client y empujando la base de datos...${NC}"
export DATABASE_URL="file:./prisma/dev.db"
pnpm prisma db push
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Error al empujar la base de datos. Por favor, revisa el log.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Base de datos sincronizada${NC}"

# 5. Generar Contentlayer (blog) - opcional
echo -e "${YELLOW}Generando contenido de Contentlayer (blog)...${NC}"
pnpm contentlayer build 2>/dev/null || echo -e "${YELLOW}⚠️  Contentlayer generó warnings, pero el proyecto debería funcionar con el fallback.${NC}"
echo -e "${GREEN}✓ Contenido procesado${NC}"

# 6. Ejecutar el seed de la base de datos (opcional)
echo -e "${YELLOW}Ejecutando seed de la base de datos...${NC}"
pnpm db:seed 2>/dev/null || echo -e "${YELLOW}⚠️  El seed generó warnings (posiblemente por datos duplicados), pero el proyecto debería funcionar.${NC}"
echo -e "${GREEN}✓ Seed ejecutado${NC}"

# 7. Iniciar el servidor de desarrollo
echo -e "${GREEN}🚀 Iniciando servidor de desarrollo...${NC}"
echo -e "${GREEN}✓ Abrí http://localhost:3000 en tu navegador${NC}"
echo ""
pnpm dev


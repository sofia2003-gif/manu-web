# 🚀 Comandos para Correr en MacBook

## Copia y pega estos comandos en orden:

```bash
# 1. Instalar pnpm
npm install -g pnpm

# 2. Instalar dependencias
pnpm install

# 3. Crear .env.local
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

# 4. Configurar base de datos
pnpm prisma db push

# 5. Iniciar servidor
pnpm dev
```

## ✅ Listo!

Abre: **http://localhost:3000**

---

**Eso es todo. 5 comandos y listo.** 🎉


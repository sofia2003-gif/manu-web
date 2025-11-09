# ⚡ Inicio Rápido

## 🍎 MacBook (VS Code)

Abre Terminal en VS Code (`` Ctrl + ` ``) y ejecuta:

```bash
npm install -g pnpm
pnpm install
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
pnpm prisma db push
pnpm dev
```

Abre: **http://localhost:3000**

> 📖 **Más detalles**: Ver `LEEME-PRIMERO-MAC.md`

## 🪟 Windows

```powershell
.\start.ps1
```

---

**¿Problemas?** Ver `INSTRUCCIONES-WINDOWS.md` o `INSTRUCCIONES-MAC.md`


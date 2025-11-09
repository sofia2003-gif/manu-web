# 🍎 Inicio Simple - MacBook

## Paso a Paso (5 minutos)

### 1. Abre Terminal en VS Code
- Presiona `` Ctrl + ` `` (backtick) o
- Ve a: Terminal → New Terminal

### 2. Instala pnpm (si no lo tienes)
```bash
npm install -g pnpm
```

### 3. Instala dependencias
```bash
pnpm install
```

### 4. Crea el archivo .env.local
```bash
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
```

### 5. Configura la base de datos
```bash
pnpm prisma db push
```

### 6. Inicia el servidor
```bash
pnpm dev
```

### 7. Abre en el navegador
**http://localhost:3000**

---

## ✅ Listo!

El sitio debería estar corriendo. Si ves errores, revisa abajo.

---

## 🐛 Si algo falla

### "command not found: pnpm"
```bash
npm install -g pnpm
```

### "command not found: npm"
Instala Node.js desde: https://nodejs.org/

### "Port 3000 already in use"
```bash
lsof -ti:3000 | xargs kill -9
```

### "Prisma Client not generated"
```bash
pnpm prisma generate
```

---

**Eso es todo. Simple y directo.** 🚀


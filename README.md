# ManuOps - Sitio Web Profesional

Sitio web profesional para Manu Díaz (ManuOps). Next.js 14 + TypeScript + TailwindCSS + shadcn/ui + Framer Motion + Contentlayer + Prisma + PWA.

## 🚀 Requisitos

- Node.js 18+ (LTS recomendado)
- pnpm 9+ (instalar con `npm install -g pnpm`)

### Compatibilidad
- ✅ Windows (PowerShell)
- ✅ macOS (Terminal)
- ✅ Linux (Bash)

## 📦 Instalación Rápida

### 🍎 MacBook (Simple)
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

Abre: **http://localhost:3000**

> 📖 **Guía detallada Mac**: Ver `INICIO-SIMPLE-MAC.md`

### 🪟 Windows (PowerShell)
```powershell
.\start.ps1
```

### Opción Manual (Avanzado)

```bash
# Instalar dependencias
pnpm install

# Generar Prisma Client
pnpm prisma generate

# Crear/actualizar base de datos
pnpm prisma db push

# Seed de datos (opcional)
pnpm db:seed

# Build de Contentlayer (opcional, tiene fallback)
pnpm contentlayer build
```

## 🛠️ Desarrollo

### Inicio Rápido

#### Windows:
```powershell
.\start.ps1
```

#### Mac/Linux:
```bash
chmod +x start.sh
./start.sh
```

### Comandos Manuales

```bash
# Correr en desarrollo
pnpm dev

# Build para producción
pnpm build

# Correr producción local
pnpm start

# Linting
pnpm lint

# Type checking
pnpm typecheck
```

> 📖 **Instrucciones detalladas**: Ver `INSTRUCCIONES-WINDOWS.md` o `INSTRUCCIONES-MAC.md`

## 🔧 Variables de Entorno

Crea un archivo `.env.local` basado en `.env.example`:

### Identidad y Canales
```env
SITE_URL=https://manudiaz.dev
NEXT_PUBLIC_SITE_URL=https://manudiaz.dev
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/manuops/45min
NEXT_PUBLIC_WHATSAPP_PHONE=5491121806162
NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG="Hola Manu, vengo desde tu web 😀"
```

### Precios y Pagos
```env
NEXT_PUBLIC_EXCHANGE_RATE_USD_ARS=1800

# Mercado Pago (ARS)
MP_ACCESS_TOKEN=tu_token_mp
NEXT_PUBLIC_MP_ACCESS_TOKEN=tu_token_mp

# PayPal (USD)
PAYPAL_CLIENT_ID=tu_client_id
PAYPAL_SECRET=tu_secret
NEXT_PUBLIC_PAYPAL_CLIENT_ID=tu_client_id

# Stripe (USD - opcional)
STRIPE_SECRET_KEY=sk_live_o_test
STRIPE_PUBLISHABLE_KEY=pk_live_o_test
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_o_test

# Binance Pay (opcional)
BINANCE_PAY_API_KEY=
BINANCE_PAY_API_SECRET=
NEXT_PUBLIC_BINANCE_PAY_API_KEY=

# Dólar App (opcional)
NEXT_PUBLIC_DOLARAPP_ALIAS=
```

### Newsletter
```env
NEXT_PUBLIC_NEWSLETTER_PROVIDER=buttondown
BUTTONDOWN_API_KEY=tu_api_key_buttondown
RESEND_API_KEY=tu_resend_key
RESEND_FROM_EMAIL=noreply@manudiaz.dev
RESEND_TO_EMAIL=manu2004diaz@hotmail.com
```

### Analytics
```env
NEXT_PUBLIC_GA_ID=G-XXXXXXXX
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_META_PIXEL_ID=
NEXT_PUBLIC_TIKTOK_PIXEL_ID=
```

### Base de Datos
```env
DATABASE_URL="file:./prisma/dev.db"
```

## 💳 Configurar Pagos

### Mercado Pago
1. Crear cuenta en [Mercado Pago Developers](https://www.mercadopago.com.ar/developers)
2. Obtener Access Token (sandbox o producción)
3. Agregar a `.env.local`:
   ```
   MP_ACCESS_TOKEN=tu_token_aqui
   NEXT_PUBLIC_MP_ACCESS_TOKEN=tu_token_aqui
   ```

### PayPal
1. Crear cuenta en [PayPal Developer](https://developer.paypal.com/)
2. Obtener Client ID y Secret
3. Agregar a `.env.local`

### Stripe (opcional)
1. Crear cuenta en [Stripe](https://stripe.com)
2. Obtener API keys
3. Agregar a `.env.local`

## 📱 Newsletter con Buttondown

1. Crear cuenta en [Buttondown](https://buttondown.email)
2. Obtener API Key
3. Agregar a `.env.local`:
   ```
   BUTTONDOWN_API_KEY=tu_api_key
   ```

Si no hay `BUTTONDOWN_API_KEY`, el sistema guarda el lead en DB y entrega el PDF directamente.

## 📁 Estructura de Carpetas

```
.
├── app/                    # App Router (Next.js 14)
│   ├── api/               # API routes
│   ├── blog/              # Blog pages
│   └── [pages]/           # Páginas principales
├── components/            # Componentes React
│   ├── ui/                # shadcn/ui components
│   └── [components]       # Componentes específicos
├── content/                # Contenido MDX
│   └── blog/              # Posts del blog
├── lib/                   # Utilidades
├── prisma/                # Prisma schema
└── public/                # Assets estáticos
```

## 🛣️ Rutas Clave

- `/` - Home (landing de ventas)
- `/servicios` - Servicios B2C y B2B con tabs
- `/resultados` - Métricas y casos de éxito con filtros
- `/agenda` - Calendly embed
- `/ruta-cloud` - Landing SaaS + waitlist
- `/sobre-mi` - Bio y CV
- `/blog` - Listado de posts
- `/blog/[slug]` - Post individual con TOC
- `/contacto` - Formulario de contacto
- `/privacidad` - Política de privacidad
- `/terminos` - Términos y condiciones
- `/gracias` - Página post-conversión

## ✍️ Agregar un Post MDX

1. Crear archivo en `content/blog/nombre-del-post.mdx`
2. Agregar frontmatter:
   ```mdx
   ---
   title: "Título del post"
   description: "Descripción corta"
   date: "2024-11-06"
   tags:
     - tag1
     - tag2
   image: "/images/posts/imagen.jpg"
   ---
   ```
3. Escribir contenido en MDX
4. El post aparecerá automáticamente en `/blog`

## 🎨 Estilos

- TailwindCSS con tema claro/oscuro
- shadcn/ui para componentes
- Framer Motion para animaciones
- AWS Orange (#FF9900) como color primario
- Responsive design mobile-first

## ♿ Accesibilidad

- Skip link
- ARIA labels
- Foco visible
- Contraste AA
- Navegación por teclado
- `prefers-reduced-motion` respetado

## 📊 Performance

- Lighthouse objetivo ≥90
- next/image para imágenes
- Lazy loading
- Code splitting automático
- Fonts optimizadas con next/font

## 🔒 Seguridad

- Validación con Zod
- Sanitización de inputs
- Variables de entorno para secrets
- HTTPS en producción
- Middleware con headers de seguridad (CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy)

## 📝 Notas

- Si faltan envs de pagos, se muestra modal "Cómo pagar" con WhatsApp como fallback
- Si falla DB, el sitio funciona con fallbacks
- Analytics se cargan condicionalmente
- Newsletter funciona con Buttondown o fallback a DB

## 🐛 Troubleshooting

### Error: Prisma Client no generado
```bash
pnpm prisma generate
```

### Error: Contentlayer no build
```bash
pnpm contentlayer build
```
Nota: Si falla, el sitio usa fallback estático.

### Error: Module not found
```bash
rm -rf node_modules .next
pnpm install
```

## 📄 Licencia

Privado - Manu Díaz (ManuOps)

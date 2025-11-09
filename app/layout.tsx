import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CookieBanner } from "@/components/cookie-banner"
import { Analytics } from "@/components/analytics"
import { WhatsAppFab } from "@/components/whatsapp-fab"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: {
    default: "ManuOps | Carrera Cloud y $$ desde Argentina | sin humo",
    template: "%s | ManuOps",
  },
  description: "Te llevo de cero a tu primer sueldo en Cloud desde Argentina. Simple. Real.",
  keywords: ["cloud engineer", "devsecops", "carrera IT", "Argentina", "AWS", "mentoría", "ManuOps"],
  authors: [{ name: "Manu Díaz" }],
  creator: "Manu Díaz",
  metadataBase: new URL(process.env.SITE_URL || "https://manudiaz.dev"),
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: process.env.SITE_URL || "https://manudiaz.dev",
    siteName: "ManuOps",
    title: "ManuOps | Carrera Cloud y $$ desde Argentina",
    description: "Te llevo de cero a tu primer sueldo en Cloud desde Argentina. Simple. Real.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ManuOps | Carrera Cloud y $$ desde Argentina",
    description: "Te llevo de cero a tu primer sueldo en Cloud desde Argentina. Simple. Real.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es-AR" suppressHydrationWarning>
      <body className={inter.variable}>
        <a href="#main-content" className="skip-link">
          Saltar al contenido
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <CookieBanner />
            <WhatsAppFab />
          </div>
        </ThemeProvider>
        <Analytics />
        <link rel="manifest" href="/manifest.json" />
      </body>
    </html>
  )
}


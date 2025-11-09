"use client"

import { useEffect } from "react"

export function CalendlyEmbedHome() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/manuops/45min"

  useEffect(() => {
    if (!calendlyUrl) return

    // Verificar si el script ya existe
    if (document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]')) {
      return
    }

    const script = document.createElement("script")
    script.src = "https://assets.calendly.com/assets/external/widget.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]')
      if (existingScript) {
        document.body.removeChild(existingScript)
      }
    }
  }, [calendlyUrl])

  if (!calendlyUrl) {
    return (
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Agenda rápida</h2>
          <p className="text-muted-foreground mb-6">
            Configurá NEXT_PUBLIC_CALENDLY_URL para ver el calendario
          </p>
          <a
            href="/agenda"
            className="text-primary hover:underline"
            data-analytics="click_cta_home_calendly"
          >
            Ir a página de agenda →
          </a>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Agenda rápida</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Elegí el horario que mejor te convenga. Sesión de 45 minutos.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div
            className="calendly-inline-widget"
            style={{ minHeight: "700px", width: "100%" }}
            data-url={calendlyUrl}
            data-analytics="click_cta_home_calendly"
          />
        </div>
      </div>
    </section>
  )
}


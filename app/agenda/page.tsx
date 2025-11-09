export const metadata = {
  title: "Agendá tu 1:1",
  description: "Reservá tu sesión de 45 minutos para empezar tu ruta en Cloud.",
}

export default function AgendaPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com"

  return (
    <>
      <div className="container py-20 md:py-28">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Agendá tu 1:1</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tomamos las sesiones por Meet. Te llega todo por mail.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div
            className="calendly-inline-widget"
            style={{ minHeight: "700px", width: "100%" }}
            data-url={calendlyUrl}
          />
          <script
            type="text/javascript"
            src="https://assets.calendly.com/assets/external/widget.js"
            async
          />
        </div>
      </div>
    </>
  )
}


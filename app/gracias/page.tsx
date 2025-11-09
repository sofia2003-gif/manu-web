import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Gracias",
  description: "Gracias por contactarte.",
}

export default function GraciasPage() {
  return (
    <div className="container py-20 md:py-28">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="flex justify-center">
            <div className="rounded-full bg-primary/10 p-6">
              <CheckCircle2 className="h-16 w-16 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">¡Gracias!</h1>
          <p className="text-lg text-muted-foreground">
            Tu mensaje fue enviado. Te respondo lo antes posible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/">Volver al inicio</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/blog">Ver blog</Link>
            </Button>
          </div>
        </div>
      </div>
  )
}


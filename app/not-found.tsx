import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="container py-20 md:py-28">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <h1 className="text-6xl md:text-8xl font-bold">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold">Página no encontrada</h2>
        <p className="text-lg text-muted-foreground">
          La página que buscás no existe o fue movida.
        </p>
        <Button asChild size="lg">
          <Link href="/">
            <Home className="mr-2 h-5 w-5" />
            Volver al inicio
          </Link>
        </Button>
      </div>
    </div>
  )
}


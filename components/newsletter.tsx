"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, Loader2 } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      if (!res.ok) throw new Error("Error al suscribirte")

      setSuccess(true)
      setEmail("")
    } catch (err) {
      setError("Error al suscribirte. Intentá de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container max-w-2xl">
          <Alert>
            <CheckCircle2 className="h-4 w-4" />
            <AlertDescription>¡Listo! Te llegará un tip útil por día.</AlertDescription>
          </Alert>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container max-w-2xl">
        <div className="text-center space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Newsletter</h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Un tip útil por día. Gratis. Avanzás y te cuidás del humo.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
              aria-label="Email para newsletter"
            />
            <Button type="submit" disabled={loading} size="lg">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Suscribirme"}
            </Button>
          </form>
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    </section>
  )
}


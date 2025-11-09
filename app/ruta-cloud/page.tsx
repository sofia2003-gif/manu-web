"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, Loader2, Check } from "lucide-react"
import { motion } from "framer-motion"

export default function RutaCloudPage() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, source: "ruta-cloud" }),
      })

      if (!res.ok) throw new Error("Error al unirte a la waitlist")

      setSuccess(true)
      setEmail("")
      setName("")
    } catch (err) {
      setError("Error al unirte. Intentá de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  const features = [
    "100 preguntas por rol",
    "Feedback simple y checklist diario",
    "Emails cortos con foco",
  ]

  const roadmap = [
    { week: "Semana 1", task: "Banco de preguntas y feedback básico" },
    { week: "Semana 2", task: "Checklist diario y tracking" },
    { week: "Semana 3", task: "Emails automatizados" },
    { week: "Semana 4", task: "Beta cerrada y lanzamiento" },
  ]

  return (
    <div className="container py-20 md:py-28">
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-5xl font-bold">RutaCloud (beta)</h1>
            <p className="text-xl text-muted-foreground">
              Simulador de entrevistas y plan de estudio para Cloud.
            </p>
            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <p className="text-2xl font-bold">6 USD/mes en beta.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="w-full max-w-md aspect-square bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Lottie placeholder</p>
            </div>
          </motion.div>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Unite a la beta</CardTitle>
              <CardDescription>
                Te aviso cuando esté listo. Prioridad para los primeros.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {success ? (
                <Alert>
                  <CheckCircle2 className="h-4 w-4" />
                  <AlertDescription>¡Listo! Te aviso cuando esté listo.</AlertDescription>
                </Alert>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    type="text"
                    placeholder="Tu nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    aria-label="Nombre"
                  />
                  <Input
                    type="email"
                    placeholder="tu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Email"
                  />
                  <Button type="submit" disabled={loading} className="w-full">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Unirme a la beta"}
                  </Button>
                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Roadmap</h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {roadmap.map((item, index) => (
              <motion.div
                key={item.week}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{item.week}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.task}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
  )
}


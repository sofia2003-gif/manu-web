"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, CheckCircle2, Download } from "lucide-react"
import { AuroraGradient } from "@/components/aurora-gradient"
import { GridOverlay } from "@/components/grid-overlay"
import { BorderGlow } from "@/components/border-glow"

const formSchema = z.object({
  name: z.string().min(2, "Mínimo 2 caracteres"),
  email: z.string().email("Email inválido"),
  interests: z.array(z.string()).min(1, "Seleccioná al menos un interés"),
})

type FormData = z.infer<typeof formSchema>

const interests = [
  { id: "cloud", label: "Cloud" },
  { id: "empleo", label: "Empleo IT" },
  { id: "mindset", label: "Mindset/fitness" },
]

export function NewsletterPro() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: [],
    },
  })

  const selectedInterests = watch("interests")

  const toggleInterest = (interestId: string) => {
    const current = selectedInterests || []
    if (current.includes(interestId)) {
      setValue("interests", current.filter((id) => id !== interestId))
    } else {
      setValue("interests", [...current, interestId])
    }
  }

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          name: data.name,
          source: "footer_newsletter",
          interests: data.interests,
        }),
      })

      if (!res.ok) throw new Error("Error al suscribirse")

      setSuccess(true)

      // Analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        ;(window as any).gtag("event", "submit_newsletter_footer", {
          event_category: "engagement",
          event_label: "newsletter_pro",
        })
      }

      // Descargar checklist automáticamente
      setTimeout(() => {
        const link = document.createElement("a")
        link.href = "/assets/leadmagnet.pdf"
        link.download = "checklist-30-dias-cloud.pdf"
        link.click()
      }, 500)
    } catch (err) {
      setError("Error al suscribirse. Intentá de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brandDark via-brandDarker to-brandViolet" />
        <AuroraGradient />
        <GridOverlay />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="bg-background/80 backdrop-blur-sm rounded-lg p-8 border border-primary/20">
              <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-500" />
              <h3 className="text-2xl font-bold mb-2">¡Enviado!</h3>
              <p className="text-muted-foreground mb-4">
                Revisá tu email y descargá la checklist.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  const link = document.createElement("a")
                  link.href = "/assets/leadmagnet.pdf"
                  link.download = "checklist-30-dias-cloud.pdf"
                  link.click()
                }}
              >
                <Download className="mr-2 h-4 w-4" />
                Descargar checklist
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brandDark via-brandDarker to-brandViolet dark:from-brandDarker dark:via-brandDark dark:to-brandViolet" />
      <AuroraGradient />
      <GridOverlay />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <BorderGlow>
            <div className="bg-background/80 backdrop-blur-sm rounded-lg p-8 md:p-12 border border-primary/20">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Checklist 30 días para tu primer rol Cloud
                </h2>
                <p className="text-lg text-muted-foreground">
                  Lo que tenés que hacer, día a día. Gratis.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <Input
                    {...register("name")}
                    placeholder="Tu nombre"
                    aria-label="Nombre"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <Input
                    {...register("email")}
                    type="email"
                    placeholder="tu@email.com"
                    aria-label="Email"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <p className="text-sm font-medium mb-3">Intereses (seleccioná al menos uno):</p>
                  <div className="space-y-2">
                    {interests.map((interest) => (
                      <div key={interest.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={interest.id}
                          checked={selectedInterests?.includes(interest.id) || false}
                          onCheckedChange={() => toggleInterest(interest.id)}
                        />
                        <label
                          htmlFor={interest.id}
                          className="text-sm cursor-pointer"
                        >
                          {interest.label}
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.interests && (
                    <p className="text-sm text-destructive mt-1">{errors.interests.message}</p>
                  )}
                </div>

                {error && (
                  <p className="text-sm text-destructive" role="alert">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    "Descargar checklist gratis"
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Al suscribirte, aceptás nuestra{" "}
                  <a href="/privacidad" className="text-primary hover:underline">
                    política de privacidad
                  </a>
                  . Sin spam.
                </p>
              </form>

              <div className="mt-8 text-center text-sm text-muted-foreground">
                <p>+1200 suscriptores • 38% open rate</p>
              </div>
            </div>
          </BorderGlow>
        </motion.div>
      </div>
    </section>
  )
}


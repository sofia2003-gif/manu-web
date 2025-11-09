"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"
import { PaymentButtons } from "@/components/payment-buttons"

const services = [
  {
    id: "1-1",
    name: "1:1 Carrera Cloud (45 min)",
    priceARS: 35000,
    priceUSD: 40,
    description: "Diagnóstico personalizado y ruta de acción",
    features: [
      "Diagnóstico de perfil y objetivo",
      "Ruta de 30 días con tareas",
      "Checklist de skills y recursos",
      "3 dudas por chat, 72 h",
    ],
  },
  {
    id: "auditoria",
    name: "Auditoría CV + LinkedIn (72 h)",
    priceARS: 50000,
    priceUSD: 60,
    description: "CV y LinkedIn que contratan",
    features: [
      "CV ajustado a ATS",
      "Titular y 'Acerca de' que contratan",
      "10 bullets con logros medibles",
      "Plantilla y guía de envío",
    ],
  },
  {
    id: "plan-4-semanas",
    name: "Plan 4 semanas: Primer rol Cloud",
    priceARS: 180000,
    priceUSD: 220,
    description: "Acompañamiento completo hasta tu primer trabajo",
    features: [
      "4 llamadas (1 por semana)",
      "Plan técnico por etapas",
      "Banco de preguntas de entrevista",
      "Simulacro con feedback",
      "Plan de aplicación y seguimiento",
    ],
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Servicios y precios claros</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Elegí el servicio que mejor se adapte a tu momento
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl">{service.name}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-3xl md:text-4xl font-bold">ARS {service.priceARS.toLocaleString()}</span>
                    <span className="text-muted-foreground ml-2 text-lg">/ USD {service.priceUSD}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                  <Button asChild className="w-full">
                    <Link href="/agenda">Agendar</Link>
                  </Button>
                  <PaymentButtons serviceId={service.id} serviceName={service.name} priceARS={service.priceARS} priceUSD={service.priceUSD} />
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


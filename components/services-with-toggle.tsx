"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"
import Link from "next/link"
import { PaymentButtonsV2 } from "@/components/payment-buttons-v2"
import { PricingToggle } from "@/components/pricing-toggle"

const services = [
  {
    id: "1-1",
    name: "1:1 Carrera Cloud (45 min)",
    priceARS: 45000,
    priceUSD: 55,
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
    priceARS: 70000,
    priceUSD: 90,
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
    priceARS: 240000,
    priceUSD: 299,
    description: "Acompañamiento completo hasta tu primer trabajo",
    features: [
      "4 llamadas (1 por semana)",
      "Plan técnico por etapas",
      "Banco de preguntas de entrevista",
      "Simulacro con feedback",
      "Plan de aplicación y seguimiento",
    ],
    popular: true,
  },
]

function getExchangeRate(): number {
  const rate = process.env.NEXT_PUBLIC_EXCHANGE_RATE_USD_ARS
  return rate ? parseFloat(rate) : 1800
}

export function ServicesWithToggle() {
  const [currency, setCurrency] = useState<"ARS" | "USD">("ARS")
  const exchangeRate = getExchangeRate()

  const formatPrice = (priceARS: number, priceUSD: number) => {
    if (currency === "USD") {
      return `USD ${priceUSD}`
    }
    return `ARS ${priceARS.toLocaleString("es-AR")}`
  }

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

        <PricingToggle onCurrencyChange={setCurrency} />
        <p className="text-center text-sm text-muted-foreground mb-6">
          ARS actualizado mensualmente
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {service.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  Más elegido
                </Badge>
              )}
              <Card className="h-full flex flex-col hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                <CardHeader>
                  <CardTitle className="text-xl md:text-2xl">{service.name}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-3xl md:text-4xl font-bold">
                      {formatPrice(service.priceARS, service.priceUSD)}
                    </span>
                    {currency === "ARS" && (
                      <span className="text-muted-foreground ml-2 text-lg">
                        / USD {service.priceUSD}
                      </span>
                    )}
                    {currency === "USD" && (
                      <span className="text-muted-foreground ml-2 text-lg">
                        / ARS {service.priceARS.toLocaleString("es-AR")}
                      </span>
                    )}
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
                  <PaymentButtonsV2
                    serviceId={service.id}
                    serviceName={service.name}
                    priceARS={service.priceARS}
                    priceUSD={service.priceUSD}
                  />
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}


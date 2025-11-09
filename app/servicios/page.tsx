"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"
import Link from "next/link"
import { PaymentButtonsV2 } from "@/components/payment-buttons-v2"
import { PricingToggle } from "@/components/pricing-toggle"

const b2cServices = [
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

const b2bServices = [
  {
    id: "security-sprint",
    name: "Security & Compliance Sprint (2 semanas)",
    priceARS: 1200000,
    priceUSD: 1500,
    description: "CIS-AWS, IAM, secretos, TFE policies, WAF/GuardDuty/SSM",
    features: [
      "Auditoría CIS-AWS",
      "IAM mínimo privilegio",
      "Gestión de secretos",
      "TFE policies",
      "WAF/GuardDuty/SSM",
      "Informe con severidades y quick wins",
      "Sesión ejecutiva",
    ],
  },
  {
    id: "cost-optimization",
    name: "Cost Optimization Sprint (2 semanas)",
    priceARS: 1000000,
    priceUSD: 1200,
    description: "Tagging, Compute Optimizer, EBS/S3 tiers, CloudWatch",
    features: [
      "Tagging completo",
      "Compute Optimizer",
      "EBS/S3 tiers optimizados",
      "CloudWatch costos/ruido",
      "Tablero FinOps",
      "Plan 30 días",
    ],
  },
  {
    id: "devsecops-jumpstart",
    name: "DevSecOps Jumpstart",
    priceARS: 1500000,
    priceUSD: 1800,
    description: "Pipeline SAST/SCA, firmas, templates, guardrails",
    features: [
      "Pipeline SAST/SCA",
      "Firmas y templates",
      "Jenkins/GHA templates",
      "Guardrails",
      "Ejemplo IaC",
    ],
  },
  {
    id: "aws-foundations",
    name: "AWS Foundations (1 semana)",
    priceARS: 600000,
    priceUSD: 750,
    description: "Cuenta segura, etiquetas, backups, alarmas, handover",
    features: [
      "Cuenta segura",
      "Etiquetas",
      "Backups básicos",
      "Alarmas",
      "Handover",
    ],
  },
]

function getExchangeRate(): number {
  const rate = process.env.NEXT_PUBLIC_EXCHANGE_RATE_USD_ARS
  return rate ? parseFloat(rate) : 1800
}

export default function ServiciosPage() {
  const [currency, setCurrency] = useState<"ARS" | "USD">("ARS")
  const exchangeRate = getExchangeRate()

  const formatPrice = (priceARS: number, priceUSD: number) => {
    if (currency === "USD") {
      return `USD ${priceUSD}`
    }
    return `ARS ${priceARS.toLocaleString("es-AR")}`
  }

  return (
    <div className="container py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Servicios y precios</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Elegí el servicio que mejor se adapte a tu momento
        </p>
      </motion.div>

      <Tabs defaultValue="personas" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
          <TabsTrigger value="personas">Personas</TabsTrigger>
          <TabsTrigger value="empresas">Empresas</TabsTrigger>
        </TabsList>

        <PricingToggle onCurrencyChange={setCurrency} />
        <p className="text-center text-sm text-muted-foreground mb-8">
          ARS actualizado mensualmente
        </p>

        <TabsContent value="personas">
          <div className="grid md:grid-cols-3 gap-8">
            {b2cServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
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
        </TabsContent>

        <TabsContent value="empresas">
          <div className="grid md:grid-cols-2 gap-8">
            {b2bServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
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
                      <Link href="/contacto">Contactar</Link>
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
        </TabsContent>
      </Tabs>
    </div>
  )
}

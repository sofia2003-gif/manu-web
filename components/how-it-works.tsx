"use client"

import { motion } from "framer-motion"
import { Search, Map, Rocket } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Diagnóstico",
    description: "Analizamos tu perfil, objetivos y situación actual",
  },
  {
    icon: Map,
    title: "Plan",
    description: "Te doy una ruta clara de 30 días con tareas específicas",
  },
  {
    icon: Rocket,
    title: "Acción",
    description: "Ejecutás el plan con feedback y ajustes en tiempo real",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Cómo trabajo</h2>
          <p className="text-lg text-muted-foreground">
            Tres pasos simples para llevarte de cero a tu primer sueldo
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center space-y-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


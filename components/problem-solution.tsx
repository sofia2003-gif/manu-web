"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

export function ProblemSolution() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">¿Te marean los cursos y no sabés por dónde empezar?</h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Te doy un plan de 30 días, tareas concretas y feedback real. Sin humo.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Ruta clara</h3>
                <p className="text-muted-foreground">Plan de 30 días con tareas específicas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Feedback real</h3>
                <p className="text-muted-foreground">Revisión de tu progreso y ajustes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Sin humo</h3>
                <p className="text-muted-foreground">Solo lo que funciona, sin promesas vacías</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


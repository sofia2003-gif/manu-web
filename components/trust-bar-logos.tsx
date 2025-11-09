"use client"

import { motion } from "framer-motion"
import { Building2 } from "lucide-react"

const logos = [
  { name: "MercadoLibre" },
  { name: "Accenture" },
  { name: "Globant" },
  { name: "PMI" },
  { name: "Banco" },
  { name: "Startup" },
]

export function TrustBarLogos() {
  return (
    <section className="py-12 border-b bg-muted/30">
      <div className="container">
        <p className="text-center text-sm text-muted-foreground mb-6">
          Alumnos y clientes en:
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
        >
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center justify-center h-8 w-24 md:h-10 md:w-32 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
            >
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="h-5 w-5" />
                <span className="text-xs font-medium">{logo.name}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <p className="text-center text-xs text-muted-foreground mt-4">
          Logos de referencia/placeholder
        </p>
      </div>
    </section>
  )
}


"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Shield, CreditCard } from "lucide-react"

export function CtaFinal() {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8 max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Agendá tu 1:1 hoy</h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Empezá tu ruta hacia tu primer sueldo en Cloud. Simple, real, sin humo.
          </p>
          <Button asChild size="lg" className="text-lg px-8">
            <Link href="/agenda">Agendar ahora</Link>
          </Button>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span>Pago seguro</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              <span>Mercado Pago / Stripe</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


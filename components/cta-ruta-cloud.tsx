"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CtaRutaCloud() {
  return (
    <section className="py-20 md:py-28 bg-primary text-primary-foreground">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold">RutaCloud (beta)</h2>
          <p className="text-xl opacity-90">
            Entrená entrevistas y ordená tu estudio en un lugar. Unite a la beta.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg">
            <Link href="/ruta-cloud">
              Sumate a RutaCloud
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}


"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Github, Calendar, Award, Briefcase, GraduationCap, Users, Rocket } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { SOCIAL_LINKS } from "@/lib/constants"

const timeline = [
  { icon: GraduationCap, title: "UADE", subtitle: "Ingeniería en Sistemas", year: "2018-2022" },
  { icon: Briefcase, title: "PMI", subtitle: "Cloud Engineer", year: "2022-actualidad" },
  { icon: Users, title: "Primeros 10 clientes", subtitle: "Mentoría 1:1", year: "2023" },
  { icon: Award, title: "Certificación AWS", subtitle: "Solutions Architect", year: "2023" },
  { icon: Rocket, title: "Lanzamiento RutaCloud", subtitle: "SaaS MVP", year: "2024" },
]

const stack = ["AWS", "Terraform", "Jenkins", "DevSecOps", "Seguridad"]

const valores = [
  { title: "Disciplina", desc: "Consistencia > intensidad" },
  { title: "Trabajo simple", desc: "Sin complicar lo que funciona" },
  { title: "Resultados medibles", desc: "Métricas claras, sin humo" },
  { title: "Cero humo", desc: "Solo lo que realmente funciona" },
]

export default function SobreMiPage() {
  return (
    <div className="container py-20 md:py-28">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
            <Image
              src="/images/manu.jpg"
              alt="Manu Díaz"
              fill
              className="object-cover"
              priority
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = "none"
              }}
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Soy Manu Díaz</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cloud Engineer en PMI. Vivo en Buenos Aires. Ayudo a jóvenes de AR a entrar a IT y ganar mejor, con disciplina y foco. Me gustan el gym, el código y las cosas simples. Sin humo.
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Timeline</h2>
          <div className="space-y-6">
            {timeline.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.year}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-4">Stack</h2>
          <div className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-sm px-3 py-1">
                {tech}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Valores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6">Valores</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {valores.map((valor, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">{valor.title}</h3>
                  <p className="text-sm text-muted-foreground">{valor.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild variant="outline" size="lg">
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </a>
          </Button>
          <Button asChild size="lg" className="bg-primary text-primary-foreground">
            <Link href="/agenda">
              <Calendar className="mr-2 h-5 w-5" />
              Agendar 1:1
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}


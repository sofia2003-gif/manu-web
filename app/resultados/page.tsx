"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, X, TrendingUp, Users, FileText, Briefcase } from "lucide-react"
import Link from "next/link"
import { BorderGlow } from "@/components/border-glow"
import { SOCIAL_LINKS } from "@/lib/constants"

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const increment = value / steps
    const stepDuration = duration / steps

    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

const kpis = [
  { icon: Users, value: 120, suffix: "+", label: "Sesiones 1:1", color: "text-primary" },
  { icon: TrendingUp, value: 85, suffix: "%", label: "Satisfacción", color: "text-green-500" },
  { icon: FileText, value: 200, suffix: "+", label: "CVs optimizados", color: "text-brandTeal" },
  { icon: Briefcase, value: 45, suffix: "+", label: "Entrevistas logradas", color: "text-brandViolet" },
]

type CasoTipo = "CV" | "Primer rol" | "Aumento"

interface Caso {
  nombre: string
  ubicacion: string
  problema: string
  solucion: string
  resultado: string
  semanas: number
  stack: string[]
  tipo: CasoTipo
}

const casos: Caso[] = [
  {
    nombre: "Rama",
    ubicacion: "CABA",
    problema: "Sin experiencia en Cloud, perfil genérico",
    solucion: "Plan 4 semanas + CV optimizado + simulacros",
    resultado: "Primer rol Cloud Engineer",
    semanas: 8,
    stack: ["AWS", "Terraform", "Linux"],
    tipo: "Primer rol",
  },
  {
    nombre: "Sofía",
    ubicacion: "Córdoba",
    problema: "CV no pasaba filtros ATS",
    solucion: "Auditoría CV + LinkedIn + bullets con logros",
    resultado: "3 entrevistas en 2 semanas",
    semanas: 2,
    stack: ["AWS", "Docker"],
    tipo: "CV",
  },
  {
    nombre: "Lucas",
    ubicacion: "Rosario",
    problema: "Necesitaba estructura para aplicar",
    solucion: "Plan 4 semanas completo",
    resultado: "Oferta aceptada en consultora",
    semanas: 4,
    stack: ["AWS", "Kubernetes"],
    tipo: "Primer rol",
  },
  {
    nombre: "María",
    ubicacion: "Mendoza",
    problema: "LinkedIn sin visibilidad",
    solucion: "Optimización de perfil + contenido estratégico",
    resultado: "Headhunter contactó directamente",
    semanas: 3,
    stack: ["AWS"],
    tipo: "CV",
  },
  {
    nombre: "Juan",
    ubicacion: "Buenos Aires",
    problema: "Sin dirección clara en carrera",
    solucion: "1:1 diagnóstico + ruta 30 días",
    resultado: "Entrevista técnica exitosa",
    semanas: 5,
    stack: ["AWS", "Terraform", "CI/CD"],
    tipo: "Primer rol",
  },
  {
    nombre: "Ana",
    ubicacion: "La Plata",
    problema: "CV y LinkedIn desactualizados",
    solucion: "Auditoría completa + aplicación estratégica",
    resultado: "5 aplicaciones → 2 entrevistas",
    semanas: 2,
    stack: ["AWS", "Docker", "Jenkins"],
    tipo: "CV",
  },
  {
    nombre: "Carlos",
    ubicacion: "Tucumán",
    problema: "Quería aumentar sueldo actual",
    solucion: "Estrategia de negociación + CV con logros",
    resultado: "Aumento del 40% en empresa actual",
    semanas: 6,
    stack: ["AWS", "Kubernetes", "Terraform"],
    tipo: "Aumento",
  },
  {
    nombre: "Laura",
    ubicacion: "Mar del Plata",
    problema: "Sin confianza para entrevistas",
    solucion: "Simulacros + banco de preguntas + feedback",
    resultado: "Primer rol Cloud en startup",
    semanas: 10,
    stack: ["AWS", "Docker", "Git"],
    tipo: "Primer rol",
  },
]

const comparativa = [
  { aspecto: "Perfil", antes: "Sin foco", despues: "Cloud Engineer definido" },
  { aspecto: "CV", antes: "Genérico", despues: "ATS-ready con logros" },
  { aspecto: "LinkedIn", antes: "Básico", despues: "Optimizado para recruiters" },
  { aspecto: "Proyectos", antes: "Sin mostrar", despues: "Portfolio destacado" },
]

export default function ResultadosPage() {
  const [filter, setFilter] = useState<CasoTipo | "Todos">("Todos")

  useEffect(() => {
    // Track page view
    if (typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", "page_view", {
        page_title: "Resultados",
        page_location: window.location.href,
      })
    }
  }, [])

  const casosFiltrados = filter === "Todos" ? casos : casos.filter((c) => c.tipo === filter)

  return (
    <div className="container py-20 md:py-28">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Resultados reales</h1>
          <p className="text-lg text-muted-foreground">Métricas y casos que importan. Sin humo.</p>
        </motion.div>

        {/* KPIs */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <Icon className={`w-8 h-8 mb-2 ${kpi.color}`} />
                    <CardTitle className="text-3xl font-bold">
                      <AnimatedCounter value={kpi.value} suffix={kpi.suffix} />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{kpi.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Filtros */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2 justify-center">
            {(["Todos", "CV", "Primer rol", "Aumento"] as const).map((tipo) => (
              <Button
                key={tipo}
                variant={filter === tipo ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(tipo)}
              >
                {tipo}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Grid de casos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8">Casos de éxito</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {casosFiltrados.map((caso, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <CardTitle className="text-xl">{caso.nombre}</CardTitle>
                        <p className="text-sm text-muted-foreground">{caso.ubicacion}</p>
                      </div>
                      <Badge variant="secondary">{caso.tipo}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Problema:</p>
                      <p className="text-sm">{caso.problema}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Qué hicimos:</p>
                      <p className="text-sm">{caso.solucion}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Resultado:</p>
                      <p className="text-sm font-semibold text-primary">{caso.resultado}</p>
                      <p className="text-xs text-muted-foreground mt-1">En {caso.semanas} semanas</p>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {caso.stack.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tabla Antes/Después */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8">Antes y después</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Aspecto</th>
                      <th className="text-left py-3 px-4">Antes</th>
                      <th className="text-left py-3 px-4">Después</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparativa.map((item, index) => (
                      <tr key={index} className="border-b last:border-0">
                        <td className="py-3 px-4 font-medium">{item.aspecto}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <X className="w-4 h-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{item.antes}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            <span>{item.despues}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <BorderGlow>
            <Button asChild size="lg" className="bg-primary text-primary-foreground">
              <Link href="/agenda">Agendá tu 1:1</Link>
            </Button>
          </BorderGlow>
          <Button
            asChild
            variant="outline"
            size="lg"
            onClick={() => {
              if (typeof window !== "undefined" && (window as any).gtag) {
                ;(window as any).gtag("event", "open_whatsapp", {
                  event_category: "engagement",
                  event_label: "resultados_page",
                })
              }
            }}
          >
            <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
              Escribime por WhatsApp
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}

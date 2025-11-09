"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Users, CheckCircle2, TrendingUp } from "lucide-react"
import { AuroraGradient } from "@/components/aurora-gradient"
import { GridOverlay } from "@/components/grid-overlay"
import { BorderGlow } from "@/components/border-glow"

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

const stats = [
  { icon: Users, value: 120, suffix: "+", label: "Alumnos" },
  { icon: CheckCircle2, value: 85, suffix: "%", label: "Satisfacción" },
  { icon: TrendingUp, value: 200, suffix: "+", label: "CVs optimizados" },
]

export function HeroVideo() {
  const [hasVideo, setHasVideo] = useState(true)

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {hasVideo ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            aria-label="Video de fondo"
            onError={() => setHasVideo(false)}
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brandDarker via-brandDark to-brandDarker" />
        )}
        <AuroraGradient />
        <GridOverlay />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background/90 dark:from-background/95 dark:via-background/90 dark:to-background/95" />
      </div>

      {/* Content */}
      <div className="container relative z-10 text-center space-y-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight">
            Carrera Cloud y $$ desde Argentina.{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Sin humo</span>
              <motion.span
                className="absolute bottom-0 left-0 right-0 h-3 bg-primary/30 -z-0"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
            </span>
            .
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Ruta clara para entrar y crecer en IT. Simple, práctica y real.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <BorderGlow>
            <Button
              asChild
              size="lg"
              className="text-lg px-8 bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => {
                if (typeof window !== "undefined" && (window as any).gtag) {
                  ;(window as any).gtag("event", "click_cta_hero", {
                    event_category: "engagement",
                    event_label: "hero_cta",
                  })
                }
              }}
            >
              <Link href="/agenda">
                Agendá tu 1:1
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </BorderGlow>
          <Button asChild variant="outline" size="lg" className="text-lg px-8">
            <Link href="/servicios">Ver servicios</Link>
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="text-center">
                <Icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                <div className="text-2xl md:text-3xl font-bold">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            )
          })}
        </motion.div>
      </div>

      {/* Mobile FAB */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <BorderGlow>
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground"
            onClick={() => {
              if (typeof window !== "undefined" && (window as any).gtag) {
                ;(window as any).gtag("event", "click_cta_hero", {
                  event_category: "engagement",
                  event_label: "hero_fab_mobile",
                })
              }
            }}
          >
            <Link href="/agenda">Agendá tu 1:1</Link>
          </Button>
        </BorderGlow>
      </div>
    </section>
  )
}


"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface BorderGlowProps {
  children: React.ReactNode
  className?: string
}

export function BorderGlow({ children, className }: BorderGlowProps) {
  return (
    <motion.div
      className={cn("relative", className)}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-brandTeal to-brandViolet rounded-lg blur opacity-75 group-hover:opacity-100 transition-opacity animate-border-glow" />
      <div className="relative bg-background rounded-lg">{children}</div>
    </motion.div>
  )
}


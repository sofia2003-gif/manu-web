"use client"

import { motion } from "framer-motion"

export function AuroraGradient() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-primary/20 via-brandTeal/10 to-brandViolet/20 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen"
        animate={{
          rotate: [0, 120, 240, 360],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-brandViolet/20 via-primary/10 to-brandTeal/20 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen"
        animate={{
          rotate: [360, 240, 120, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}


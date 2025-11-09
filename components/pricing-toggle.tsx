"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface PricingToggleProps {
  onCurrencyChange: (currency: "ARS" | "USD") => void
}

export function PricingToggle({ onCurrencyChange }: PricingToggleProps) {
  const [currency, setCurrency] = useState<"ARS" | "USD">("ARS")

  const handleToggle = (newCurrency: "ARS" | "USD") => {
    setCurrency(newCurrency)
    onCurrencyChange(newCurrency)
  }

  return (
    <div className="flex items-center justify-center gap-4 mb-8">
      <span className="text-sm text-muted-foreground">ARS</span>
      <div className="relative inline-flex items-center bg-muted rounded-full p-1">
        <motion.div
          className="absolute w-1/2 h-full bg-primary rounded-full"
          initial={false}
          animate={{ x: currency === "USD" ? "100%" : "0%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleToggle("ARS")}
          className={`relative z-10 ${currency === "ARS" ? "text-primary-foreground" : ""}`}
        >
          ARS
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleToggle("USD")}
          className={`relative z-10 ${currency === "USD" ? "text-primary-foreground" : ""}`}
        >
          USD
        </Button>
      </div>
      <span className="text-sm text-muted-foreground">USD</span>
    </div>
  )
}


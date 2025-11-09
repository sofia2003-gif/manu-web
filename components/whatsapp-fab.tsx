"use client"

import { useState, useEffect } from "react"
import { MessageCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export function WhatsAppFab() {
  const [isVisible, setIsVisible] = useState(false)
  const whatsappPhone = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "5491121806162"
  const defaultMsg = process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG || "Hola Manu, vengo desde tu web 😀"

  useEffect(() => {
    setIsVisible(true)
  }, [])

  if (!whatsappPhone) {
    return null
  }

  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(defaultMsg)}`

  const handleClick = () => {
    if (typeof window !== "undefined") {
      if ((window as any).gtag) {
        ;(window as any).gtag("event", "open_whatsapp", {
          event_category: "engagement",
          event_label: "whatsapp_fab",
        })
      }
    }
    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleClick}
          className={cn(
            "fixed bottom-6 right-6 z-50",
            "w-14 h-14 rounded-full bg-[#25D366] text-white",
            "shadow-lg hover:shadow-xl",
            "flex items-center justify-center",
            "transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
          )}
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}


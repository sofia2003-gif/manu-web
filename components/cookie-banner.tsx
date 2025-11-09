"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent")
    if (!consent) {
      setShow(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted")
    setShow(false)
  }

  const handleReject = () => {
    localStorage.setItem("cookie-consent", "rejected")
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <Alert className="container max-w-4xl shadow-lg">
            <div className="flex items-start justify-between gap-4">
              <AlertDescription className="flex-1">
                <p className="text-sm">
                  Usamos cookies para mejorar tu experiencia. Si seguís navegando, aceptás nuestro uso
                  de cookies.
                </p>
              </AlertDescription>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleReject}>
                  Rechazar
                </Button>
                <Button size="sm" onClick={handleAccept}>
                  Aceptar
                </Button>
                <Button variant="ghost" size="icon" onClick={handleReject} aria-label="Cerrar">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Alert>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


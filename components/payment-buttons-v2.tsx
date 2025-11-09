"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { PaymentModal } from "@/components/payment-modal"
import { CreditCard } from "lucide-react"

interface PaymentButtonsProps {
  serviceId: string
  serviceName: string
  priceARS: number
  priceUSD: number
}

export function PaymentButtonsV2({ serviceId, serviceName, priceARS, priceUSD }: PaymentButtonsProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const hasMP = !!process.env.NEXT_PUBLIC_MP_ACCESS_TOKEN
  const hasPayPal = !!process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
  const hasStripe = !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  const hasBinance = !!process.env.NEXT_PUBLIC_BINANCE_PAY_API_KEY
  const dolarAppAlias = process.env.NEXT_PUBLIC_DOLARAPP_ALIAS

  // Si no hay ningún método de pago configurado, mostrar solo WhatsApp
  if (!hasMP && !hasPayPal && !hasStripe && !hasBinance && !dolarAppAlias) {
    return (
      <Button
        asChild
        variant="outline"
        className="w-full"
        onClick={() => {
          if (typeof window !== "undefined" && (window as any).gtag) {
            ;(window as any).gtag("event", "click_cta_pricing", {
              event_category: "engagement",
              event_label: "whatsapp_fallback",
            })
          }
        }}
      >
        <a href={`https://wa.me/5491121806162?text=${encodeURIComponent(`Hola Manu, quiero contratar: ${serviceName}`)}`} target="_blank" rel="noopener noreferrer">
          Escribime por WhatsApp
        </a>
      </Button>
    )
  }

  return (
    <>
      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setModalOpen(true)
          if (typeof window !== "undefined" && (window as any).gtag) {
            ;(window as any).gtag("event", "click_cta_pricing", {
              event_category: "engagement",
              event_label: "payment_modal",
            })
          }
        }}
      >
        <CreditCard className="mr-2 h-4 w-4" />
        Pagar
      </Button>
      <PaymentModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        serviceName={serviceName}
        priceARS={priceARS}
        priceUSD={priceUSD}
      />
    </>
  )
}


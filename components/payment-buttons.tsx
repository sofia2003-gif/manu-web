"use client"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CreditCard, MessageCircle } from "lucide-react"
import { useState } from "react"

interface PaymentButtonsProps {
  serviceId: string
  serviceName: string
  priceARS: number
  priceUSD: number
}

export function PaymentButtons({ serviceId, serviceName, priceARS, priceUSD }: PaymentButtonsProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const hasMercadoPago = !!process.env.NEXT_PUBLIC_MP_ACCESS_TOKEN
  const hasStripe = !!process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY

  const handleMercadoPago = async () => {
    if (!hasMercadoPago) return

    setLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [
            {
              id: serviceId,
              name: serviceName,
              price: priceARS,
              currency: "ARS",
            },
          ],
        }),
      })

      if (!res.ok) throw new Error("Error al crear el pago")

      const data = await res.json()
      if (data.init_point) {
        window.location.href = data.init_point
      } else {
        throw new Error("No se recibió el link de pago")
      }
    } catch (err) {
      setError("Error al procesar el pago. Escribime por WhatsApp o Email.")
    } finally {
      setLoading(false)
    }
  }

  const handleStripe = async () => {
    if (!hasStripe) return

    setLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [
            {
              id: serviceId,
              name: serviceName,
              price: priceUSD,
              currency: "USD",
            },
          ],
        }),
      })

      if (!res.ok) throw new Error("Error al crear el pago")

      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error("No se recibió el link de pago")
      }
    } catch (err) {
      setError("Error al procesar el pago. Escribime por WhatsApp o Email.")
    } finally {
      setLoading(false)
    }
  }

  if (!hasMercadoPago && !hasStripe) {
    return (
      <Alert>
        <MessageCircle className="h-4 w-4" />
        <AlertDescription>
          Para pagar online escribime por WhatsApp o Email.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="w-full space-y-2">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <div className="flex gap-2">
        {hasMercadoPago && (
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleMercadoPago}
            disabled={loading}
          >
            <CreditCard className="mr-2 h-4 w-4" />
            Pagar ARS
          </Button>
        )}
        {hasStripe && (
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleStripe}
            disabled={loading}
          >
            <CreditCard className="mr-2 h-4 w-4" />
            Pagar USD
          </Button>
        )}
      </div>
    </div>
  )
}


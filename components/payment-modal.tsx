"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { MessageCircle, CreditCard, QrCode, DollarSign } from "lucide-react"
import { SOCIAL_LINKS } from "@/lib/constants"

interface PaymentModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  serviceName: string
  priceARS: number
  priceUSD: number
}

export function PaymentModal({ open, onOpenChange, serviceName, priceARS, priceUSD }: PaymentModalProps) {
  const hasMP = !!process.env.NEXT_PUBLIC_MP_ACCESS_TOKEN
  const hasPayPal = !!process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
  const hasStripe = !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  const hasBinance = !!process.env.NEXT_PUBLIC_BINANCE_PAY_API_KEY
  const dolarAppAlias = process.env.NEXT_PUBLIC_DOLARAPP_ALIAS

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Cómo pagar: {serviceName}</DialogTitle>
          <DialogDescription>
            Elegí el método que te convenga. ARS {priceARS.toLocaleString("es-AR")} / USD {priceUSD}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 mt-4">
          {hasMP && (
            <Button className="w-full justify-start" variant="outline">
              <CreditCard className="mr-2 h-4 w-4" />
              Mercado Pago (ARS)
            </Button>
          )}

          {hasPayPal && (
            <Button className="w-full justify-start" variant="outline">
              <CreditCard className="mr-2 h-4 w-4" />
              PayPal (USD)
            </Button>
          )}

          {hasStripe && (
            <Button className="w-full justify-start" variant="outline">
              <CreditCard className="mr-2 h-4 w-4" />
              Stripe (USD)
            </Button>
          )}

          {hasBinance && (
            <Button className="w-full justify-start" variant="outline">
              <QrCode className="mr-2 h-4 w-4" />
              Binance Pay
            </Button>
          )}

          {dolarAppAlias && (
            <Button className="w-full justify-start" variant="outline">
              <DollarSign className="mr-2 h-4 w-4" />
              Dólar App: {dolarAppAlias}
            </Button>
          )}

          <div className="pt-4 border-t">
            <Button
              asChild
              className="w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white"
              onClick={() => onOpenChange(false)}
            >
              <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Escribime por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}


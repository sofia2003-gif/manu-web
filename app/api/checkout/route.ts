import { NextResponse } from "next/server"
import { z } from "zod"

const schema = z.object({
  items: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      price: z.number(),
      currency: z.enum(["ARS", "USD"]),
    })
  ),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { items } = schema.parse(body)

    const item = items[0]
    if (!item) {
      return NextResponse.json({ error: "No hay items" }, { status: 400 })
    }

    // Mercado Pago (ARS)
    if (item.currency === "ARS") {
      const mpToken = process.env.MP_ACCESS_TOKEN
      if (!mpToken) {
        return NextResponse.json({ error: "Mercado Pago no configurado" }, { status: 500 })
      }

      const preference = {
        items: [
          {
            title: item.name,
            quantity: 1,
            unit_price: item.price,
            currency_id: "ARS",
          },
        ],
        back_urls: {
          success: `${process.env.SITE_URL || "http://localhost:3000"}/gracias`,
          failure: `${process.env.SITE_URL || "http://localhost:3000"}/gracias`,
          pending: `${process.env.SITE_URL || "http://localhost:3000"}/gracias`,
        },
        auto_return: "approved",
      }

      const response = await fetch("https://api.mercadopago.com/checkout/preferences", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${mpToken}`,
        },
        body: JSON.stringify(preference),
      })

      if (!response.ok) {
        throw new Error("Error al crear preferencia de Mercado Pago")
      }

      const data = await response.json()
      return NextResponse.json({ init_point: data.init_point })
    }

    // Stripe (USD)
    if (item.currency === "USD") {
      const stripeKey = process.env.STRIPE_SECRET_KEY
      if (!stripeKey) {
        return NextResponse.json({ error: "Stripe no configurado" }, { status: 500 })
      }

      const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${stripeKey}`,
        },
        body: new URLSearchParams({
          mode: "payment",
          success_url: `${process.env.SITE_URL || "http://localhost:3000"}/gracias?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${process.env.SITE_URL || "http://localhost:3000"}/servicios`,
          line_items: JSON.stringify([
            {
              price_data: {
                currency: "usd",
                product_data: {
                  name: item.name,
                },
                unit_amount: item.price * 100, // Stripe usa centavos
              },
              quantity: 1,
            },
          ]),
        }),
      })

      if (!response.ok) {
        throw new Error("Error al crear sesión de Stripe")
      }

      const data = await response.json()
      return NextResponse.json({ url: data.url })
    }

    return NextResponse.json({ error: "Moneda no soportada" }, { status: 400 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Datos inválidos" }, { status: 400 })
    }
    console.error("Error en checkout:", error)
    return NextResponse.json({ error: "Error al procesar el pago" }, { status: 500 })
  }
}


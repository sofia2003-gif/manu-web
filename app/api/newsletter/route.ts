import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { z } from "zod"
import { Resend } from "resend"

const schema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
  source: z.string().optional(),
  interests: z.array(z.string()).optional(),
})

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

async function subscribeToButtondown(email: string, name?: string) {
  const apiKey = process.env.BUTTONDOWN_API_KEY
  if (!apiKey) return null

  try {
    const response = await fetch("https://api.buttondown.email/v1/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Token ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        metadata: {
          name: name || "",
          source: "footer_newsletter",
        },
      }),
    })

    if (!response.ok) {
      throw new Error("Buttondown subscription failed")
    }

    return await response.json()
  } catch (error) {
    console.error("Buttondown error:", error)
    return null
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, name, source = "newsletter", interests } = schema.parse(body)

    // Guardar en DB
    await prisma.lead.create({
      data: {
        email,
        name: name || null,
        source: source || "newsletter",
      },
    })

    // Suscribir a Buttondown si hay API key
    const provider = process.env.NEXT_PUBLIC_NEWSLETTER_PROVIDER || "buttondown"
    if (provider === "buttondown") {
      await subscribeToButtondown(email, name)
    }

    // Enviar email de confirmación si hay Resend configurado
    if (resend && process.env.RESEND_FROM_EMAIL) {
      try {
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL,
          to: email,
          subject: "Checklist 30 días para tu primer rol Cloud",
          html: `
            <h1>¡Bienvenido/a, ${name || "amigo/a"}!</h1>
            <p>Gracias por suscribirte. Acá está tu checklist de 30 días:</p>
            <p><a href="${process.env.SITE_URL || "https://manudiaz.dev"}/assets/leadmagnet.pdf">Descargar checklist PDF</a></p>
            <p>Intereses seleccionados: ${interests?.join(", ") || "Ninguno"}</p>
            <p>Saludos,<br>Manu</p>
          `,
        })
      } catch (emailError) {
        console.error("Error enviando email:", emailError)
        // No fallar si el email falla
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Datos inválidos" }, { status: 400 })
    }
    console.error("Error en newsletter:", error)
    return NextResponse.json({ error: "Error al suscribirte" }, { status: 500 })
  }
}

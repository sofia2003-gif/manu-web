import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const schema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  source: z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, name, source } = schema.parse(body)

    await prisma.lead.create({
      data: {
        email,
        name,
        source: source || "waitlist",
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Datos inválidos" }, { status: 400 })
    }
    console.error("Error en waitlist:", error)
    return NextResponse.json({ error: "Error al unirte a la waitlist" }, { status: 500 })
  }
}


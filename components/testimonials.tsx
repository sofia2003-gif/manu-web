import { prisma } from "@/lib/prisma"
import { TestimonialsClient } from "./testimonials-client"

async function getTestimonials() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      take: 3,
      orderBy: { createdAt: "desc" },
    })
    return testimonials
  } catch {
    return [
      {
        id: "1",
        name: "Juan Pérez",
        role: "Cloud Engineer",
        text: "Manu me ayudó a conseguir mi primer trabajo en Cloud. Ruta clara, sin vueltas.",
        rating: 5,
        createdAt: new Date(),
      },
      {
        id: "2",
        name: "María González",
        role: "DevOps Engineer",
        text: "El plan de 4 semanas fue clave. En 30 días ya tenía entrevistas.",
        rating: 5,
        createdAt: new Date(),
      },
      {
        id: "3",
        name: "Carlos Rodríguez",
        role: "Cloud Architect",
        text: "La auditoría de CV y LinkedIn cambió todo. Me llamaron 3 empresas en una semana.",
        rating: 5,
        createdAt: new Date(),
      },
    ]
  }
}

export async function Testimonials() {
  const testimonials = await getTestimonials()
  return <TestimonialsClient testimonials={testimonials} />
}


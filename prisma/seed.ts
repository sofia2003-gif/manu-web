import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  // Crear testimonios de ejemplo
  const testimonials = [
    {
      name: "Juan Pérez",
      role: "Cloud Engineer",
      text: "Manu me ayudó a conseguir mi primer trabajo en Cloud. Ruta clara, sin vueltas.",
      rating: 5,
    },
    {
      name: "María González",
      role: "DevOps Engineer",
      text: "El plan de 4 semanas fue clave. En 30 días ya tenía entrevistas.",
      rating: 5,
    },
    {
      name: "Carlos Rodríguez",
      role: "Cloud Architect",
      text: "La auditoría de CV y LinkedIn cambió todo. Me llamaron 3 empresas en una semana.",
      rating: 5,
    },
  ]

  for (const testimonial of testimonials) {
    try {
      await prisma.testimonial.create({
        data: testimonial,
      })
    } catch (error) {
      // Si ya existe, no hacer nada
      console.log(`Testimonial ${testimonial.name} ya existe o hubo un error`)
    }
  }

  console.log("✅ Seed completado")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


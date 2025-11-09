import { HeroVideo } from "@/components/hero-video"
import { TrustBarLogos } from "@/components/trust-bar-logos"
import { TrustBar } from "@/components/trust-bar"
import { ProblemSolution } from "@/components/problem-solution"
import { CalendlyEmbedHome } from "@/components/calendly-embed-home"
import { ServicesWithToggle } from "@/components/services-with-toggle"
import { HowItWorks } from "@/components/how-it-works"
import { Testimonials } from "@/components/testimonials"
import { CtaRutaCloud } from "@/components/cta-ruta-cloud"
import { BlogPreview } from "@/components/blog-preview"
import { CtaFinal } from "@/components/cta-final"
import { FAQ } from "@/components/faq"
import { PersonSchema, OrganizationSchema, FAQSchema } from "@/lib/json-ld"

const faqs = [
  {
    question: "¿Para quién es esto?",
    answer: "Para quien quiere su primer trabajo en Cloud/DevSecOps o subir sueldo desde AR.",
  },
  {
    question: "¿Necesito experiencia previa?",
    answer: "No. Ganas, 1 hora diaria y seguir el plan.",
  },
  {
    question: "¿Qué plataforma usamos?",
    answer: "Meet y Google Drive. Todo grabado y con materiales.",
  },
  {
    question: "¿Cómo pago?",
    answer: "Mercado Pago en ARS. Stripe en USD si te conviene.",
  },
  {
    question: "¿Hay garantía?",
    answer: "Sí. 7 días. Si no te sirvió, te devuelvo.",
  },
  {
    question: "¿Qué pasa si no tengo inglés?",
    answer: "Agregamos rutina diaria de 30 minutos, con recursos claros.",
  },
  {
    question: "¿Cuánto tardo en ver resultados?",
    answer: "Si ejecutás, en 30–60 días podés tener entrevistas.",
  },
  {
    question: "¿Qué incluye la auditoría de CV/LinkedIn?",
    answer: "CV listo para ATS, titular y 'Acerca de' potentes, 10 bullets con logros.",
  },
]

export const metadata = {
  title: "Carrera Cloud y $$ desde Argentina. Sin humo.",
  description: "Ruta clara para entrar y crecer en IT. Simple, práctica y real.",
  openGraph: {
    title: "ManuOps | Carrera Cloud y $$ desde Argentina",
    description: "Ruta clara para entrar y crecer en IT. Simple, práctica y real.",
    url: process.env.SITE_URL || "https://manudiaz.dev",
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PersonSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(OrganizationSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQSchema(faqs)) }}
      />
      <HeroVideo />
      <TrustBarLogos />
      <TrustBar />
      <ProblemSolution />
      <CalendlyEmbedHome />
      <ServicesWithToggle />
      <HowItWorks />
      <Testimonials />
      <CtaRutaCloud />
      <BlogPreview />
      <FAQ />
      <CtaFinal />
    </>
  )
}


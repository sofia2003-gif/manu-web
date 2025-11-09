"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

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

export function FAQ() {
  return (
    <section className="py-20 md:py-28">
      <div className="container max-w-4xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12">Preguntas frecuentes</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}


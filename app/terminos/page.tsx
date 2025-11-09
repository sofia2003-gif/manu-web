export const metadata = {
  title: "Términos y Condiciones",
  description: "Términos y condiciones de uso de los servicios de Manu Díaz.",
}

export default function TerminosPage() {
  return (
    <div className="container py-20 md:py-28">
        <div className="max-w-3xl mx-auto prose prose-lg dark:prose-invert">
          <h1>Términos y Condiciones</h1>
          <p>Última actualización: {new Date().toLocaleDateString("es-AR")}</p>

          <h2>1. Aceptación de términos</h2>
          <p>
            Al acceder y usar este sitio web, aceptás estos términos y condiciones en su totalidad.
          </p>

          <h2>2. Servicios</h2>
          <p>
            Ofrecemos servicios de consultoría, mentoría y auditoría. Los servicios se proporcionan
            según lo acordado en cada caso específico.
          </p>

          <h2>3. Pagos y reembolsos</h2>
          <p>
            Los pagos se realizan a través de Mercado Pago o Stripe. Ofrecemos garantía de 7 días
            para reembolsos si el servicio no cumple con tus expectativas.
          </p>

          <h2>4. Propiedad intelectual</h2>
          <p>
            Todo el contenido de este sitio web es propiedad de Manu Díaz y está protegido por
            derechos de autor.
          </p>

          <h2>5. Limitación de responsabilidad</h2>
          <p>
            No garantizamos resultados específicos. Los resultados dependen del esfuerzo y
            compromiso de cada persona.
          </p>

          <h2>6. Contacto</h2>
          <p>
            Para consultas sobre estos términos, contactanos a través de nuestro formulario de
            contacto.
          </p>
        </div>
      </div>
  )
}


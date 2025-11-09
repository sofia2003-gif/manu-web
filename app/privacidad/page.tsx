export const metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad de Manu Díaz.",
}

export default function PrivacidadPage() {
  return (
    <div className="container py-20 md:py-28">
        <div className="max-w-3xl mx-auto prose prose-lg dark:prose-invert">
          <h1>Política de Privacidad</h1>
          <p>Última actualización: {new Date().toLocaleDateString("es-AR")}</p>

          <h2>1. Información que recopilamos</h2>
          <p>
            Recopilamos información que nos proporcionas directamente, como nombre, dirección de
            correo electrónico y mensajes cuando te contactás con nosotros.
          </p>

          <h2>2. Uso de la información</h2>
          <p>
            Utilizamos la información recopilada para responder a tus consultas, enviarte contenido
            relevante y mejorar nuestros servicios.
          </p>

          <h2>3. Protección de datos</h2>
          <p>
            Implementamos medidas de seguridad para proteger tu información personal. No
            compartimos tu información con terceros sin tu consentimiento.
          </p>

          <h2>4. Cookies</h2>
          <p>
            Utilizamos cookies para mejorar tu experiencia. Podés gestionar las cookies desde la
            configuración de tu navegador.
          </p>

          <h2>5. Contacto</h2>
          <p>
            Si tenés preguntas sobre esta política, contactanos a través de nuestro formulario de
            contacto.
          </p>
        </div>
      </div>
  )
}


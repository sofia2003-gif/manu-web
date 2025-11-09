// Constantes de identidad y canales
export const BRAND_NAME = "ManuOps"
export const SITE_URL = process.env.SITE_URL || "https://manudiaz.dev"
export const CONTACT_EMAIL = "manu2004diaz@hotmail.com"
export const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "5491121806162"
export const WHATSAPP_DEFAULT_MSG = process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG || "Hola Manu, vengo desde tu web 😀"

// Redes sociales
export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/emanuel-diaz/",
  github: "https://github.com/manuudiaaz",
  instagram: "https://instagram.com/manuudiaaz",
  tiktok: "https://www.tiktok.com/@manudiaaaz",
  youtube: "https://www.youtube.com/@manuudiaaz",
  email: `mailto:${CONTACT_EMAIL}`,
  whatsapp: `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MSG)}`,
}

// Calendly
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/manuops/45min"

// Exchange rate
export const EXCHANGE_RATE_USD_ARS = parseFloat(process.env.NEXT_PUBLIC_EXCHANGE_RATE_USD_ARS || "1800")

// Newsletter
export const LEAD_MAGNET_TITLE = "Checklist 30 días para tu primer rol Cloud"
export const NEWSLETTER_PROVIDER = process.env.NEXT_PUBLIC_NEWSLETTER_PROVIDER || "buttondown"


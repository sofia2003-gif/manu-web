export function PersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Manu Díaz",
    jobTitle: "Cloud Engineer",
    worksFor: {
      "@type": "Organization",
      name: "PMI",
    },
    description: "Cloud Engineer en PMI. Ayudo a jóvenes de AR a entrar a IT y ganar mejor.",
    url: process.env.SITE_URL || "https://manudiaz.dev",
    sameAs: [
      "https://www.linkedin.com/in/emanuel-diaz/",
      "https://github.com/manuudiaaz",
      "https://instagram.com/manuudiaaz",
      "https://www.tiktok.com/@manudiaaaz",
      "https://www.youtube.com/@manuudiaaz",
    ],
  }
}

export function OrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ManuOps",
    url: process.env.SITE_URL || "https://manudiaz.dev",
    logo: `${process.env.SITE_URL || "https://manudiaz.dev"}/icon-512.png`,
  }
}

export function ServiceSchema(service: { name: string; description: string; price: number }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "Person",
      name: "Manu Díaz",
    },
    offers: {
      "@type": "Offer",
      price: service.price,
      priceCurrency: "ARS",
    },
  }
}

export function CourseSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Plan 4 semanas: Primer rol Cloud",
    description: "Acompañamiento completo hasta tu primer trabajo en Cloud",
    provider: {
      "@type": "Person",
      name: "Manu Díaz",
    },
    offers: {
      "@type": "Offer",
      price: 180000,
      priceCurrency: "ARS",
    },
  }
}

export function ArticleSchema(post: {
  title: string
  description: string
  date: string
  image?: string
  url: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: post.image ? `${process.env.SITE_URL || "http://localhost:3000"}${post.image}` : undefined,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "Manu Díaz",
    },
    publisher: {
      "@type": "Organization",
      name: "Manu Díaz",
      logo: {
        "@type": "ImageObject",
        url: `${process.env.SITE_URL || "http://localhost:3000"}/icon-512.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${process.env.SITE_URL || "http://localhost:3000"}${post.url}`,
    },
  }
}

export function FAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function BreadcrumbListSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}


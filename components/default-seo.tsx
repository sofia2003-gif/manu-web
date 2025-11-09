import { DefaultSeo as NextDefaultSeo } from "next-seo"

interface DefaultSeoProps {
  title: string
  description: string
  type?: "website" | "article"
  image?: string
  url?: string
}

export function DefaultSeo({ title, description, type = "website", image, url }: DefaultSeoProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  const ogImage = image || `${siteUrl}/api/og?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(description)}`

  return (
    <NextDefaultSeo
      title={title}
      description={description}
      openGraph={{
        type,
        url: url || siteUrl,
        title,
        description,
        images: [{ url: ogImage }],
      }}
      twitter={{
        cardType: "summary_large_image",
        title,
        description,
      }}
    />
  )
}


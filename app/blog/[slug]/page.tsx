import { allPosts } from "@/lib/posts"
import { notFound } from "next/navigation"
import { formatDate, readingTime } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { MDX } from "@/components/mdx"
import { BlogTOC } from "@/components/blog-toc"
import { NewsletterPro } from "@/components/newsletter-pro"
import { ArticleSchema, BreadcrumbListSchema } from "@/lib/json-ld"
// @ts-ignore
import { useMDXComponent } from "next-contentlayer/hooks"

export async function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = allPosts.find((post) => post.slug === params.slug)
  if (!post) return {}

  const siteUrl = process.env.SITE_URL || "https://manudiaz.dev"
  const postUrl = `${siteUrl}/blog/${post.slug}`

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      url: postUrl,
      title: post.title,
      description: post.description,
      images: [
        {
          url: post.image || `${siteUrl}/api/og?title=${encodeURIComponent(post.title)}&subtitle=${encodeURIComponent(post.description)}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [
        post.image || `${siteUrl}/api/og?title=${encodeURIComponent(post.title)}&subtitle=${encodeURIComponent(post.description)}`,
      ],
    },
  }
}

function extractHeadings(content: string): Array<{ id: string; text: string; level: number }> {
  const headingRegex = /^(#{2,4})\s+(.+)$/gm
  const headings: Array<{ id: string; text: string; level: number }> = []
  let match

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
    headings.push({ id, text, level })
  }

  return headings
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = allPosts.find((post) => post.slug === params.slug)

  if (!post) {
    notFound()
  }

  const siteUrl = process.env.SITE_URL || "https://manudiaz.dev"
  const headings = extractHeadings(post.body.raw || "")
  const breadcrumbs = [
    { name: "Inicio", url: siteUrl },
    { name: "Blog", url: `${siteUrl}/blog` },
    { name: post.title, url: `${siteUrl}/blog/${post.slug}` },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ArticleSchema(post)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BreadcrumbListSchema(breadcrumbs)) }}
      />
      <article className="container py-20 md:py-28">
        <div className="max-w-5xl mx-auto">
          <div className="flex gap-8">
            {/* TOC */}
            {headings.length > 0 && <BlogTOC headings={headings} />}

            <div className="flex-1 max-w-3xl">
              <header className="mb-12">
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags?.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
                <p className="text-xl text-muted-foreground mb-6">{post.description}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span>•</span>
                  <span>{readingTime(post.body.raw)} min de lectura</span>
                </div>
                {post.image && (
                  <div className="relative w-full h-64 md:h-96 mt-8 rounded-lg overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                )}
              </header>

              <div className="prose prose-lg dark:prose-invert max-w-none">
                <MDX code={post.body.code} />
              </div>

              {/* CTA Newsletter al final */}
              <div className="mt-16 pt-8 border-t">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">¿Te sirvió este contenido?</h3>
                  <p className="text-muted-foreground">
                    Suscribite y recibí más tips directos en tu email.
                  </p>
                </div>
                <div className="max-w-md mx-auto">
                  <NewsletterPro />
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}

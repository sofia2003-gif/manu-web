import { allPosts } from "@/lib/posts"
import { compareDesc } from "date-fns"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDate, readingTime } from "@/lib/utils"
import { ArrowRight, Clock } from "lucide-react"
import { BreadcrumbListSchema } from "@/lib/json-ld"

export const metadata = {
  title: "Blog",
  description: "Tips, rutas y experiencias reales sobre Cloud, carrera y DevSecOps.",
}

export default function BlogPage() {
  const posts = allPosts.sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)))
  const tags = Array.from(new Set(posts.flatMap((post) => post.tags || [])))
  const siteUrl = process.env.SITE_URL || "https://manudiaz.dev"
  const breadcrumbs = [
    { name: "Inicio", url: siteUrl },
    { name: "Blog", url: `${siteUrl}/blog` },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BreadcrumbListSchema(breadcrumbs)) }}
      />
      <div className="container py-20 md:py-28">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-lg text-muted-foreground">Tips, rutas y experiencias reales</p>
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No hay posts todavía.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((post) => (
              <Link key={post.slug} href={post.url}>
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {post.tags?.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                    <CardDescription>{post.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {readingTime(post.body.raw)} min
                        </span>
                      </div>
                      <span className="flex items-center gap-1">
                        Leer más <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}


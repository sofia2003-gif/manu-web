import { MetadataRoute } from "next"
import { allPosts } from "@contentlayer/generated"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.SITE_URL || "http://localhost:3000"

  const routes = [
    "",
    "/servicios",
    "/resultados",
    "/agenda",
    "/ruta-cloud",
    "/sobre-mi",
    "/blog",
    "/contacto",
    "/privacidad",
    "/terminos",
    "/gracias",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }))

  const posts = allPosts.map((post) => ({
    url: `${baseUrl}${post.url}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...routes, ...posts]
}


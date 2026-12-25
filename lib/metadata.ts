import type { Metadata } from "next"
import { site } from "./site"

/** Canonical, markdown alternate and share tags for one page. */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  article?: { published: string; updated?: string },
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: {
        "text/markdown": path === "/" ? "/index.md" : `${path}.md`,
        "application/rss+xml": "/rss.xml",
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      images: "/opengraph-image",
      ...(article
        ? {
            type: "article",
            publishedTime: article.published,
            modifiedTime: article.updated ?? article.published,
            authors: site.author.url,
          }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description },
  }
}

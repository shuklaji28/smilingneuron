import type { MetadataRoute } from "next"
import { getPages } from "@/lib/pages"
import { absoluteUrl } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return getPages().map(({ path, lastModified }) => ({
    url: absoluteUrl(path),
    lastModified,
  }))
}

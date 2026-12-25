import type { MetadataRoute } from "next"
import { absoluteUrl } from "@/lib/site"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return {
    // Search, assistant and training crawlers are all welcome.
    // To opt out of training only, add a rule that disallows GPTBot and ClaudeBot.
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  }
}

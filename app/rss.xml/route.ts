import { getPosts, postHref } from "@/lib/content"
import { absoluteUrl, site } from "@/lib/site"

export const dynamic = "force-static"

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

export function GET() {
  const items = getPosts().map((post) => {
    const href = postHref(post)
    const url = escape(href.startsWith("/") ? absoluteUrl(href) : href)
    const summary = [post.description, post.disclosure].filter(Boolean).join(" ")
    return `<item>
<title>${escape(post.title)}</title>
<link>${url}</link>
<guid isPermaLink="false">${escape(`${site.name}:${post.slug}`)}</guid>
<pubDate>${new Date(post.published).toUTCString()}</pubDate>
<description>${escape(summary)}</description>
</item>`
  })
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${site.name}</title>
<link>${site.url}</link>
<description>${escape(site.tagline)}</description>
<language>en</language>
<atom:link href="${absoluteUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel>
</rss>
`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  )
}

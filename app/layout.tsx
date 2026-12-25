import type { Metadata, Viewport } from "next"
import Link from "next/link"
import type { ReactNode } from "react"
import { Smile } from "@/components/smile"
import { site } from "@/lib/site"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.tagline,
}

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header className="wrap site-header">
          <Link href="/" className="brand">
            <Smile />
            {site.name}
          </Link>
          <nav aria-label="Main">
            <Link href="/blog">Library</Link>
            <Link href="/series">Series</Link>
            <Link href="/about">About</Link>
            <Link href="/work-with-me">Work with me</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="wrap site-footer">
          <Smile size={32} />
          <nav aria-label="Elsewhere">
            <a href={site.author.linkedin}>LinkedIn</a>
            <a href={site.uselessAi}>UselessAI.in</a>
            <a href="/rss.xml">RSS</a>
            <a href="/llms.txt">For AI agents</a>
          </nav>
        </footer>
        {site.analyticsToken && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: site.analyticsToken })}
          />
        )}
      </body>
    </html>
  )
}

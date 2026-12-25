import { readPage } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "/about",
  "About",
  "What smilingneuron is, and who writes it.",
)

export default function About() {
  return (
    <div className="wrap page">
      <article className="article">
        <h1>About</h1>
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(readPage("pages/about")) }}
        />
      </article>
    </div>
  )
}

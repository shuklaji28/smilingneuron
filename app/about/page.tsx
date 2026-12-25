import { NightSky } from "@/components/night-sky"
import { readPage } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "/about",
  "About",
  "Who I am, and what this site is for.",
)

export default function About() {
  return (
    <div className="wrap page">
      <NightSky hide={["work"]} />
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

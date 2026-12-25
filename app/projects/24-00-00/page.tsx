import { NightSky } from "@/components/night-sky"
import { PostList } from "@/components/post-list"
import { getSeriesPosts, readPage } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "/projects/24-00-00",
  "Project 24:00:00",
  "My long-term project to figure out why text-to-SQL fails at real companies, and build something that works.",
)

export default function Project24() {
  return (
    <div className="wrap page">
      <NightSky hide={["library"]} />
      <article className="article">
        <h1>Project 24:00:00</h1>
        <div
          className="prose"
          dangerouslySetInnerHTML={{
            __html: renderMarkdown(readPage("projects/24-00-00")),
          }}
        />
      </article>
      <section className="related">
        <h2>Published so far</h2>
        <PostList posts={getSeriesPosts("project-24")} ordered />
      </section>
    </div>
  )
}

import { PostList } from "@/components/post-list"
import { getSeriesPosts, readPage } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"
import { pageMetadata } from "@/lib/metadata"

export const metadata = pageMetadata(
  "/projects/24-00-00",
  "Project 24:00:00",
  "A long-term project on how text-to-SQL systems are built, where they fail, and what works in production.",
)

export default function Project24() {
  return (
    <div className="wrap page">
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

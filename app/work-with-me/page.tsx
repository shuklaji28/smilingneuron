import { NightSky } from "@/components/night-sky"
import { PostList } from "@/components/post-list"
import { getWorkExamples, readPage } from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"
import { pageMetadata } from "@/lib/metadata"
import { site } from "@/lib/site"

export const metadata = pageMetadata("/work-with-me", "Work with me", site.pitch)

function Contact() {
  return (
    <p className="actions">
      <a href={`mailto:${site.author.email}?subject=Working%20together`}>
        {site.author.email}
      </a>
      <a href={site.author.linkedin}>Message me on LinkedIn</a>
    </p>
  )
}

export default function WorkWithMe() {
  return (
    <div className="wrap page">
      <NightSky hide={["about"]} />
      <article className="article">
        <h1>Work with me</h1>
        <p className="lede">{site.pitch}</p>
        <Contact />
        <div
          className="prose"
          dangerouslySetInnerHTML={{
            __html: renderMarkdown(readPage("pages/work-with-me")),
          }}
        />
      </article>
      <section className="related">
        <h2>Some of my work</h2>
        <PostList posts={getWorkExamples()} />
      </section>
      <section className="related">
        <h2>Tell me what you need</h2>
        <p className="lede">A few lines is enough: what you&apos;re building, and where you&apos;re stuck.</p>
        <Contact />
      </section>
    </div>
  )
}

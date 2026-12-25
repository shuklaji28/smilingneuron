import Link from "next/link"
import { JsonLd } from "@/components/json-ld"
import { NightSky } from "@/components/night-sky"
import { PostList } from "@/components/post-list"
import { getActiveTopics, getPosts, getSeriesPosts, getTopicPosts } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"
import { site } from "@/lib/site"
import { series } from "@/lib/taxonomy"

export const metadata = {
  ...pageMetadata("/", site.name, site.tagline),
  title: { absolute: `${site.name}: ${site.tagline}` },
}

const featured = series[0]

export default function Home() {
  const featuredPosts = getSeriesPosts(featured.id).slice(0, 4)
  const more = getPosts()
    .filter((post) => post.series !== featured.id)
    .slice(0, 5)

  return (
    <>
      <JsonLd
        data={{
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          description: site.tagline,
          author: { "@type": "Person", name: site.author.name, url: site.author.url },
        }}
      />
      <NightSky hide={["about", "work"]} layout="hero" />
      <section className="hero">
        <div className="wrap hero-text">
          <h1>{site.name}</h1>
          <p className="lede">{site.tagline}</p>
          <p className="actions">
            <Link href={`/series/${featured.id}`}>Start with AI data quality</Link>
            <Link href="/blog">Browse the library</Link>
            <Link href="/work-with-me">Work with me</Link>
          </p>
        </div>
      </section>

      <section className="wrap split">
        <div className="split-head">
          <h2>{featured.name}</h2>
          <p>{featured.description}</p>
          <Link href={`/series/${featured.id}`} className="text-link">
            See the whole series
          </Link>
        </div>
        <PostList posts={featuredPosts} ordered />
      </section>

      <section className="wrap split">
        <div className="split-head">
          <h2>More from the library</h2>
          <Link href="/blog" className="text-link">
            Browse the library
          </Link>
        </div>
        <PostList posts={more} />
      </section>

      <section className="wrap split">
        <div className="split-head">
          <h2>Topics</h2>
        </div>
        <ul className="rows">
          {getActiveTopics().map((topic) => (
            <li key={topic.id}>
              <Link href={`/topics/${topic.id}`} className="row">
                <span className="row-lead">{getTopicPosts(topic.id).length} posts</span>
                <span className="row-main">
                  <span className="row-title">{topic.name}</span>
                  <span className="row-description">{topic.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap split">
        <div className="split-head">
          <h2>Work with me</h2>
        </div>
        <div>
          <p className="pitch">{site.pitch}</p>
          <p className="actions">
            <Link href="/work-with-me">See how we could work together</Link>
          </p>
        </div>
      </section>
    </>
  )
}

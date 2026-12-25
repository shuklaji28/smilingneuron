import Link from "next/link"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { PostList } from "@/components/post-list"
import {
  formatDate,
  getHostedPost,
  getHostedPosts,
  getRelatedPosts,
} from "@/lib/content"
import { renderMarkdown } from "@/lib/markdown"
import { pageMetadata } from "@/lib/metadata"
import { absoluteUrl, site } from "@/lib/site"
import { postTypes, series, topics } from "@/lib/taxonomy"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

/** A static export needs at least one path, so an empty blog builds a single not-found page. */
export const generateStaticParams = () => {
  const posts = getHostedPosts().map(({ slug }) => ({ slug }))
  return posts.length > 0 ? posts : [{ slug: "none" }]
}

export async function generateMetadata({ params }: Props) {
  const post = getHostedPost((await params).slug)
  if (!post) return {}
  return pageMetadata(`/blog/${post.slug}`, post.title, post.description, post)
}

export default async function PostPage({ params }: Props) {
  const post = getHostedPost((await params).slug)
  if (!post) notFound()

  const url = absoluteUrl(`/blog/${post.slug}`)
  const topic = topics.find((t) => t.id === post.topic)!
  const inSeries = series.find((s) => s.id === post.series)
  const related = getRelatedPosts(post)
  const author = { "@type": "Person", name: site.author.name, url: site.author.url }

  return (
    <div className="wrap page">
      <JsonLd
        data={{
          "@type": "Article",
          headline: post.title,
          description: post.description,
          url,
          mainEntityOfPage: url,
          image: absoluteUrl("/opengraph-image"),
          datePublished: post.published,
          dateModified: post.updated ?? post.published,
          author,
          about: topic.name,
        }}
      />
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { name: "Library", item: absoluteUrl("/blog") },
            { name: topic.name, item: absoluteUrl(`/topics/${topic.id}`) },
            { name: post.title, item: url },
          ].map((entry, i) => ({ "@type": "ListItem", position: i + 1, ...entry })),
        }}
      />
      <article className="article">
        <header>
          <p className="article-topic">
            <Link href={`/topics/${topic.id}`}>{topic.name}</Link>
          </p>
          <h1>{post.title}</h1>
          <p className="lede">{post.description}</p>
          <p className="byline">
            {postTypes[post.type]} by {site.author.name},{" "}
            <time dateTime={post.published}>{formatDate(post.published)}</time>
            {post.updated && (
              <>
                . Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </>
            )}
          </p>
          {post.disclosure && <p className="byline">{post.disclosure}</p>}
        </header>
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
        />
        {inSeries && (
          <p className="series-note">
            Part of the series{" "}
            <Link href={`/series/${inSeries.id}`}>{inSeries.name}</Link>.
          </p>
        )}
        <p className="series-note">
          {topic.ask} <Link href="/work-with-me">Talk to me</Link>.
        </p>
      </article>
      {related.length > 0 && (
        <section className="related">
          <h2>Read next</h2>
          <PostList posts={related} />
        </section>
      )}
    </div>
  )
}

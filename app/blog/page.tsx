import { Library } from "@/components/library"
import { NightSky } from "@/components/night-sky"
import { PostRow } from "@/components/post-list"
import { getActiveTopics, getPosts } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"
import { postTypes, type PostType } from "@/lib/taxonomy"

const description = "Everything on the site, newest first."

export const metadata = pageMetadata("/blog", "Library", description)

export default function LibraryPage() {
  const posts = getPosts()
  const types = (Object.keys(postTypes) as PostType[])
    .filter((type) => posts.some((post) => post.type === type))
    .map((type) => ({ id: type, name: postTypes[type] }))

  return (
    <div className="wrap page">
      <NightSky hide={["work"]} />
      <h1>Library</h1>
      <p className="lede">{description}</p>
      <Library
        items={posts.map((post) => ({
          slug: post.slug,
          topic: post.topic,
          type: post.type,
          row: <PostRow post={post} />,
        }))}
        topics={getActiveTopics().map(({ id, name }) => ({ id, name }))}
        types={types}
      />
    </div>
  )
}

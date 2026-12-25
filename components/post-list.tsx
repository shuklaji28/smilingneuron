import Link from "next/link"
import { formatDate, isHosted, postHref, type Post } from "@/lib/content"
import { postTypes } from "@/lib/taxonomy"

export function PostRow({ post, order }: { post: Post; order?: number }) {
  const href = postHref(post)
  const content = (
    <>
      <span className="row-lead">
        {order ?? <time dateTime={post.published}>{formatDate(post.published)}</time>}
      </span>
      <span className="row-main">
        <span className="row-title">{post.title}</span>
        <span className="row-description">{post.description}</span>
        <span className="row-meta">
          {postTypes[post.type]}
          {order !== undefined && `, ${formatDate(post.published)}`}
          {!isHosted(post) && <>. Opens on UselessAI.in ↗</>}
          {post.disclosure && <span className="row-note">{post.disclosure}</span>}
        </span>
      </span>
    </>
  )
  return isHosted(post) ? (
    <Link href={href} className="row">
      {content}
    </Link>
  ) : (
    <a href={href} className="row">
      {content}
    </a>
  )
}

export function PostList({ posts, ordered }: { posts: Post[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul"
  return (
    <List className="rows">
      {posts.map((post, i) => (
        <li key={post.slug}>
          <PostRow post={post} order={ordered ? i + 1 : undefined} />
        </li>
      ))}
    </List>
  )
}

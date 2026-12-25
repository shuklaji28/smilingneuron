import fs from "node:fs"
import path from "node:path"
import { parse } from "yaml"
import {
  postTypes,
  series,
  topics,
  type PostType,
  type SeriesId,
  type TopicId,
} from "./taxonomy"

const contentDir = path.join(process.cwd(), "content")

export type Post = {
  slug: string
  title: string
  description: string
  type: PostType
  topic: TopicId
  published: string
  updated?: string
  series?: SeriesId
  seriesOrder?: number
  tools: string[]
  originalUrl?: string
  disclosure?: string
  /** Empty while the full text still lives only at `originalUrl`. */
  body: string
}

const datePattern = /^\d{4}-\d{2}-\d{2}$/

function parsePost(file: string): Post {
  const raw = fs.readFileSync(path.join(contentDir, "posts", file), "utf-8")
  const fail = (message: string): never => {
    throw new Error(`content/posts/${file}: ${message}`)
  }

  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/)
  if (!match) return fail("missing frontmatter")
  const data = parse(match[1]) as Record<string, unknown>
  const body = match[2].trim()

  const optional = (key: string) => {
    const value = data[key]
    if (value === undefined || value === null) return undefined
    return typeof value === "string" && value.trim()
      ? value.trim()
      : fail(`"${key}" must be text`)
  }
  const required = (key: string) => optional(key) ?? fail(`"${key}" is required`)
  const date = (key: string, value: string) =>
    datePattern.test(value) && !Number.isNaN(Date.parse(value))
      ? value
      : fail(`"${key}" must be a date like 2026-01-31`)

  const type = required("type")
  if (!(type in postTypes)) fail(`unknown type "${type}"`)
  const topic = required("topic")
  if (!topics.some((t) => t.id === topic)) fail(`unknown topic "${topic}"`)
  const seriesId = optional("series")
  if (seriesId && !series.some((s) => s.id === seriesId))
    fail(`unknown series "${seriesId}"`)
  const seriesOrder = data.seriesOrder
  if (seriesId && typeof seriesOrder !== "number")
    fail(`"seriesOrder" must be a number when "series" is set`)
  const tools = data.tools ?? []
  if (!Array.isArray(tools) || tools.some((t) => typeof t !== "string"))
    fail(`"tools" must be a list of names`)
  const originalUrl = optional("originalUrl")
  if (originalUrl && !originalUrl.startsWith("https://"))
    fail(`"originalUrl" must start with https://`)
  if (!body && !originalUrl) fail("needs either article text or an originalUrl")
  const updated = optional("updated")

  return {
    slug: file.replace(/\.md$/, ""),
    title: required("title"),
    description: required("description"),
    type: type as PostType,
    topic: topic as TopicId,
    published: date("published", required("published")),
    updated: updated && date("updated", updated),
    series: seriesId as SeriesId | undefined,
    seriesOrder: seriesOrder as number | undefined,
    tools: tools as string[],
    originalUrl,
    disclosure: optional("disclosure"),
    body,
  }
}

let cached: Post[] | undefined

/** All posts, newest first. Files starting with "_" are ignored. */
export function getPosts(): Post[] {
  if (cached && process.env.NODE_ENV === "production") return cached
  cached = fs
    .readdirSync(path.join(contentDir, "posts"))
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(parsePost)
    .sort((a, b) => b.published.localeCompare(a.published))
  return cached
}

export const isHosted = (post: Post) => post.body !== ""

/** Where a reader should go: our page if we have the text, otherwise the original. */
export const postHref = (post: Post) =>
  isHosted(post) ? `/blog/${post.slug}` : post.originalUrl!

export const getHostedPosts = () => getPosts().filter(isHosted)

export const getHostedPost = (slug: string) =>
  getHostedPosts().find((post) => post.slug === slug)

export const getSeriesPosts = (id: SeriesId) =>
  getPosts()
    .filter((post) => post.series === id)
    .sort((a, b) => a.seriesOrder! - b.seriesOrder!)

export const getTopicPosts = (id: TopicId) =>
  getPosts().filter((post) => post.topic === id)

export const getActiveTopics = () =>
  topics.filter((topic) => getTopicPosts(topic.id).length > 0)

export const getActiveSeries = () =>
  series.filter((item) => getSeriesPosts(item.id).length > 0)

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const score = (other: Post) =>
    (post.series && other.series === post.series ? 2 : 0) +
    (other.topic === post.topic ? 1 : 0) +
    other.tools.filter((tool) => post.tools.includes(tool)).length
  return getPosts()
    .filter((other) => other.slug !== post.slug && score(other) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
}

/** Shown on /work-with-me: two for tool companies, two for data teams. */
const workExamples = [
  "ai-data-quality-rules-microsoft-fabric",
  "500-data-quality-rules-with-ai",
  "ai-data-trust-score",
  "why-text-to-sql-fails",
]

export const getWorkExamples = () =>
  workExamples.flatMap((slug) => getPosts().find((post) => post.slug === slug) ?? [])

export const readPage = (file: "pages/about" | "pages/work-with-me" | "projects/24-00-00") =>
  fs.readFileSync(path.join(contentDir, `${file}.md`), "utf-8").trim()

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })

import {
  getActiveSeries,
  getActiveTopics,
  getHostedPost,
  getHostedPosts,
  getPosts,
  getSeriesPosts,
  getTopicPosts,
  getWorkExamples,
  postHref,
  readPage,
  type Post,
} from "./content"
import { absoluteUrl, site } from "./site"
import { postTypes, topics } from "./taxonomy"

const postUrl = (post: Post) => {
  const href = postHref(post)
  return href.startsWith("/") ? absoluteUrl(href) : href
}

const line = (post: Post, marker = "-") =>
  `${marker} [${post.title}](${postUrl(post)}): ${post.description} (${postTypes[post.type]}, ${post.published})` +
  (post.disclosure ? ` ${post.disclosure}` : "")

const list = (posts: Post[]) => posts.map((post) => line(post)).join("\n")
const numbered = (posts: Post[]) =>
  posts.map((post, i) => line(post, `${i + 1}.`)).join("\n")

const linkIndex = (
  base: string,
  items: readonly { id: string; name: string; description: string }[],
) =>
  items
    .map((i) => `- [${i.name}](${absoluteUrl(`${base}/${i.id}`)}): ${i.description}`)
    .join("\n")

/** Links inside our content are root-relative, which means nothing once the file leaves the site. */
const absolutizeLinks = (markdown: string) =>
  markdown.replace(/\]\(\/(?!\/)/g, `](${site.url}/`)

const doc = (title: string, path: string, ...sections: string[]) =>
  [`# ${title}`, `Source: ${absoluteUrl(path)}`, ...sections].join("\n\n") + "\n"

function postDocument(post: Post) {
  const facts = [
    `By ${site.author.name}`,
    `Published ${post.published}`,
    post.updated && `Updated ${post.updated}`,
    `Topic: ${topics.find((t) => t.id === post.topic)!.name}`,
    post.tools.length > 0 && `Tools: ${post.tools.join(", ")}`,
    post.disclosure,
  ].filter(Boolean)
  return doc(
    post.title,
    `/blog/${post.slug}`,
    `> ${post.description}`,
    facts.map((fact) => `- ${fact}`).join("\n"),
    absolutizeLinks(post.body),
  )
}

type Page = { path: string; lastModified?: string; markdown: () => string }

/** Every public page, with its markdown version. Feeds the .md routes and the sitemap. */
export function getPages(): Page[] {
  return [
    {
      path: "/",
      markdown: () =>
        doc(
          site.name,
          "/",
          site.tagline,
          `## Series\n\n${linkIndex("/series", getActiveSeries())}`,
          `## Latest\n\n${list(getPosts().slice(0, 6))}`,
          `Everything: ${absoluteUrl("/blog")}`,
        ),
    },
    {
      path: "/blog",
      markdown: () => doc("Library", "/blog", list(getPosts())),
    },
    {
      path: "/series",
      markdown: () => doc("Series", "/series", linkIndex("/series", getActiveSeries())),
    },
    {
      path: "/about",
      markdown: () => doc("About", "/about", absolutizeLinks(readPage("pages/about"))),
    },
    {
      path: "/work-with-me",
      markdown: () =>
        doc(
          "Work with me",
          "/work-with-me",
          site.pitch,
          absolutizeLinks(readPage("pages/work-with-me")),
          `## Some of my work\n\n${list(getWorkExamples())}`,
          `## Contact\n\n- Email: ${site.author.email}\n- LinkedIn: ${site.author.linkedin}`,
        ),
    },
    {
      path: "/projects/24-00-00",
      markdown: () =>
        doc(
          "Project 24:00:00",
          "/projects/24-00-00",
          absolutizeLinks(readPage("projects/24-00-00")),
          `## Published so far\n\n${numbered(getSeriesPosts("project-24"))}`,
        ),
    },
    ...getActiveSeries().map((s) => ({
      path: `/series/${s.id}`,
      markdown: () =>
        doc(s.name, `/series/${s.id}`, s.description, numbered(getSeriesPosts(s.id))),
    })),
    ...getActiveTopics().map((t) => ({
      path: `/topics/${t.id}`,
      markdown: () =>
        doc(t.name, `/topics/${t.id}`, t.description, list(getTopicPosts(t.id))),
    })),
    ...getHostedPosts().map((post) => ({
      path: `/blog/${post.slug}`,
      lastModified: post.updated ?? post.published,
      markdown: () => postDocument(getHostedPost(post.slug)!),
    })),
  ]
}

export function llmsTxt() {
  return [
    `# ${site.name}`,
    `> ${site.tagline} Written by ${site.author.name}.`,
    "Every page is available as markdown: add `.md` to its address (`/index.md` for the homepage), or send `Accept: text/markdown`.",
    ...getActiveTopics().map((t) => `## ${t.name}\n\n${list(getTopicPosts(t.id))}`),
    `## Series\n\n${linkIndex("/series", getActiveSeries())}`,
    `## More\n\n- [About](${absoluteUrl("/about")})\n- [Work with me](${absoluteUrl("/work-with-me")}): ${site.pitch}\n- [Project 24:00:00](${absoluteUrl("/projects/24-00-00")})\n- [RSS](${absoluteUrl("/rss.xml")})`,
  ].join("\n\n") + "\n"
}

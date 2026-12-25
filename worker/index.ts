import { absoluteUrl, site } from "../lib/site"

type Env = { ASSETS: { fetch: typeof fetch } }

const worker = {
  async fetch(request: Request, env: Env) {
    const { hostname, pathname, origin, search } = new URL(request.url)
    if (hostname === `www.${new URL(site.url).hostname}`) {
      return Response.redirect(`${site.url}${pathname}${search}`, 301)
    }

    const isMarkdownFile = pathname.endsWith(".md")
    const isPage = !pathname.split("/").at(-1)!.includes(".")
    const prefersMarkdown =
      isPage && (request.headers.get("Accept") ?? "").includes("text/markdown")

    if (isMarkdownFile || prefersMarkdown) {
      const page = pathname.replace(/\.md$|\/$/, "") || "/index"
      const file = await env.ASSETS.fetch(new URL(`/md${page}.md`, origin))
      if (!file.ok) return new Response("Not found\n", { status: 404 })

      const response = new Response(file.body, file)
      response.headers.set("Content-Type", "text/markdown; charset=utf-8")
      response.headers.set("Vary", "Accept")
      response.headers.set(
        "Link",
        `<${absoluteUrl(page === "/index" ? "/" : page)}>; rel="canonical"`,
      )
      return response
    }

    const file = await env.ASSETS.fetch(request)
    if (!isPage) return file
    const response = new Response(file.body, file)
    response.headers.append("Vary", "Accept")
    return response
  },
}

export default worker

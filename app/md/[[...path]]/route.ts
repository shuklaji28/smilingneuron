import { getPages } from "@/lib/pages"
import { absoluteUrl } from "@/lib/site"

export const dynamic = "force-static"
export const dynamicParams = false

export const generateStaticParams = () =>
  getPages().map((page) => ({ path: page.path.split("/").filter(Boolean) }))

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const path = `/${((await params).path ?? []).join("/")}`
  const page = getPages().find((p) => p.path === path)
  if (!page) return new Response("Not found\n", { status: 404 })
  return new Response(page.markdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${absoluteUrl(path)}>; rel="canonical"`,
      Vary: "Accept",
    },
  })
}

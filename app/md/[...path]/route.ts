import { getPages } from "@/lib/pages"

export const dynamic = "force-static"
export const dynamicParams = false

/** Files are written to /md. The worker serves them at the page's own address plus `.md`. */
const fileFor = (path: string) => (path === "/" ? "index.md" : `${path.slice(1)}.md`)

export const generateStaticParams = () =>
  getPages().map((page) => ({ path: fileFor(page.path).split("/") }))

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const file = (await params).path.join("/")
  const page = getPages().find((p) => fileFor(p.path) === file)
  return page
    ? new Response(page.markdown())
    : new Response("Not found\n", { status: 404 })
}

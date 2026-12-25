import { Marked } from "marked"

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>|&[a-z0-9#]+;/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "")

/** Renders our own content files. Not for untrusted input: raw HTML passes through. */
export function renderMarkdown(markdown: string): string {
  const seen = new Map<string, number>()
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens)
        const base = slugify(html) || "section"
        const count = seen.get(base) ?? 0
        seen.set(base, count + 1)
        const id = count ? `${base}-${count + 1}` : base
        return `<h${depth} id="${id}">${html}</h${depth}>\n`
      },
    },
  })
  return marked.parse(markdown, { async: false })
}

# smilingneuron

I try AI tools, break a few, and write about what I learn. A Next.js site whose content is markdown files in this repo.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Add a post

1. Copy `content/posts/_template.md` to `content/posts/your-slug.md`. The file name becomes the address: `/blog/your-slug`.
2. Fill in the frontmatter and write the text below it. Start sections at `##`.
3. Run `npm run build`. It stops with the file name if a field is missing or wrong.

Topics, series and formats are listed in `lib/taxonomy.ts`. A topic or series appears on the site once it has a post.

### Bring over a post from Medium

Posts that contain only frontmatter link out to their `originalUrl`. To host one here, paste its text below the frontmatter. The site then gives it its own page and every listing links there instead.

Once that page is live on the permanent domain, point Medium at it: edit the story, open More settings, then Advanced settings, tick "This story was originally published elsewhere", enter the new address, save, and publish.

### Edit the other pages

The About and Work with me text is in `content/pages`. The pitch line and contact details are in `lib/site.ts`, and the line at the end of each post is `ask` in `lib/taxonomy.ts`.

### Disclosure

If a post was made with a company, set `disclosure`. The line appears on that post and wherever it is listed.

## For AI agents

Generated from the same content, so there is nothing to maintain:

- Markdown version of every page: add `.md` to the address, or send `Accept: text/markdown`
- `/llms.txt`, `/rss.xml`, `/sitemap.xml`, `/robots.txt`
- Article and breadcrumb structured data on every post

## Domain

Set `SITE_URL` (for example `https://example.com`) in the host's environment variables. Canonical links, the sitemap and feeds all use it. The default is `https://smilingneuron.vercel.app`.

## Visitor numbers

Page views use Vercel Web Analytics. Turn it on once under **Analytics** in the Vercel project, then deploy. It doesn't run locally.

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

## Hosting

The site is static files plus a small Cloudflare Worker (`worker/index.ts`) that serves the markdown versions. Settings are in `wrangler.jsonc`. Cloudflare builds with `npm run build` and deploys with `npx wrangler deploy` on every push to `main`.

`npm run dev` doesn't run the worker. Use `npm run preview` to check the markdown addresses locally.

## Domain

Set `url` in `lib/site.ts`. Canonical links, the sitemap and feeds all use it, and the worker sends `www` to it.

`vercel.json` only sends the old `smilingneuron.vercel.app` address to the new one. Delete it once the Vercel project is gone.

## Visitor numbers

Page views use Cloudflare Web Analytics, which sets no cookies. Paste the site's token into `analyticsToken` in `lib/site.ts`. The numbers are under **Web Analytics** in the Cloudflare dashboard.

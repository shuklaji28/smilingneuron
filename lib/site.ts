export const site = {
  name: "smilingneuron",
  // The public address, without a trailing slash. Canonicals, sitemap and feeds follow it.
  url: "https://smilingneuron.com",
  // From Cloudflare Web Analytics. It is public, not a secret. Empty turns tracking off.
  analyticsToken: "",
  tagline: "I try AI tools, break a few, and write about what I learn.",
  pitch:
    "I help AI and data companies explain what they build, and help teams get their data ready for AI.",
  author: {
    name: "Shresth Shukla",
    url: "https://shresthshukla.com",
    email: "thisisshresth@gmail.com",
    linkedin: "https://www.linkedin.com/in/shresthshuklaji",
  },
  uselessAi: "https://uselessai.in",
}

export const absoluteUrl = (path: string) =>
  path === "/" ? site.url : `${site.url}${path}`

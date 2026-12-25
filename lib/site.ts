export const site = {
  name: "smilingneuron",
  // Set SITE_URL once the permanent domain exists; canonicals, sitemap and feeds follow it.
  url: (process.env.SITE_URL ?? "https://smilingneuron.vercel.app").replace(/\/$/, ""),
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

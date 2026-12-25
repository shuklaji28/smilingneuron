export const topics = [
  {
    id: "data-quality",
    name: "Data quality and trust",
    description: "Can you trust your data enough to hand it to AI?",
    ask: "Stuck on this with your own data?",
  },
  {
    id: "text-to-sql",
    name: "Text-to-SQL and data agents",
    description: "Asking a database questions in plain English, and why it goes wrong so often.",
    ask: "Trying to get this working on your own database?",
  },
  {
    id: "agents",
    name: "AI agents and tools",
    description: "Agents and AI tools I've actually tried.",
    ask: "Building an agent, or have a tool you want tested?",
  },
  {
    id: "models",
    name: "Models and inference",
    description: "Which model to use, and how to make it run faster.",
    ask: "Trying to pick a model for your own project?",
  },
  {
    id: "notes",
    name: "Notes and opinions",
    description: "Random thoughts on where all this is going.",
    ask: "Working on something in AI?",
  },
] as const

export const series = [
  {
    id: "ai-data-quality",
    name: "AI data quality",
    description:
      "My posts on getting data ready for AI. The first four are the ideas, the rest are hands-on.",
  },
  {
    id: "project-24",
    name: "Project 24:00:00",
    description:
      "I'm trying to figure out why text-to-SQL keeps failing at real companies, and build something that works.",
  },
] as const

export const postTypes = {
  blog: "Blog",
  guide: "Guide",
  comparison: "Comparison",
} as const

export type TopicId = (typeof topics)[number]["id"]
export type SeriesId = (typeof series)[number]["id"]
export type PostType = keyof typeof postTypes

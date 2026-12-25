export const topics = [
  {
    id: "data-quality",
    name: "Data quality and trust",
    description: "Whether data is good enough for what AI is about to do with it.",
  },
  {
    id: "text-to-sql",
    name: "Text-to-SQL and data agents",
    description: "Asking databases questions in plain language, and why it breaks.",
  },
  {
    id: "agents",
    name: "AI agents and tools",
    description: "Agents and AI products, tested on real tasks.",
  },
  {
    id: "models",
    name: "Models and inference",
    description: "Choosing, running and speeding up models.",
  },
  {
    id: "notes",
    name: "Notes and opinions",
    description: "Shorter thoughts on where AI is heading.",
  },
] as const

export const series = [
  {
    id: "ai-data-quality",
    name: "AI data quality",
    description:
      "What makes data ready for AI, and how to check. The first four are frameworks. The rest are hands-on.",
  },
  {
    id: "project-24",
    name: "Project 24:00:00",
    description:
      "A long look at how text-to-SQL systems are built, why they fail, and what holds up in production.",
  },
] as const

export const postTypes = {
  essay: "Essay",
  guide: "Guide",
  comparison: "Comparison",
} as const

export type TopicId = (typeof topics)[number]["id"]
export type SeriesId = (typeof series)[number]["id"]
export type PostType = keyof typeof postTypes

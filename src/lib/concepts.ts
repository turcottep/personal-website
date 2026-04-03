export const concepts = [
  {
    slug: "editorial",
    title: "Editorial",
    label: "Founder memo / journal",
    description:
      "Paper-like layout, stronger narrative pacing, and calmer proof points.",
  },
  {
    slug: "lab",
    title: "Lab",
    label: "Technical systems",
    description:
      "Structured panels, telemetry-inspired sections, and a more engineered tone.",
  },
  {
    slug: "minimal",
    title: "Minimal",
    label: "Swiss / premium",
    description:
      "Sharper typography, stricter grids, and quieter surfaces with high contrast.",
  },
  {
    slug: "dark-lab",
    title: "Dark Lab",
    label: "Midnight systems",
    description:
      "A darker command-surface take with telemetry panels and restrained signal accents.",
  },
  {
    slug: "dark-editorial",
    title: "Dark Editorial",
    label: "Night magazine",
    description:
      "A dark, text-led direction with cinematic contrast and a more premium profile feel.",
  },
  {
    slug: "dark",
    title: "Dark",
    label: "Portfolio-first dark",
    description:
      "Clean dark theme with project covers, featured work, and real portfolio hierarchy.",
  },
] as const

export type ConceptSlug = (typeof concepts)[number]["slug"]

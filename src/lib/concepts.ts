export const concepts = [
  {
    slug: "editorial",
    title: "Editorial",
    label: "Founder memo / journal",
    description: "Paper-like layout, stronger narrative pacing, and calmer proof points.",
  },
  {
    slug: "lab",
    title: "Lab",
    label: "Technical systems",
    description: "Structured panels, telemetry-inspired sections, and a more engineered tone.",
  },
  {
    slug: "minimal",
    title: "Minimal",
    label: "Swiss / premium",
    description: "Sharper typography, stricter grids, and quieter surfaces with high contrast.",
  },
  {
    slug: "dark-lab",
    title: "Dark Lab",
    label: "Midnight systems",
    description: "A darker command-surface take with telemetry panels and restrained signal accents.",
  },
  {
    slug: "dark-editorial",
    title: "Dark Editorial",
    label: "Night magazine",
    description: "A dark, text-led direction with cinematic contrast and a more premium profile feel.",
  },
  {
    slug: "dark",
    title: "Dark",
    label: "Portfolio-first dark",
    description: "Clean dark theme with project covers, featured work, and real portfolio hierarchy.",
  },
  {
    slug: "terminal",
    title: "Terminal",
    label: "Engineer-refined CLI",
    description:
      "Monospace-forward design inspired by terminal interfaces. Modern spacing, structured data, technical character without gimmicks.",
  },
  {
    slug: "minimal-v2",
    title: "Minimal v2",
    label: "Swiss refined",
    description:
      "Fork of Minimal with real content, selective warmth, varied section rhythm, and stronger typographic hierarchy.",
  },
  {
    slug: "minimal-v3",
    title: "Minimal v3",
    label: "Clean portfolio",
    description: "Project-card grid, bold type, alternating white/gray sections, dark contact footer.",
  },
  {
    slug: "minimal-custom",
    title: "Minimal Custom",
    label: "Clean portfolio",
    description: "Project-card grid, bold type, alternating white/gray sections, dark contact footer.",
  },
  {
    slug: "signal",
    title: "Signal",
    label: "Product analytics",
    description:
      "A brighter, sharper direction with evidence-first layouts, dashboard cues, and stronger project covers.",
  },
  {
    slug: "research-studio",
    title: "Research Studio",
    label: "Case-study archive",
    description:
      "A diagram-first concept focused on annotated visuals, technical investigations, and slower pacing without editorial magazine styling.",
  },
  {
    slug: "dark-graphite",
    title: "Dark Graphite",
    label: "Premium dark product",
    description:
      "A darker direction with graphite surfaces, softer contrast, and a more mature product-engineering tone.",
  },
  {
    slug: "resume-plus",
    title: "Resume+",
    label: "Hiring-first layout",
    description:
      "A stricter, recruiter-first concept with no cards, tighter hierarchy, and a premium CV-like structure.",
  },
  {
    slug: "casefile",
    title: "Casefile",
    label: "Technical dossier",
    description:
      "A dossier-style concept with a sticky rail, numbered sections, annotated figures, and investigation pacing.",
  },
  {
    slug: "casefile-v2",
    title: "Casefile v2",
    label: "Dossier without rail",
    description:
      "A cleaner version of Casefile that keeps the centered investigation layout, removes the left rail, and uses Minimal-like typography.",
  },
  {
    slug: "casefile-v3",
    title: "Casefile v3",
    label: "Rebuilt dossier",
    description:
      "A reset of the Casefile idea with stronger project modules, calmer surfaces, and tighter visual composition.",
  },
  {
    slug: "noir-product",
    title: "Noir Product",
    label: "Cinematic dark",
    description:
      "A genuinely image-led dark concept with large project spotlights, quieter chrome, and stronger atmosphere.",
  },
] as const;

export type ConceptSlug = (typeof concepts)[number]["slug"];

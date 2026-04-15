const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL ??
  "http://localhost:3000"

const normalizedSiteUrl = siteUrl.startsWith("http")
  ? siteUrl
  : `https://${siteUrl}`

export const site = {
  name: "Philippe Turcotte",
  role: "AI Developer",
  url: normalizedSiteUrl,
  location: "Sherbrooke, QC",
  email: "philippe.turcotte3@usherbrooke.ca",
  phone: "+1 819 640 5828",
  github: "https://github.com/turcottep",
  linkedin: "https://www.linkedin.com/in/philippe-turcotte-734a3b159/",
  resume: "/resume-philippe-turcotte.pdf",
  availability: "Master's in AI, graduating May 2026",
  description:
    "I build AI-powered products, fast web applications, and performance-sensitive systems with a product mindset.",
} as const

export const highlights = [
  {
    value: "$300K",
    label: "net profit generated",
    detail: "From a Solana NFT arbitrage bot operating across $12M in trading volume.",
  },
  {
    value: "<100ms",
    label: "reaction speed",
    detail: "Achieved through globally distributed infrastructure, Redis, and low-level optimization.",
  },
  {
    value: "10,000+",
    label: "products synchronized",
    detail: "Automated supplier sync and fulfillment for a Shopify store with custom shipping logic.",
  },
  {
    value: "4.05 / 4.3",
    label: "M.Sc. GPA",
    detail: "Current master's degree in Artificial Intelligence at Universite de Sherbrooke.",
  },
] as const

export const strengths = [
  {
    title: "Product-minded execution",
    description:
      "I like taking ideas from rough concept to production-ready software with clear business value.",
  },
  {
    title: "Applied AI that ships",
    description:
      "My recent work focuses on turning LLMs, vision models, and automation pipelines into usable products.",
  },
  {
    title: "Performance under constraints",
    description:
      "I am comfortable optimizing latency, infrastructure, and system reliability when the margin for error is small.",
  },
] as const

export const experience = [
  {
    company: "Mecene.ai",
    role: "Co-founder / AI Developer",
    period: "January 2023 - Present",
    description:
      "Leading product and technical work for an AI video clipping platform, from model behavior to deployment architecture.",
  },
  {
    company: "Freelance",
    role: "Full-stack Developer / Shopify Integrator",
    period: "October 2024 - March 2025",
    description:
      "Delivered production software for local businesses, spanning custom web applications, ecommerce, automation, and systems integration.",
  },
  {
    company: "Comet.xyz",
    role: "Blockchain Developer",
    period: "January 2024 - December 2024",
    description:
      "Built low-latency trading infrastructure on Solana with strong emphasis on execution speed and operational reliability.",
  },
] as const

export const education = [
  {
    school: "Universite de Sherbrooke",
    degree: "Master's Degree in Artificial Intelligence",
    period: "2024 - May 2026",
    detail: "GPA: 4.05 / 4.3",
  },
  {
    school: "Universite de Sherbrooke",
    degree: "Bachelor's Degree in Robotics Engineering",
    period: "2018 - 2022",
    detail: "GPA: 4.02 / 4.3",
  },
] as const

export const skillGroups = [
  {
    title: "Frontend & product",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shopify", "GraphQL"],
  },
  {
    title: "Backend & data",
    items: ["Node.js", "Python", "Express", "PostgreSQL", "Supabase", "SQL"],
  },
  {
    title: "AI & systems",
    items: ["PyTorch", "OpenCV", "Whisper", "Docker", "Linux", "AWS", "GCP"],
  },
] as const

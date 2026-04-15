import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, Download, Mail } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { getProjectBySlug, projectSlugs } from "@/lib/projects"
import { site } from "@/lib/site-data"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {}
  }

  return {
    title: `${project.title} | ${site.name}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${site.name}`,
      description: project.summary,
      type: "article",
    },
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const Content = project.Content

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="animate-fade-up rounded-[2rem] border border-white/60 bg-white/78 p-6 shadow-[0_18px_55px_rgba(88,55,20,0.06)] backdrop-blur-xl sm:p-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-amber-900 transition-colors hover:text-amber-700"
        >
          <ArrowLeft className="size-4" />
          Back to selected work
        </Link>

        <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.26em] text-amber-800/75">
              {project.period}
            </p>
            <h1 className="mt-3 font-heading text-4xl tracking-tight text-foreground sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg font-semibold text-foreground/80">
              {project.role}
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              {project.summary}
            </p>
          </div>

          <Badge
            variant="outline"
            className="border-amber-900/15 bg-amber-50/80 text-amber-900"
          >
            {project.visibility}
          </Badge>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <Badge
              key={item}
              variant="secondary"
              className="rounded-full bg-stone-900/5 px-2.5 text-stone-700"
            >
              {item}
            </Badge>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {project.outcomes.map((outcome) => (
            <div
              key={outcome}
              className="rounded-[1.5rem] border border-amber-900/10 bg-amber-50/60 p-4"
            >
              <p className="text-sm leading-6 text-muted-foreground">{outcome}</p>
            </div>
          ))}
        </div>
      </div>

      <article className="animate-fade-up mt-8 rounded-[2rem] border border-white/60 bg-white/78 px-6 py-8 shadow-[0_18px_55px_rgba(88,55,20,0.06)] backdrop-blur-xl sm:px-10 sm:py-10">
        <Content />
      </article>

      <section className="animate-fade-up mt-8 rounded-[2rem] border border-amber-900/10 bg-[linear-gradient(135deg,rgba(146,64,14,0.96),rgba(120,53,15,0.9))] px-6 py-8 text-amber-50 shadow-[0_22px_60px_rgba(120,53,15,0.22)] sm:px-8">
        <p className="text-sm font-medium uppercase tracking-[0.26em] text-amber-100/80">
          Reach out
        </p>
        <h2 className="mt-3 font-heading text-3xl tracking-tight sm:text-4xl">
          Want more detail than I can share publicly?
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-amber-50/85">
          I can walk through the architecture, tradeoffs, and implementation
          details for private work in a conversation.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-amber-900 transition hover:bg-amber-50"
            href={`mailto:${site.email}`}
          >
            <Mail className="size-4" />
            Contact me
          </a>
          <a
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
            href={site.resume}
            target="_blank"
            rel="noreferrer"
          >
            <Download className="size-4" />
            Resume
          </a>
          <a
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
            href={site.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>
    </main>
  )
}

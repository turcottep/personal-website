import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { Badge } from "@/components/ui/badge"
import { projects } from "@/lib/projects"
import {
  education,
  experience,
  highlights,
  site,
  skillGroups,
  strengths,
} from "@/lib/site-data"

export default function DarkEditorialConceptPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#171310_0%,#110f0d_100%)] text-stone-100">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(217,119,6,0.12),_transparent_32%),radial-gradient(circle_at_85%_12%,_rgba(251,191,36,0.08),_transparent_20%)]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-30 rounded-[1.75rem] border border-white/10 bg-[rgba(23,19,16,0.82)] px-5 py-4 backdrop-blur-md sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-sm text-stone-400">
              <Link
                href="/concepts"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-stone-100"
              >
                <ArrowLeft className="size-4" />
                All concepts
              </Link>
              <span className="hidden text-stone-700 lg:inline">/</span>
              <Link href="/" className="font-medium transition-colors hover:text-stone-100">
                Current site
              </Link>
            </div>

            <ConceptSwitcher
              current="dark-editorial"
              prefixClassName="text-stone-500"
              itemClassName="border-white/10 bg-transparent"
              activeClassName="border-amber-300/25 bg-amber-200/90 text-stone-950"
              inactiveClassName="text-stone-300 hover:border-white/20 hover:text-stone-100"
            />
          </div>
        </header>

        <section className="grid gap-10 border-b border-white/10 py-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-14 lg:py-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/65">
              Dark editorial / night profile
            </p>
            <h1 className="mt-6 max-w-4xl font-heading text-6xl leading-[0.9] tracking-[-0.04em] text-stone-50 sm:text-7xl lg:text-[5.5rem]">
              A darker, more cinematic portfolio built around contrast,
              pacing, and narrative trust.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300 sm:text-xl">
              This version keeps the editorial structure but shifts it into a
              late-night print mood: quieter surfaces, warmer highlights, and a
              stronger sense of authorship.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                className="inline-flex h-11 items-center gap-2 rounded-full border border-amber-200/25 bg-amber-200 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-100"
                href={site.resume}
                target="_blank"
                rel="noreferrer"
              >
                <Download className="size-4" />
                Resume
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 px-5 text-sm font-semibold text-stone-100 transition-colors hover:bg-white/[0.05]"
                href={`mailto:${site.email}`}
              >
                <Mail className="size-4" />
                Email me
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-amber-100/80 transition-colors hover:text-amber-100"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="space-y-6 border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/65">
                Masthead
              </p>
              <div className="mt-4 space-y-3 text-sm text-stone-300">
                <p className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-amber-200/75" />
                  {site.location}
                </p>
                <p className="inline-flex items-center gap-2">
                  <Mail className="size-4 text-amber-200/75" />
                  {site.email}
                </p>
                <p className="inline-flex items-center gap-2">
                  <Phone className="size-4 text-amber-200/75" />
                  {site.phone}
                </p>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/65">
                Availability
              </p>
              <p className="mt-3 max-w-sm text-base leading-7 text-stone-300">
                {site.availability}
              </p>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/65">
                Positioning
              </p>
              <p className="mt-3 max-w-sm text-base leading-7 text-stone-300">
                {site.description}
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 border-b border-white/10 py-10 md:grid-cols-3">
          {strengths.map((strength) => (
            <div key={strength.title} className="border-t border-white/10 pt-4">
              <p className="font-heading text-2xl tracking-tight text-stone-50">
                {strength.title}
              </p>
              <p className="mt-3 text-sm leading-7 text-stone-300">
                {strength.description}
              </p>
            </div>
          ))}
        </section>

        <section className="grid gap-4 border-b border-white/10 py-10 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((highlight) => (
            <div key={highlight.label} className="border-t border-white/10 pt-4">
              <p className="font-mono text-4xl tracking-[-0.04em] text-stone-50">
                {highlight.value}
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.24em] text-amber-200/65">
                {highlight.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-stone-300">
                {highlight.detail}
              </p>
            </div>
          ))}
        </section>

        <section className="py-14">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/65">
              Feature stories
            </p>
            <h2 className="mt-4 font-heading text-5xl tracking-tight text-stone-50">
              Projects staged like long-form features instead of tiles.
            </h2>
          </div>

          <div className="mt-10 space-y-10">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)]"
              >
                <div className="space-y-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber-200/65">
                      {project.period}
                    </p>
                    <p className="mt-2 text-sm font-medium text-stone-300">
                      {project.role}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="rounded-full border-white/10 bg-transparent text-stone-300"
                  >
                    {project.visibility}
                  </Badge>
                </div>

                <div>
                  <h3 className="font-heading text-4xl tracking-tight text-stone-50">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-amber-100"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-stone-300">
                    {project.summary}
                  </p>
                  <ul className="mt-5 grid gap-3 md:grid-cols-3">
                    {project.outcomes.map((outcome) => (
                      <li key={outcome} className="border-l border-white/12 pl-4 text-sm leading-7 text-stone-300">
                        {outcome}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-100/85 transition-colors hover:text-amber-100"
                  >
                    Read case study
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 border-t border-white/10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/65">
              Selected appointments
            </p>
            <div className="mt-6 space-y-6">
              {experience.map((item) => (
                <div key={`${item.company}-${item.role}`} className="border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-xl font-semibold text-stone-50">{item.role}</h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-200/65">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-1 text-sm font-medium text-stone-300">
                    {item.company}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/65">
                Education
              </p>
              <div className="mt-5 space-y-5">
                {education.map((item) => (
                  <div key={`${item.school}-${item.degree}`} className="border-t border-white/10 pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-200/65">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-stone-50">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-stone-300">{item.school}</p>
                    <p className="mt-2 text-sm text-stone-400">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/65">
                Working set
              </p>
              <div className="mt-4 space-y-4">
                {skillGroups.map((group) => (
                  <div key={group.title} className="border-t border-white/10 pt-4">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-200">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-stone-300">
                      {group.items.join(" / ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/65">
            Closing note
          </p>
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.6fr)]">
            <div>
              <h2 className="max-w-3xl font-heading text-5xl tracking-tight text-stone-50">
                The same story, but with more atmosphere, contrast, and focus.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-stone-300">
                This is the most premium and profile-driven of the concepts,
                aimed at feeling deliberate rather than flashy.
              </p>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <a href={`mailto:${site.email}`} className="block text-sm font-medium text-stone-100 transition-colors hover:text-amber-100">
                {site.email}
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="block text-sm font-medium text-stone-100 transition-colors hover:text-amber-100">
                LinkedIn
              </a>
              <a href={site.resume} target="_blank" rel="noreferrer" className="block text-sm font-medium text-stone-100 transition-colors hover:text-amber-100">
                Resume
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

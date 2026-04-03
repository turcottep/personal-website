import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react"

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

export default function EditorialConceptPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fbf8f0_0%,#f6f0e4_100%)] text-stone-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-30 rounded-[1.75rem] border border-stone-900/10 bg-[rgba(251,248,240,0.9)] px-5 py-4 backdrop-blur-lg sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-sm text-stone-600">
              <Link
                href="/concepts"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-stone-950"
              >
                <ArrowLeft className="size-4" />
                All concepts
              </Link>
              <span className="hidden text-stone-300 lg:inline">/</span>
              <Link href="/" className="font-medium transition-colors hover:text-stone-950">
                Current site
              </Link>
            </div>

            <ConceptSwitcher
              current="editorial"
              prefixClassName="text-stone-400"
              itemClassName="border-stone-900/12 bg-transparent"
              activeClassName="bg-stone-900 text-stone-50 border-stone-900"
              inactiveClassName="text-stone-600 hover:text-stone-950 hover:border-stone-900/25"
            />
          </div>
        </header>

        <section className="grid gap-10 border-b border-stone-900/10 py-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-14 lg:py-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone-500">
              Editorial concept / founder memo
            </p>
            <h1 className="mt-6 max-w-4xl font-heading text-6xl leading-[0.9] tracking-[-0.04em] text-stone-950 sm:text-7xl lg:text-[5.5rem]">
              Building useful software where product sense and technical depth
              have to coexist.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700 sm:text-xl">
              I am finishing a master&apos;s degree in Artificial Intelligence
              while shipping software across applied AI, automation, and
              performance-sensitive systems. This version frames the work like a
              calm, high-trust profile rather than a startup landing page.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                className="inline-flex h-11 items-center gap-2 rounded-full border border-stone-900 bg-stone-900 px-5 text-sm font-semibold text-stone-50 transition-colors hover:bg-stone-800"
                href={site.resume}
                target="_blank"
                rel="noreferrer"
              >
                <Download className="size-4" />
                Resume
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 rounded-full border border-stone-900/15 px-5 text-sm font-semibold text-stone-900 transition-colors hover:border-stone-900/25 hover:bg-white/70"
                href={`mailto:${site.email}`}
              >
                <Mail className="size-4" />
                Email me
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-stone-700 transition-colors hover:text-stone-950"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="space-y-6 border-t border-stone-900/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone-500">
                Masthead
              </p>
              <div className="mt-4 space-y-3 text-sm text-stone-700">
                <p className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-stone-500" />
                  {site.location}
                </p>
                <p className="inline-flex items-center gap-2">
                  <Mail className="size-4 text-stone-500" />
                  {site.email}
                </p>
                <p className="inline-flex items-center gap-2">
                  <Phone className="size-4 text-stone-500" />
                  {site.phone}
                </p>
              </div>
            </div>

            <div className="border-t border-stone-900/10 pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone-500">
                Availability
              </p>
              <p className="mt-3 max-w-sm text-base leading-7 text-stone-700">
                {site.availability}
              </p>
            </div>

            <div className="border-t border-stone-900/10 pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone-500">
                Positioning
              </p>
              <p className="mt-3 max-w-sm text-base leading-7 text-stone-700">
                {site.description}
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 border-b border-stone-900/10 py-10 md:grid-cols-3">
          {strengths.map((strength) => (
            <div key={strength.title} className="border-t border-stone-900/10 pt-4">
              <p className="font-heading text-2xl tracking-tight text-stone-950">
                {strength.title}
              </p>
              <p className="mt-3 text-sm leading-7 text-stone-700">
                {strength.description}
              </p>
            </div>
          ))}
        </section>

        <section className="grid gap-4 border-b border-stone-900/10 py-10 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((highlight) => (
            <div key={highlight.label} className="border-t border-stone-900/10 pt-4">
              <p className="font-mono text-4xl tracking-[-0.04em] text-stone-950">
                {highlight.value}
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.24em] text-stone-500">
                {highlight.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-stone-700">
                {highlight.detail}
              </p>
            </div>
          ))}
        </section>

        <section className="py-14">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone-500">
              Feature stories
            </p>
            <h2 className="mt-4 font-heading text-5xl tracking-tight text-stone-950">
              Selected work, framed like case studies instead of cards.
            </h2>
          </div>

          <div className="mt-10 space-y-10">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="grid gap-6 border-t border-stone-900/10 pt-8 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)]"
              >
                <div className="space-y-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-stone-500">
                      {project.period}
                    </p>
                    <p className="mt-2 text-sm font-medium text-stone-700">
                      {project.role}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="rounded-full border-stone-900/12 bg-transparent text-stone-700"
                  >
                    {project.visibility}
                  </Badge>
                </div>

                <div>
                  <h3 className="font-heading text-4xl tracking-tight text-stone-950">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-stone-700"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-8 text-stone-700">
                    {project.summary}
                  </p>
                  <ul className="mt-5 grid gap-3 md:grid-cols-3">
                    {project.outcomes.map((outcome) => (
                      <li key={outcome} className="border-l border-stone-900/12 pl-4 text-sm leading-7 text-stone-700">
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
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-stone-950 transition-colors hover:text-stone-700"
                  >
                    Read case study
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 border-t border-stone-900/10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone-500">
              Selected appointments
            </p>
            <div className="mt-6 space-y-6">
              {experience.map((item) => (
                <div key={`${item.company}-${item.role}`} className="border-t border-stone-900/10 pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-xl font-semibold text-stone-950">{item.role}</h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone-500">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-1 text-sm font-medium text-stone-700">
                    {item.company}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-700">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone-500">
                Education
              </p>
              <div className="mt-5 space-y-5">
                {education.map((item) => (
                  <div key={`${item.school}-${item.degree}`} className="border-t border-stone-900/10 pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone-500">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-stone-950">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-stone-700">{item.school}</p>
                    <p className="mt-2 text-sm text-stone-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone-500">
                Working set
              </p>
              <div className="mt-4 space-y-4">
                {skillGroups.map((group) => (
                  <div key={group.title} className="border-t border-stone-900/10 pt-4">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-800">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-stone-600">
                      {group.items.join(" / ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-stone-900/10 py-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-stone-500">
            Closing note
          </p>
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.6fr)]">
            <div>
              <h2 className="max-w-3xl font-heading text-5xl tracking-tight text-stone-950">
                If you need someone who can move between product, AI, and
                backend systems, let&apos;s talk.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-stone-700">
                Same content, different presentation: this direction leans into
                trust, pacing, and narrative structure.
              </p>
            </div>

            <div className="space-y-3 border-t border-stone-900/10 pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <a href={`mailto:${site.email}`} className="block text-sm font-medium text-stone-950 transition-colors hover:text-stone-700">
                {site.email}
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="block text-sm font-medium text-stone-950 transition-colors hover:text-stone-700">
                LinkedIn
              </a>
              <a href={site.resume} target="_blank" rel="noreferrer" className="block text-sm font-medium text-stone-950 transition-colors hover:text-stone-700">
                Resume
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

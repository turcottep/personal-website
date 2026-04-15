import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Download, Mail } from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { projects } from "@/lib/projects"
import {
  education,
  experience,
  site,
  skillGroups,
} from "@/lib/site-data"

export default function MinimalV3ConceptPage() {
  return (
    <>
      <style>{`html, body { background: #f7f7f4 !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-[#f7f7f4] text-zinc-950">
        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
          {/* ── Header ─────────────────────────────────────── */}
          <header className="sticky top-0 z-30 border-b border-zinc-900/10 bg-[rgba(247,247,244,0.92)] py-4 backdrop-blur">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600">
                <Link
                  href="/concepts"
                  className="inline-flex items-center gap-2 font-medium transition-colors hover:text-zinc-950"
                >
                  <ArrowLeft className="size-4" />
                  All concepts
                </Link>
                <span className="hidden text-zinc-300 lg:inline">/</span>
                <Link href="/" className="font-medium transition-colors hover:text-zinc-950">
                  Current site
                </Link>
              </div>

              <ConceptSwitcher
                current="minimal-v3"
                prefixClassName="text-zinc-400"
                itemClassName="rounded-none border-zinc-900/10 bg-transparent"
                activeClassName="border-zinc-950 bg-zinc-950 text-white"
                inactiveClassName="text-zinc-700 hover:border-zinc-900/25 hover:text-zinc-950"
              />
            </div>
          </header>

          {/* ── Hero ───────────────────────────────────────── */}
          <section className="grid gap-10 border-b border-zinc-900/10 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                {site.role}
              </p>
              <h1 className="mt-6 max-w-5xl text-6xl font-semibold leading-[0.92] tracking-[-0.06em] text-zinc-950 sm:text-7xl lg:text-[5.8rem]">
                {site.name}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">
                {site.description}
              </p>
            </div>

            <div className="grid gap-6 border-t border-zinc-900/10 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  Location
                </p>
                <p className="mt-2 text-base font-medium text-zinc-950">{site.location}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                  Availability
                </p>
                <p className="mt-2 text-base font-medium text-zinc-950">
                  {site.availability}
                </p>
              </div>
            </div>
          </section>

          {/* ── CTA bar ────────────────────────────────────── */}
          <section className="flex flex-wrap items-center gap-4 border-b border-zinc-900/10 py-6">
            <a
              className="inline-flex h-11 items-center gap-2 border border-zinc-950 bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800"
              href={site.resume}
              target="_blank"
              rel="noreferrer"
            >
              <Download className="size-4" />
              Resume
            </a>
            <a
              className="inline-flex h-11 items-center gap-2 border border-zinc-900/12 px-5 text-sm font-semibold text-zinc-950 transition hover:bg-white"
              href={`mailto:${site.email}`}
            >
              <Mail className="size-4" />
              Email
            </a>
            <a
              className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-zinc-700 transition hover:text-zinc-950"
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <ArrowUpRight className="size-4" />
            </a>
          </section>

          {/* ── Projects — 4/8 grid, flat list, more room ──── */}
          <section className="py-16">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                  Selected projects
                </p>
                <h2 className="mt-4 max-w-sm text-4xl font-semibold tracking-[-0.04em] text-zinc-950 sm:text-5xl">
                  Recent work
                </h2>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-zinc-900/10 border-y border-zinc-900/10">
                  {projects.map((project) => (
                    <article
                      key={project.slug}
                      className="grid gap-5 py-10 lg:grid-cols-[minmax(0,0.32fr)_minmax(0,1fr)]"
                    >
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                          {project.period}
                        </p>
                        <p className="mt-2 text-sm font-medium text-zinc-700">
                          {project.role}
                        </p>
                        <p className="mt-1 text-sm text-zinc-500">{project.visibility}</p>
                      </div>

                      <div>
                        <h3 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-950">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="transition-colors hover:text-zinc-700"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-zinc-700">
                          {project.summary}
                        </p>
                        <ul className="mt-5 space-y-2">
                          {project.outcomes.map((outcome) => (
                            <li key={outcome} className="border-l-2 border-zinc-300 pl-4 text-sm leading-7 text-zinc-700">
                              {outcome}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                          {project.stack.map((item) => (
                            <span
                              key={item}
                              className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── Experience ──────────────────────────────────── */}
          <section className="grid gap-8 border-t border-zinc-900/10 py-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                Experience
              </p>
              <div className="mt-6 space-y-5">
                {experience.map((item) => (
                  <div key={`${item.company}-${item.role}`} className="border-t border-zinc-900/10 pt-4 first:border-t-0 first:pt-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="text-lg font-semibold text-zinc-950">{item.role}</h3>
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                        {item.period}
                      </p>
                    </div>
                    <p className="mt-1 text-sm font-medium text-zinc-700">{item.company}</p>
                    <p className="mt-3 text-sm leading-7 text-zinc-700">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-8 lg:col-span-7 lg:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                  Education
                </p>
                <div className="mt-6 space-y-5">
                  {education.map((item) => (
                    <div key={`${item.school}-${item.degree}`} className="border-t border-zinc-900/10 pt-4 first:border-t-0 first:pt-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                        {item.period}
                      </p>
                      <h3 className="mt-2 text-base font-semibold text-zinc-950">
                        {item.degree}
                      </h3>
                      <p className="text-sm text-zinc-700">{item.school}</p>
                      <p className="mt-2 text-sm text-zinc-600">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                  Skills
                </p>
                <div className="mt-6 space-y-5">
                  {skillGroups.map((group) => (
                    <div key={group.title} className="border-t border-zinc-900/10 pt-4 first:border-t-0 first:pt-0">
                      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-800">
                        {group.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-zinc-700">
                        {group.items.join(" / ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── Contact ────────────────────────────────────── */}
          <section className="grid gap-8 border-t border-zinc-900/10 py-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                Contact
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-zinc-950 sm:text-5xl">
                Let&apos;s work together.
              </h2>
            </div>

            <div className="space-y-3 lg:col-span-4">
              <a href={`mailto:${site.email}`} className="block border-b border-zinc-900/10 pb-3 text-sm font-medium text-zinc-950 transition-colors hover:text-zinc-700">
                {site.email}
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="block border-b border-zinc-900/10 pb-3 text-sm font-medium text-zinc-950 transition-colors hover:text-zinc-700">
                LinkedIn
              </a>
              <a href={site.resume} target="_blank" rel="noreferrer" className="block border-b border-zinc-900/10 pb-3 text-sm font-medium text-zinc-950 transition-colors hover:text-zinc-700">
                Resume PDF
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

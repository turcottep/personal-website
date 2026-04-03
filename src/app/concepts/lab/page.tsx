import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Phone,
  Workflow,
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

export default function LabConceptPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#eef4f6] text-slate-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px),radial-gradient(circle_at_top_right,rgba(6,182,212,0.14),transparent_30%),radial-gradient(circle_at_20%_15%,rgba(132,204,22,0.12),transparent_20%)] bg-[size:28px_28px,28px_28px,auto,auto]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-30 rounded-[1.5rem] border border-slate-900/10 bg-[rgba(238,244,246,0.88)] px-5 py-4 backdrop-blur-lg sm:px-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <Link
                href="/concepts"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-slate-950"
              >
                <ArrowLeft className="size-4" />
                All concepts
              </Link>
              <span className="hidden text-slate-300 lg:inline">/</span>
              <Link href="/" className="font-medium transition-colors hover:text-slate-950">
                Current site
              </Link>
            </div>

            <ConceptSwitcher
              current="lab"
              prefixClassName="text-slate-400"
              itemClassName="rounded-md border-slate-900/12 bg-white/50"
              activeClassName="border-cyan-500/40 bg-cyan-500 text-white"
              inactiveClassName="text-slate-700 hover:border-slate-900/20 hover:bg-white"
            />
          </div>
        </header>

        <section className="grid gap-6 py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(22rem,0.7fr)] lg:py-16">
          <div className="rounded-[2rem] border border-slate-900/12 bg-[rgba(255,255,255,0.72)] p-6 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur sm:p-8">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-slate-500">
              <Workflow className="size-4" />
              Technical systems concept
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.92] tracking-[-0.05em] text-slate-950 sm:text-6xl lg:text-7xl">
              AI, automation, and backend systems presented like a live
              operating surface.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
              This direction turns the portfolio into a more instrumented,
              systems-oriented interface: same content, but framed as measured
              capability instead of warm editorial narrative.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-900/10 bg-slate-950 px-4 py-4 text-slate-50">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-300">
                  Status
                </p>
                <p className="mt-2 text-sm font-medium">{site.availability}</p>
              </div>
              <div className="rounded-2xl border border-slate-900/10 bg-white/75 px-4 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                  Base
                </p>
                <p className="mt-2 text-sm font-medium text-slate-900">
                  {site.location}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-900/10 bg-white/75 px-4 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                  Focus
                </p>
                <p className="mt-2 text-sm font-medium text-slate-900">
                  Product + systems + applied AI
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500 px-5 text-sm font-semibold text-white transition hover:bg-cyan-600"
                href={site.resume}
                target="_blank"
                rel="noreferrer"
              >
                <Download className="size-4" />
                Resume
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-900/12 bg-white/75 px-5 text-sm font-semibold text-slate-900 transition hover:bg-white"
                href={`mailto:${site.email}`}
              >
                <Mail className="size-4" />
                Open channel
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-900/12 bg-transparent px-5 text-sm font-semibold text-slate-700 transition hover:border-slate-900/25 hover:text-slate-950"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            {strengths.map((strength, index) => (
              <div
                key={strength.title}
                className="rounded-[1.5rem] border border-slate-900/12 bg-[rgba(255,255,255,0.74)] p-5 shadow-[0_18px_50px_rgba(15,23,42,0.05)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                    Module 0{index + 1}
                  </p>
                  <span className="size-2 rounded-full bg-lime-500" />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-slate-950">
                  {strength.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {strength.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((highlight) => (
            <div
              key={highlight.label}
              className="rounded-[1.5rem] border border-slate-900/12 bg-[rgba(255,255,255,0.75)] p-5 shadow-[0_18px_44px_rgba(15,23,42,0.05)]"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                Telemetry
              </p>
              <p className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-slate-950">
                {highlight.value}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
                {highlight.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                {highlight.detail}
              </p>
            </div>
          ))}
        </section>

        <section className="py-14">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
              Subsystems / case files
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-5xl">
              Project modules organized around constraints, output, and signal.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 xl:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="rounded-[1.75rem] border border-slate-900/12 bg-[rgba(255,255,255,0.76)] p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-900/10 pb-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                      {project.period}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-cyan-700"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm font-medium text-slate-700">
                      {project.role}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="rounded-md border-slate-900/12 bg-slate-950/4 text-slate-700"
                  >
                    {project.visibility}
                  </Badge>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-700">
                  {project.summary}
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {project.outcomes.map((outcome) => (
                    <div
                      key={outcome}
                      className="rounded-xl border border-slate-900/10 bg-slate-950/[0.025] px-4 py-3 text-sm leading-6 text-slate-700"
                    >
                      {outcome}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-900/10 bg-white/70 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-950 transition-colors hover:text-cyan-700"
                >
                  Inspect case study
                  <ArrowUpRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <div className="rounded-[1.75rem] border border-slate-900/12 bg-[rgba(255,255,255,0.76)] p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
              Deployment log
            </p>
            <div className="mt-6 space-y-4">
              {experience.map((item) => (
                <div key={`${item.company}-${item.role}`} className="rounded-xl border border-slate-900/10 bg-slate-950/[0.025] p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold text-slate-950">{item.role}</h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {item.company}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[1.75rem] border border-slate-900/12 bg-[rgba(255,255,255,0.76)] p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
                Training
              </p>
              <div className="mt-5 space-y-4">
                {education.map((item) => (
                  <div key={`${item.school}-${item.degree}`} className="border-t border-slate-900/10 pt-4 first:border-t-0 first:pt-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-slate-950">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-slate-700">{item.school}</p>
                    <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-slate-900/12 bg-[rgba(255,255,255,0.76)] p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
                Toolchain
              </p>
              <div className="mt-5 space-y-4">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-800">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-700">
                      {group.items.join(" / ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-[1.75rem] border border-slate-900/12 bg-slate-950 px-6 py-8 text-slate-50 shadow-[0_24px_80px_rgba(15,23,42,0.18)] sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.7fr)]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-400">
                Open channels
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Ready for teams that care about execution speed, reliability,
                and useful product outcomes.
              </h2>
            </div>

            <div className="space-y-3">
              <a href={`mailto:${site.email}`} className="flex items-center justify-between rounded-xl border border-white/12 bg-white/6 px-4 py-3 text-sm font-medium transition hover:bg-white/10">
                <span className="inline-flex items-center gap-2">
                  <Mail className="size-4" />
                  {site.email}
                </span>
                <ArrowUpRight className="size-4" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-white/12 bg-white/6 px-4 py-3 text-sm font-medium transition hover:bg-white/10">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4" />
                  LinkedIn
                </span>
                <ArrowUpRight className="size-4" />
              </a>
              <a href={site.resume} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-white/12 bg-white/6 px-4 py-3 text-sm font-medium transition hover:bg-white/10">
                <span className="inline-flex items-center gap-2">
                  <Phone className="size-4" />
                  Resume PDF
                </span>
                <Download className="size-4" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

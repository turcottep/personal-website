import Link from "next/link"
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Radio,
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

export default function DarkLabConceptPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px),radial-gradient(circle_at_top_right,rgba(6,182,212,0.16),transparent_26%),radial-gradient(circle_at_18%_10%,rgba(132,204,22,0.12),transparent_18%),linear-gradient(180deg,rgba(15,23,42,0.98),rgba(2,6,23,1))] bg-[size:30px_30px,30px_30px,auto,auto,auto]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-30 rounded-[1.35rem] border border-white/10 bg-slate-950/70 px-5 py-4 backdrop-blur-md sm:px-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <Link
                href="/concepts"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-slate-100"
              >
                <ArrowLeft className="size-4" />
                All concepts
              </Link>
              <span className="hidden text-slate-700 lg:inline">/</span>
              <Link href="/" className="font-medium transition-colors hover:text-slate-100">
                Current site
              </Link>
            </div>

            <ConceptSwitcher
              current="dark-lab"
              prefixClassName="text-slate-500"
              itemClassName="rounded-md border-white/10 bg-white/[0.03]"
              activeClassName="border-cyan-400/40 bg-cyan-500 text-slate-950"
              inactiveClassName="text-slate-300 hover:border-white/20 hover:bg-white/[0.05]"
            />
          </div>
        </header>

        <section className="grid gap-6 py-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(22rem,0.65fr)] lg:py-16">
          <div className="rounded-[1.8rem] border border-white/10 bg-white/[0.035] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_28px_100px_rgba(2,6,23,0.45)] backdrop-blur-sm sm:p-8">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-slate-400">
              <Radio className="size-4 text-cyan-300" />
              Dark lab / midnight runtime
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.92] tracking-[-0.05em] text-slate-50 sm:text-6xl lg:text-7xl">
              A darker command-surface for AI products, automation, and backend
              systems.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Same portfolio data, but reframed as an operating environment:
              stronger panels, tighter metadata, and signal-driven emphasis.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-4 ring-1 ring-inset ring-cyan-400/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-200/80">
                  Role
                </p>
                <p className="mt-2 text-sm font-medium text-slate-50">{site.role}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 ring-1 ring-inset ring-white/6">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                  Base
                </p>
                <p className="mt-2 text-sm font-medium text-slate-100">{site.location}</p>
              </div>
              <div className="rounded-2xl border border-lime-400/20 bg-lime-500/10 px-4 py-4 ring-1 ring-inset ring-lime-400/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-lime-200/80">
                  Status
                </p>
                <p className="mt-2 text-sm font-medium text-slate-50">
                  Open to roles
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500 px-5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                href={site.resume}
                target="_blank"
                rel="noreferrer"
              >
                <Download className="size-4" />
                Resume
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 text-sm font-semibold text-slate-100 transition hover:bg-white/[0.08]"
                href={`mailto:${site.email}`}
              >
                <Mail className="size-4" />
                Open channel
              </a>
              <a
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 px-5 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:text-slate-50"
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
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                  Live status
                </p>
                <span className="inline-flex items-center gap-2 text-xs text-lime-300">
                  <span className="size-2 rounded-full bg-lime-400 shadow-[0_0_12px_rgba(132,204,22,0.8)]" />
                  READY
                </span>
              </div>
              <div className="mt-5 space-y-3 text-sm text-slate-300">
                <p className="inline-flex items-center gap-2">
                  <MapPin className="size-4 text-cyan-300" />
                  {site.location}
                </p>
                <p className="inline-flex items-center gap-2">
                  <Mail className="size-4 text-cyan-300" />
                  {site.email}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
                  {site.availability}
                </p>
              </div>
            </div>

            {strengths.map((strength, index) => (
              <div
                key={strength.title}
                className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                    Module 0{index + 1}
                  </p>
                  <Activity className="size-4 text-cyan-300" />
                </div>
                <h2 className="mt-4 text-xl font-semibold text-slate-50">
                  {strength.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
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
              className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                  Telemetry
                </p>
                <span className="size-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
              </div>
              <p className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-slate-50">
                {highlight.value}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
                {highlight.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {highlight.detail}
              </p>
            </div>
          ))}
        </section>

        <section className="py-14">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
              Case files
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-slate-50 sm:text-5xl">
              Projects laid out like subsystems with visible signal, outputs, and
              constraints.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 xl:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="rounded-[1.6rem] border border-white/10 bg-white/[0.035] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_60px_rgba(2,6,23,0.3)] transition hover:-translate-y-1 hover:border-cyan-400/20"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-slate-500">
                      {project.period}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-50">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-cyan-300"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm font-medium text-slate-300">
                      {project.role}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="rounded-md border-white/10 bg-white/[0.03] text-slate-300"
                  >
                    {project.visibility}
                  </Badge>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {project.outcomes.map((outcome) => (
                    <div
                      key={outcome}
                      className="rounded-xl border border-white/8 bg-slate-900/60 px-4 py-3 text-sm leading-6 text-slate-300"
                    >
                      {outcome}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-50 transition-colors hover:text-cyan-300"
                >
                  Inspect case study
                  <ArrowUpRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.035] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
              Deployment log
            </p>
            <div className="mt-6 space-y-4">
              {experience.map((item) => (
                <div key={`${item.company}-${item.role}`} className="rounded-xl border border-white/8 bg-slate-900/55 p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold text-slate-50">{item.role}</h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
                      {item.period}
                    </p>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-300">
                    {item.company}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.035] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
                Training
              </p>
              <div className="mt-5 space-y-4">
                {education.map((item) => (
                  <div key={`${item.school}-${item.degree}`} className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-slate-50">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-slate-300">{item.school}</p>
                    <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.035] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
                Toolchain
              </p>
              <div className="mt-5 space-y-4">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {group.items.join(" / ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-cyan-500/8 via-slate-950 to-lime-500/8 px-6 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_28px_100px_rgba(2,6,23,0.35)] sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.7fr)]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
                Open channels
              </p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-slate-50 sm:text-5xl">
                Built for teams that care about execution speed, reliability,
                and useful product outcomes.
              </h2>
            </div>

            <div className="space-y-3">
              <a href={`mailto:${site.email}`} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/[0.08]">
                <span>{site.email}</span>
                <ArrowUpRight className="size-4" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/[0.08]">
                <span>LinkedIn</span>
                <ArrowUpRight className="size-4" />
              </a>
              <a href={site.resume} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-100 transition hover:bg-white/[0.08]">
                <span>Resume PDF</span>
                <Download className="size-4" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

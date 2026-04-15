import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Download, Mail, Phone } from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { projects } from "@/lib/projects"
import {
  education,
  experience,
  highlights,
  site,
  skillGroups,
  strengths,
} from "@/lib/site-data"

const accentColors = [
  "bg-indigo-600",
  "bg-emerald-600",
  "bg-rose-500",
  "bg-amber-500",
  "bg-violet-600",
  "bg-cyan-600",
  "bg-pink-500",
  "bg-teal-600",
]

export default function MinimalV2ConceptPage() {
  return (
    <>
      <style>{`html, body { background: #ffffff !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-white text-zinc-950">
        {/* ── Top nav bar ─────────────────────────────────── */}
        <nav className="fixed left-0 right-0 top-0 z-50 border-b border-zinc-100 bg-white/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3 lg:px-10">
            <div className="flex items-center gap-4 text-sm text-zinc-500">
              <Link
                href="/concepts"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-zinc-950"
              >
                <ArrowLeft className="size-4" />
                All concepts
              </Link>
              <span className="text-zinc-200">|</span>
              <Link href="/" className="font-medium transition-colors hover:text-zinc-950">
                Live site
              </Link>
            </div>

            <ConceptSwitcher
              current="minimal-v2"
              prefixClassName="text-zinc-400"
              itemClassName="rounded-none border-zinc-200 bg-transparent"
              activeClassName="border-zinc-950 bg-zinc-950 text-white"
              inactiveClassName="text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
            />
          </div>
        </nav>

        {/* ── HERO — Split screen ─────────────────────────── */}
        <section className="grid min-h-screen pt-14 lg:grid-cols-2">
          {/* Left panel — dark */}
          <div className="flex flex-col justify-between bg-zinc-950 px-8 py-16 text-white lg:px-16 lg:py-20">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">
                Portfolio 2026
              </p>
            </div>

            <div>
              <h1 className="font-[family-name:var(--font-fraunces)] text-5xl font-light italic leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-7xl xl:text-8xl">
                {site.name}
              </h1>
              <p className="mt-6 text-lg font-medium text-zinc-400">
                {site.role}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-8">
              <a
                className="inline-flex h-12 items-center gap-2 bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
                href={site.resume}
                target="_blank"
                rel="noreferrer"
              >
                <Download className="size-4" />
                Resume
              </a>
              <a
                className="inline-flex h-12 items-center gap-2 border border-zinc-700 px-6 text-sm font-semibold text-white transition hover:border-white"
                href={`mailto:${site.email}`}
              >
                <Mail className="size-4" />
                Email
              </a>
            </div>
          </div>

          {/* Right panel — light with intro */}
          <div className="flex flex-col justify-center px-8 py-16 lg:px-16 lg:py-20">
            <div className="max-w-lg">
              <p className="font-[family-name:var(--font-fraunces)] text-3xl font-light italic leading-snug text-zinc-950 sm:text-4xl lg:text-[2.75rem]">
                I am finishing a master&rsquo;s degree in Artificial Intelligence
                while building software across product engineering, automation,
                and high-performance backend systems.
              </p>
              <div className="mt-12 space-y-4">
                <div className="flex items-center gap-3 text-sm text-zinc-600">
                  <span className="inline-block size-2 bg-emerald-500" />
                  {site.availability}
                </div>
                <p className="text-sm text-zinc-500">
                  {site.location}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── HIGHLIGHTS — Large numbers on tinted bg ──────── */}
        <section className="bg-zinc-50 py-24">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="grid gap-px bg-zinc-200 sm:grid-cols-2 xl:grid-cols-4">
              {highlights.map((h) => (
                <div key={h.label} className="bg-zinc-50 p-8 lg:p-10">
                  <p className="font-[family-name:var(--font-fraunces)] text-5xl font-light italic tracking-[-0.04em] text-zinc-950 sm:text-6xl">
                    {h.value}
                  </p>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                    {h.label}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {h.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── STRENGTHS — Oversized numbering ─────────────── */}
        <section className="py-24">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400">
              What I do best
            </p>
            <div className="mt-16 grid gap-16 md:grid-cols-3 md:gap-8">
              {strengths.map((s, i) => (
                <div key={s.title} className="relative">
                  <span className="font-[family-name:var(--font-fraunces)] text-[8rem] font-light leading-none text-zinc-100">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="-mt-12 relative">
                    <h3 className="text-xl font-semibold text-zinc-950">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROJECTS — Card grid with colored accent bars ── */}
        <section className="bg-zinc-950 py-24 text-white">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
                  Selected projects
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-4xl font-light italic tracking-[-0.02em] sm:text-5xl">
                  Recent work
                </h2>
              </div>
              <p className="hidden text-sm text-zinc-500 lg:block">
                {projects.length} projects
              </p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2">
              {projects.map((project, i) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group relative flex flex-col overflow-hidden border border-zinc-800 transition-colors hover:border-zinc-600"
                >
                  {/* Colored accent bar at top */}
                  <div className={`h-1.5 w-full ${accentColors[i % accentColors.length]}`} />

                  <div className="flex flex-1 flex-col p-6 lg:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                          {project.period}
                        </p>
                        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-zinc-300">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="size-5 shrink-0 text-zinc-600 transition-colors group-hover:text-white" />
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-1.5">
                      {project.outcomes.slice(0, 2).map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2 text-sm text-zinc-500">
                          <span className="mt-1.5 size-1.5 shrink-0 bg-zinc-600" />
                          {outcome}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-2 pt-6">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="border border-zinc-800 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE — Timeline style ──────────────────── */}
        <section className="py-24">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400">
              Experience
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-4xl font-light italic tracking-[-0.02em] sm:text-5xl">
              Where I&apos;ve worked
            </h2>

            <div className="mt-16 space-y-0">
              {experience.map((item) => (
                <div
                  key={`${item.company}-${item.role}`}
                  className="grid border-t border-zinc-200 py-10 first:border-t-0 first:pt-0 lg:grid-cols-[1fr_2fr] lg:gap-16"
                >
                  <div>
                    <p className="font-[family-name:var(--font-fraunces)] text-2xl font-light italic text-zinc-950">
                      {item.company}
                    </p>
                    <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
                      {item.period}
                    </p>
                  </div>
                  <div className="mt-4 lg:mt-0">
                    <h3 className="text-lg font-semibold text-zinc-950">{item.role}</h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EDUCATION + SKILLS — Two-column ─────────────── */}
        <section className="border-t border-zinc-200 bg-zinc-50 py-24">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="grid gap-16 lg:grid-cols-2">
              {/* Education */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400">
                  Education
                </p>
                <div className="mt-10 space-y-10">
                  {education.map((item) => (
                    <div key={`${item.school}-${item.degree}`}>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
                        {item.period}
                      </p>
                      <h3 className="mt-3 font-[family-name:var(--font-fraunces)] text-2xl font-light italic text-zinc-950">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-zinc-700">{item.school}</p>
                      <p className="mt-2 text-sm text-zinc-500">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-400">
                  Skills
                </p>
                <div className="mt-10 space-y-10">
                  {skillGroups.map((group) => (
                    <div key={group.title}>
                      <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-zinc-700">
                        {group.title}
                      </h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="bg-white px-4 py-2 text-sm font-medium text-zinc-800 shadow-sm ring-1 ring-zinc-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACT — Full bleed dark ────────────────────── */}
        <section className="bg-zinc-950 py-24 text-white">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr] lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
                  Contact
                </p>
                <h2 className="mt-6 font-[family-name:var(--font-fraunces)] text-4xl font-light italic leading-tight sm:text-5xl lg:text-6xl">
                  Let&apos;s build something great together.
                </h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400">
                  I am actively looking for full-time software roles and I enjoy
                  projects where strong product thinking matters just as much as
                  implementation quality.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                  <a
                    className="inline-flex h-14 items-center gap-2 bg-white px-8 text-sm font-bold text-zinc-950 transition hover:bg-zinc-200"
                    href={`mailto:${site.email}`}
                  >
                    <Mail className="size-4" />
                    Get in touch
                  </a>
                  <a
                    className="inline-flex h-14 items-center gap-2 border border-zinc-700 px-8 text-sm font-bold text-white transition hover:border-white"
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Download className="size-4" />
                    Resume
                  </a>
                </div>
              </div>

              <div className="space-y-0 divide-y divide-zinc-800">
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center justify-between py-5 transition-colors hover:text-zinc-300"
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">Email</p>
                    <p className="mt-1 text-sm font-medium text-white group-hover:text-zinc-300">{site.email}</p>
                  </div>
                  <Mail className="size-4 text-zinc-600 transition-colors group-hover:text-white" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors"
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">LinkedIn</p>
                    <p className="mt-1 text-sm font-medium text-white group-hover:text-zinc-300">Philippe Turcotte</p>
                  </div>
                  <ArrowUpRight className="size-4 text-zinc-600 transition-colors group-hover:text-white" />
                </a>
                <a
                  href="tel:+18196405828"
                  className="group flex items-center justify-between py-5 transition-colors"
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600">Phone</p>
                    <p className="mt-1 text-sm font-medium text-white group-hover:text-zinc-300">{site.phone}</p>
                  </div>
                  <Phone className="size-4 text-zinc-600 transition-colors group-hover:text-white" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

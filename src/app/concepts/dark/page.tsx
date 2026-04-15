import Link from "next/link"
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react"

import { projects } from "@/lib/projects"
import {
  education,
  experience,
  highlights,
  site,
  skillGroups,
  strengths,
} from "@/lib/site-data"

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const

export default function DarkConceptPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-300 selection:bg-emerald-400/20 selection:text-emerald-300">
      {/* ── Ambient background ─────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        {/* Top left glow */}
        <div className="absolute -left-[10%] -top-[10%] h-[600px] w-[600px] rounded-full bg-emerald-500/[0.07] blur-[120px]" />
        {/* Top right accent */}
        <div className="absolute -right-[5%] top-[5%] h-[400px] w-[400px] rounded-full bg-sky-500/[0.04] blur-[100px]" />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8">
        {/* ── Header ───────────────────────────────────────── */}
        <header className="flex items-center justify-between py-8">
          <div>
            <p className="text-[15px] font-semibold tracking-tight text-white">
              {site.name}
            </p>
          </div>
          <nav className="hidden items-center gap-8 text-[13px] font-medium text-zinc-500 md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                className="transition-colors duration-200 hover:text-zinc-200"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="pb-20 pt-16 sm:pt-24">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <p className="text-[13px] font-medium text-emerald-400/90">
                {site.availability}
              </p>
            </div>

            <h1 className="font-heading text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] tracking-tight text-white">
              Full-stack &<br />
              <span className="text-zinc-400">AI Engineer</span>
            </h1>

            <p className="max-w-xl text-[17px] leading-relaxed text-zinc-400">
              I am finishing a master&apos;s degree in Artificial Intelligence
              while building software across product engineering, automation,
              and high-performance backend systems. I am looking for a team
              where I can ship useful things quickly and keep learning fast.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-900 transition-all hover:bg-zinc-200"
                href={site.resume}
                target="_blank"
                rel="noreferrer"
              >
                <Download className="size-4" />
                Resume
              </a>
              <a
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-700/60 bg-zinc-800/50 px-5 text-sm font-medium text-zinc-200 transition-all hover:border-zinc-600 hover:bg-zinc-800"
                href={`mailto:${site.email}`}
              >
                <Mail className="size-4" />
                Email me
              </a>
              <a
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-transparent px-4 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-200"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Meta info strip */}
          <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-zinc-800/80 pt-6 text-[13px] text-zinc-500">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-3.5" />
              {site.location}
            </span>
            <a
              className="inline-flex items-center gap-2 transition-colors hover:text-zinc-300"
              href={`mailto:${site.email}`}
            >
              <Mail className="size-3.5" />
              {site.email}
            </a>
            <a
              className="inline-flex items-center gap-2 transition-colors hover:text-zinc-300"
              href="tel:+18196405828"
            >
              <Phone className="size-3.5" />
              {site.phone}
            </a>
          </div>
        </section>

        {/* ── Stats ────────────────────────────────────────── */}
        <section className="pb-20">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-800/70 bg-zinc-800/40 lg:grid-cols-4">
            {highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="bg-[#0f0f10] p-6"
              >
                <p className="font-heading text-3xl tracking-tight text-white sm:text-4xl">
                  {highlight.value}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-emerald-400/70">
                  {highlight.label}
                </p>
                <p className="mt-2 text-[13px] leading-snug text-zinc-500">
                  {highlight.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── What I bring ─────────────────────────────────── */}
        <section className="pb-20">
          <div className="grid gap-6 lg:grid-cols-3">
            {strengths.map((strength, index) => (
              <div
                key={strength.title}
                className="group relative rounded-xl border border-zinc-800/70 bg-[#0f0f10] p-6 transition-colors hover:border-zinc-700/70"
              >
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-800/80 text-[15px] font-semibold text-zinc-400">
                  0{index + 1}
                </div>
                <h3 className="text-[15px] font-semibold text-white">
                  {strength.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">
                  {strength.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Selected Work ────────────────────────────────── */}
        <section id="work" className="scroll-mt-20 pb-20">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/70">
              Selected work
            </p>
            <h2 className="mt-3 font-heading text-3xl tracking-tight text-white sm:text-4xl">
              Recent projects
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-500">
              A mix of private client work and public research projects. Each
              focuses on the problem, the technical approach, and the outcome.
            </p>
          </div>

          {/* Featured project */}
          {projects[0] && (
            <article className="group mb-6 overflow-hidden rounded-xl border border-zinc-800/70 bg-[#0f0f10] transition-colors hover:border-zinc-700/70">
              <div className="h-1 bg-gradient-to-r from-emerald-500/80 via-sky-500/60 to-transparent" />
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                      {projects[0].period}
                    </span>
                    <h3 className="mt-2 font-heading text-2xl tracking-tight text-white sm:text-3xl">
                      <Link
                        href={`/projects/${projects[0].slug}`}
                        className="transition-colors hover:text-emerald-400"
                      >
                        {projects[0].title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-400">
                      {projects[0].role}
                    </p>
                  </div>
                  <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                    {projects[0].visibility}
                  </span>
                </div>

                <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-zinc-400">
                  {projects[0].summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {projects[0].outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3 text-[13px] leading-relaxed text-zinc-500">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-emerald-400/60" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {projects[0].stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-zinc-800/70 px-2 py-0.5 text-[11px] font-medium text-zinc-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href={`/projects/${projects[0].slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400/80 transition-colors hover:text-emerald-300"
                  >
                    Read case study
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Rest of projects grid */}
          <div className="grid gap-4 md:grid-cols-2">
            {projects.slice(1).map((project) => (
              <article
                key={project.title}
                className="group flex flex-col rounded-xl border border-zinc-800/70 bg-[#0f0f10] p-6 transition-colors hover:border-zinc-700/70"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-600">
                      {project.period}
                    </span>
                    <h3 className="mt-1.5 font-heading text-xl tracking-tight text-white">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-emerald-400"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-[13px] font-medium text-zinc-500">
                      {project.role}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                    {project.visibility}
                  </span>
                </div>

                <p className="mt-3 text-[13px] leading-relaxed text-zinc-500">
                  {project.summary}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-zinc-800/70 px-2 py-0.5 text-[10px] font-medium text-zinc-500"
                      >
                        {item}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="rounded-md bg-zinc-800/70 px-2 py-0.5 text-[10px] font-medium text-zinc-500">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-400 transition-colors hover:text-emerald-400"
                >
                  View project
                  <ArrowUpRight className="size-3" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ── Experience ───────────────────────────────────── */}
        <section id="experience" className="scroll-mt-20 pb-20">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/70">
              Experience
            </p>
            <h2 className="mt-3 font-heading text-3xl tracking-tight text-white">
              Where I&apos;ve worked
            </h2>
          </div>

          <div className="relative space-y-0 border-l border-zinc-800/80 pl-8">
            {experience.map((item) => (
              <div
                key={`${item.company}-${item.role}`}
                className="relative pb-10 last:pb-0"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-zinc-700 bg-[#0a0a0b]" />

                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-600">
                  {item.period}
                </p>
                <h3 className="mt-2 text-[15px] font-semibold text-white">
                  {item.role}
                </h3>
                <p className="text-sm text-emerald-400/60">{item.company}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Education & Skills ────────────────────────────── */}
        <section id="skills" className="scroll-mt-20 pb-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
            {/* Education */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/70">
                Education
              </p>
              <div className="mt-6 space-y-6">
                {education.map((item) => (
                  <div key={`${item.school}-${item.degree}`}>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-600">
                      {item.period}
                    </p>
                    <h3 className="mt-1.5 text-[15px] font-semibold text-white">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-zinc-500">{item.school}</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-500">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="rounded-xl border border-zinc-800/70 bg-[#0f0f10] p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/70">
                Technical skills
              </p>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-[13px] font-semibold text-zinc-300">
                      {group.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-zinc-800/70 px-2 py-0.5 text-[11px] font-medium text-zinc-400"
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
        </section>

        {/* ── Contact ──────────────────────────────────────── */}
        <section
          id="contact"
          className="scroll-mt-20 mb-16 rounded-xl border border-zinc-800/70 bg-[#0f0f10] p-8 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/70">
                Contact
              </p>
              <h2 className="mt-3 font-heading text-3xl tracking-tight text-white sm:text-4xl">
                Let&apos;s work together
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-zinc-500">
                I am actively looking for full-time software roles. If you need
                someone who can move between product, AI, and backend systems,
                I&apos;d love to hear from you.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-zinc-900 transition-all hover:bg-zinc-200"
                  href={`mailto:${site.email}`}
                >
                  <Mail className="size-4" />
                  Email me
                </a>
                <a
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-700/60 bg-zinc-800/50 px-5 text-sm font-medium text-zinc-200 transition-all hover:border-zinc-600 hover:bg-zinc-800"
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download className="size-4" />
                  Resume
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <a
                className="flex items-center justify-between gap-4 rounded-lg bg-zinc-800/40 px-4 py-3.5 transition-colors hover:bg-zinc-800/70"
                href={`mailto:${site.email}`}
              >
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-600">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-200">{site.email}</p>
                </div>
                <Mail className="size-4 text-zinc-600" />
              </a>

              <a
                className="flex items-center justify-between gap-4 rounded-lg bg-zinc-800/40 px-4 py-3.5 transition-colors hover:bg-zinc-800/70"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-600">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-200">Philippe Turcotte</p>
                </div>
                <ArrowUpRight className="size-4 text-zinc-600" />
              </a>

              <a
                className="flex items-center justify-between gap-4 rounded-lg bg-zinc-800/40 px-4 py-3.5 transition-colors hover:bg-zinc-800/70"
                href={site.resume}
                target="_blank"
                rel="noreferrer"
              >
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-600">
                    Resume
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-200">Download PDF</p>
                </div>
                <Download className="size-4 text-zinc-600" />
              </a>
            </div>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────── */}
        <footer className="border-t border-zinc-800/60 py-8 text-center text-[12px] text-zinc-600">
          Built with Next.js, Tailwind CSS, and too much coffee.
        </footer>
      </div>
    </div>
  )
}

import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Download, Mail } from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { cn } from "@/lib/utils"
import { projects } from "@/lib/projects"
import {
  education,
  experience,
  highlights,
  site,
  skillGroups,
  strengths,
} from "@/lib/site-data"

/* line counter helper */
let lineCounter = 0
function resetLines() { lineCounter = 0 }
function nextLine() { return ++lineCounter }
function LineNum() {
  const n = nextLine()
  return (
    <span className="select-none text-right font-mono text-[11px] leading-6 text-slate-600/50 w-8 shrink-0">
      {n}
    </span>
  )
}
function BlankLine() {
  return (
    <div className="flex gap-4">
      <LineNum />
      <div className="h-6" />
    </div>
  )
}

export default function TerminalConceptPage() {
  resetLines()

  return (
    <>
      {/* Override the body/html background so overscroll matches */}
      <style>{`html, body { background: #0c1222 !important; background-image: none !important; }`}</style>

      <div className="min-h-screen bg-[#0c1222] selection:bg-cyan-400/20 selection:text-cyan-200">
      {/* ── Outer concept nav (outside the terminal) ──────── */}
      <div className="mx-auto max-w-5xl px-4 pt-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-[13px] text-slate-400">
            <Link
              href="/concepts"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-slate-200"
            >
              <ArrowLeft className="size-3.5" />
              All concepts
            </Link>
            <span className="text-slate-700">/</span>
            <Link href="/" className="font-medium transition-colors hover:text-slate-200">
              Current site
            </Link>
          </div>
          <ConceptSwitcher
            current="terminal"
            prefixClassName="text-slate-500"
            itemClassName="rounded-md border-slate-700 bg-slate-800/60 font-mono text-[11px]"
            activeClassName="border-cyan-500/40 bg-cyan-500/10 text-cyan-400"
            inactiveClassName="text-slate-400 hover:border-slate-600 hover:text-slate-200"
          />
        </div>
      </div>

      {/* ── Terminal window ────────────────────────────────── */}
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="overflow-hidden rounded-xl border border-slate-700/50 bg-[#0a0f1e] shadow-2xl shadow-black/40">
          {/* Window chrome */}
          <div className="flex items-center gap-3 border-b border-slate-700/40 bg-[#0d1326] px-4 py-2.5">
            {/* traffic lights */}
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            {/* tabs */}
            <div className="ml-4 flex items-center gap-px">
              <div className="rounded-t-md bg-[#0a0f1e] px-4 py-1.5 font-mono text-[11px] text-slate-300">
                philippe-turcotte &mdash; portfolio
              </div>
            </div>
          </div>

          {/* Terminal body with line numbers */}
          <div className="px-5 py-6 sm:px-8 sm:py-8">

            {/* ── Hero ──────────────────────────────────────── */}
            <div className="flex gap-4">
              <LineNum />
              <p className="font-mono text-sm text-slate-500">
                <span className="text-slate-600">$</span>{" "}
                <span className="text-cyan-400">cat</span>{" "}
                <span className="text-slate-300">about.md</span>
              </p>
            </div>
            <BlankLine />

            <div className="flex gap-4">
              <LineNum />
              <h1 className="font-heading text-4xl tracking-tight text-white sm:text-5xl lg:text-6xl">
                {site.name}
              </h1>
            </div>

            <div className="flex gap-4">
              <LineNum />
              <p className="font-mono text-sm text-slate-500">
                {site.role} <span className="text-slate-700">|</span> {site.location}
              </p>
            </div>

            <BlankLine />

            <div className="flex gap-4">
              <LineNum />
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                </span>
                <span className="font-mono text-[12px] text-green-400/80">
                  {site.availability}
                </span>
              </div>
            </div>

            <BlankLine />

            {/* Bio - spans multiple lines */}
            <div className="flex gap-4">
              <LineNum />
              <p className="max-w-2xl text-[15px] leading-7 text-slate-400">
                I am finishing a master&apos;s degree in Artificial Intelligence
                while building software across product engineering, automation,
                and high-performance backend systems. I am looking for a team
                where I can ship useful things quickly and keep learning fast.
              </p>
            </div>

            <BlankLine />

            {/* CTAs */}
            <div className="flex gap-4">
              <LineNum />
              <div className="flex flex-wrap items-center gap-2">
                <a
                  className="inline-flex h-8 items-center gap-2 rounded-md bg-cyan-500 px-4 font-mono text-[12px] font-bold text-slate-950 transition-colors hover:bg-cyan-400"
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download className="size-3.5" />
                  resume.pdf
                </a>
                <a
                  className="inline-flex h-8 items-center gap-2 rounded-md border border-slate-700 bg-slate-800/50 px-4 font-mono text-[12px] text-slate-300 transition-colors hover:border-slate-600 hover:bg-slate-800"
                  href={`mailto:${site.email}`}
                >
                  <Mail className="size-3.5" />
                  email
                </a>
                <a
                  className="inline-flex h-8 items-center gap-1.5 px-3 font-mono text-[12px] text-slate-500 transition-colors hover:text-slate-300"
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin <ArrowUpRight className="size-3" />
                </a>
              </div>
            </div>

            <BlankLine />

            {/* Contact info line */}
            <div className="flex gap-4">
              <LineNum />
              <div className="flex flex-wrap gap-x-4 font-mono text-[11px] text-slate-600">
                <span>{site.email}</span>
                <span>{site.phone}</span>
              </div>
            </div>

            <BlankLine />

            {/* ── Separator ─────────────────────────────────── */}
            <div className="flex gap-4">
              <LineNum />
              <div className="h-px flex-1 bg-slate-700/30" />
            </div>

            <BlankLine />

            {/* ── Metrics ───────────────────────────────────── */}
            <div className="flex gap-4">
              <LineNum />
              <p className="font-mono text-sm text-slate-500">
                <span className="text-slate-600">$</span>{" "}
                <span className="text-cyan-400">stats</span>{" "}
                <span className="text-yellow-400/70">--summary</span>
              </p>
            </div>
            <BlankLine />

            <div className="flex gap-4">
              <LineNum />
              <div className="grid w-full grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4">
                {highlights.map((h) => (
                  <div key={h.label}>
                    <p className="font-mono text-2xl font-bold text-white sm:text-3xl">
                      {h.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-cyan-400/50">
                      {h.label}
                    </p>
                    <p className="mt-1.5 text-[12px] leading-snug text-slate-600">
                      {h.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <BlankLine />
            <div className="flex gap-4">
              <LineNum />
              <div className="h-px flex-1 bg-slate-700/30" />
            </div>
            <BlankLine />

            {/* ── Strengths ─────────────────────────────────── */}
            <div className="flex gap-4">
              <LineNum />
              <p className="font-mono text-sm text-slate-500">
                <span className="text-slate-600">$</span>{" "}
                <span className="text-cyan-400">echo</span>{" "}
                <span className="text-green-300/70">&quot;what I bring&quot;</span>
              </p>
            </div>
            <BlankLine />

            {strengths.map((s, i) => (
              <div key={s.title}>
                <div className="flex gap-4">
                  <LineNum />
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-yellow-500/40">[{i + 1}]</span>
                      <h3 className="text-[15px] font-semibold text-white">{s.title}</h3>
                    </div>
                    <p className="mt-1 pl-8 text-[13px] leading-relaxed text-slate-500">
                      {s.description}
                    </p>
                  </div>
                </div>
                {i < strengths.length - 1 && <BlankLine />}
              </div>
            ))}

            <BlankLine />
            <div className="flex gap-4">
              <LineNum />
              <div className="h-px flex-1 bg-slate-700/30" />
            </div>
            <BlankLine />

            {/* ── Projects ──────────────────────────────────── */}
            <div className="flex gap-4" id="work">
              <LineNum />
              <p className="font-mono text-sm text-slate-500">
                <span className="text-slate-600">$</span>{" "}
                <span className="text-cyan-400">ls</span>{" "}
                <span className="text-slate-300">./projects</span>{" "}
                <span className="text-yellow-400/70">--detailed</span>
              </p>
            </div>
            <BlankLine />

            {/* Table header */}
            <div className="flex gap-4">
              <LineNum />
              <div className="w-full overflow-x-auto">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-600">
                  <span className="text-cyan-500/40">total {projects.length} projects</span>
                </div>
              </div>
            </div>
            <BlankLine />

            {projects.map((project, i) => (
              <div key={project.slug} className="mb-2">
                {/* Project entry */}
                <div
                  className={cn(
                    "rounded-md border border-slate-700/30 bg-slate-800/20 transition-colors hover:border-slate-600/50 hover:bg-slate-800/30",
                    i === 0 && "border-cyan-500/20 bg-cyan-500/[0.03]"
                  )}
                >
                  {/* Title bar */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 border-b border-slate-700/20">
                    <div className="flex gap-4 items-center">
                      <span className="font-mono text-[11px] text-slate-700 w-8 text-right shrink-0 select-none">
                        {nextLine()}
                      </span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className={cn(
                          "font-mono text-[13px] font-semibold text-white transition-colors hover:text-cyan-400",
                          i === 0 && "text-cyan-300"
                        )}
                      >
                        {project.title}
                      </Link>
                    </div>
                    <span className="font-mono text-[10px] rounded border border-slate-700/50 bg-slate-900/60 px-1.5 py-0.5 text-slate-500">
                      {project.visibility}
                    </span>
                    <span className="ml-auto font-mono text-[10px] text-slate-600">
                      {project.period}
                    </span>
                  </div>

                  {/* Project details */}
                  <div className="px-4 py-3 space-y-2">
                    <div className="flex gap-4">
                      <span className="font-mono text-[11px] text-slate-700 w-8 text-right shrink-0 select-none">
                        {nextLine()}
                      </span>
                      <p className="font-mono text-[11px] text-slate-600">
                        <span className="text-purple-400/60">role</span>={`"`}<span className="text-yellow-300/60">{project.role}</span>{`"`}
                      </p>
                    </div>

                    <div className="flex gap-4">
                      <span className="font-mono text-[11px] text-slate-700 w-8 text-right shrink-0 select-none">
                        {nextLine()}
                      </span>
                      <p className="text-[13px] leading-relaxed text-slate-400">
                        {project.summary}
                      </p>
                    </div>

                    {/* Outcomes */}
                    {project.outcomes.map((outcome) => (
                      <div key={outcome} className="flex gap-4">
                        <span className="font-mono text-[11px] text-slate-700 w-8 text-right shrink-0 select-none">
                          {nextLine()}
                        </span>
                        <p className="flex items-start gap-2 text-[12px] text-slate-500">
                          <span className="mt-0.5 font-mono text-green-400/40">+</span>
                          <span className="leading-relaxed">{outcome}</span>
                        </p>
                      </div>
                    ))}

                    {/* Stack */}
                    <div className="flex gap-4">
                      <span className="font-mono text-[11px] text-slate-700 w-8 text-right shrink-0 select-none">
                        {nextLine()}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-slate-800/60 px-1.5 py-0.5 font-mono text-[10px] text-slate-500"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <span className="font-mono text-[11px] text-slate-700 w-8 text-right shrink-0 select-none">
                        {nextLine()}
                      </span>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-400/60 transition-colors hover:text-cyan-300"
                      >
                        read more <ArrowUpRight className="size-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <BlankLine />
            <div className="flex gap-4">
              <LineNum />
              <div className="h-px flex-1 bg-slate-700/30" />
            </div>
            <BlankLine />

            {/* ── Experience ────────────────────────────────── */}
            <div className="flex gap-4" id="experience">
              <LineNum />
              <p className="font-mono text-sm text-slate-500">
                <span className="text-slate-600">$</span>{" "}
                <span className="text-cyan-400">git log</span>{" "}
                <span className="text-yellow-400/70">--career</span>
              </p>
            </div>
            <BlankLine />

            {experience.map((item, i) => (
              <div key={`${item.company}-${item.role}`}>
                <div className="flex gap-4">
                  <LineNum />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-mono text-[10px] text-yellow-500/40 rounded bg-yellow-500/[0.06] px-1.5 py-0.5">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[15px] font-semibold text-white">
                      {item.role}
                    </h3>
                    <p className="font-mono text-[12px] text-cyan-400/40">
                      @ {item.company}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
                {i < experience.length - 1 && <BlankLine />}
              </div>
            ))}

            <BlankLine />
            <div className="flex gap-4">
              <LineNum />
              <div className="h-px flex-1 bg-slate-700/30" />
            </div>
            <BlankLine />

            {/* ── Education ─────────────────────────────────── */}
            <div className="flex gap-4">
              <LineNum />
              <p className="font-mono text-sm text-slate-500">
                <span className="text-slate-600">$</span>{" "}
                <span className="text-cyan-400">cat</span>{" "}
                <span className="text-slate-300">education.json</span>
              </p>
            </div>
            <BlankLine />

            {education.map((item, i) => (
              <div key={`${item.school}-${item.degree}`}>
                <div className="flex gap-4">
                  <LineNum />
                  <div className="flex-1">
                    <span className="font-mono text-[10px] text-yellow-500/40 rounded bg-yellow-500/[0.06] px-1.5 py-0.5">
                      {item.period}
                    </span>
                    <h3 className="mt-1.5 text-[15px] font-semibold text-white">
                      {item.degree}
                    </h3>
                    <p className="font-mono text-[12px] text-slate-500">
                      {item.school}
                    </p>
                    <p className="mt-1 text-[12px] text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                </div>
                {i < education.length - 1 && <BlankLine />}
              </div>
            ))}

            <BlankLine />
            <div className="flex gap-4">
              <LineNum />
              <div className="h-px flex-1 bg-slate-700/30" />
            </div>
            <BlankLine />

            {/* ── Skills ────────────────────────────────────── */}
            <div className="flex gap-4" id="skills">
              <LineNum />
              <p className="font-mono text-sm text-slate-500">
                <span className="text-slate-600">$</span>{" "}
                <span className="text-cyan-400">which</span>{" "}
                <span className="text-slate-300">--all</span>
              </p>
            </div>
            <BlankLine />

            <div className="flex gap-4">
              <LineNum />
              <div className="grid w-full gap-6 sm:grid-cols-3">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      {group.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded bg-slate-800/50 px-1.5 py-0.5 font-mono text-[10px] text-slate-500"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <BlankLine />
            <div className="flex gap-4">
              <LineNum />
              <div className="h-px flex-1 bg-slate-700/30" />
            </div>
            <BlankLine />

            {/* ── Contact ───────────────────────────────────── */}
            <div className="flex gap-4" id="contact">
              <LineNum />
              <p className="font-mono text-sm text-slate-500">
                <span className="text-slate-600">$</span>{" "}
                <span className="text-cyan-400">open</span>{" "}
                <span className="text-green-300/70">&quot;lets-talk&quot;</span>
              </p>
            </div>
            <BlankLine />

            <div className="flex gap-4">
              <LineNum />
              <div className="flex-1">
                <h2 className="font-heading text-2xl tracking-tight text-white sm:text-3xl">
                  Let&apos;s work together
                </h2>
                <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-slate-500">
                  I am actively looking for full-time software roles. If you need
                  someone who can move between product, AI, and backend systems,
                  I&apos;d love to hear from you.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    className="inline-flex h-8 items-center gap-2 rounded-md bg-cyan-500 px-4 font-mono text-[12px] font-bold text-slate-950 transition-colors hover:bg-cyan-400"
                    href={`mailto:${site.email}`}
                  >
                    <Mail className="size-3.5" />
                    {site.email}
                  </a>
                  <a
                    className="inline-flex h-8 items-center gap-2 rounded-md border border-slate-700 bg-slate-800/50 px-4 font-mono text-[12px] text-slate-300 transition-colors hover:border-slate-600 hover:bg-slate-800"
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Download className="size-3.5" />
                    resume.pdf
                  </a>
                  <a
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/50 px-4 font-mono text-[12px] text-slate-300 transition-colors hover:border-slate-600 hover:bg-slate-800"
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    linkedin <ArrowUpRight className="size-3" />
                  </a>
                </div>
              </div>
            </div>

            <BlankLine />
            <BlankLine />

            {/* Blinking cursor */}
            <div className="flex gap-4">
              <LineNum />
              <span className="font-mono text-sm text-slate-600">
                <span className="text-slate-600">$</span>{" "}
                <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400/70" />
              </span>
            </div>
          </div>
        </div>

        {/* Footer outside terminal */}
        <p className="py-6 text-center font-mono text-[11px] text-slate-700">
          &copy; {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </div>
    </>
  )
}

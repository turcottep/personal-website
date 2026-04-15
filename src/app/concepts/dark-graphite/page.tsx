import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Download, Mail } from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { projects } from "@/lib/projects"
import { highlights, site, strengths } from "@/lib/site-data"

const previewImages = [
  "/project-assets/exotec/apple-route-report.png",
  "/project-assets/jane-street-neolithic/approaches-viz.png",
  "/project-assets/arc-agi/before.png",
] as const

export default function DarkGraphiteConceptPage() {
  return (
    <>
      <style>{`html, body { background: #111214 !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-[#111214] text-stone-200 selection:bg-amber-300/20">
        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
          <header className="sticky top-0 z-40 rounded-[1.6rem] border border-white/8 bg-[#17181b]/82 px-4 py-3 backdrop-blur-xl sm:px-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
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
                  Live site
                </Link>
              </div>

              <ConceptSwitcher
                current="dark-graphite"
                prefixClassName="text-stone-500"
                itemClassName="border-white/10 bg-transparent"
                activeClassName="border-amber-300/30 bg-amber-300/12 text-amber-100"
                inactiveClassName="text-stone-400 hover:border-white/18 hover:text-stone-100"
              />
            </div>
          </header>

          <section className="grid gap-6 py-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            <div className="rounded-[2.1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(27,28,31,0.98),rgba(18,19,22,0.98))] p-7 shadow-[0_22px_70px_rgba(0,0,0,0.28)] sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-200/55">
                Dark graphite
              </p>
              <h1 className="mt-5 max-w-4xl font-heading text-5xl tracking-tight text-stone-50 sm:text-6xl lg:text-[4.75rem]">
                Dark mode, but with product restraint instead of hacker theater.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-400">
                This version keeps the confidence of a darker interface while
                trading neon and terminal cliches for graphite surfaces, warmer
                accents, and stronger project framing.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-stone-100 px-5 text-sm font-semibold text-stone-950 transition hover:bg-white"
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download className="size-4" />
                  Resume
                </a>
                <a
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/4 px-5 text-sm font-semibold text-stone-100 transition hover:bg-white/8"
                  href={`mailto:${site.email}`}
                >
                  <Mail className="size-4" />
                  Email
                </a>
              </div>

              <div className="mt-10 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/8 bg-white/8 sm:grid-cols-3">
                {highlights.slice(0, 3).map((item) => (
                  <div key={item.label} className="bg-[#1a1b1f] px-4 py-5">
                    <p className="font-heading text-4xl tracking-tight text-stone-50">
                      {item.value}
                    </p>
                    <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-amber-200/60">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {strengths.map((strength, index) => (
                <div
                  key={strength.title}
                  className="rounded-[1.7rem] border border-white/8 bg-[#17181b] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.18)]"
                >
                  <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                    0{index + 1}
                  </p>
                  <h2 className="mt-3 text-xl font-semibold text-stone-100">
                    {strength.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-stone-400">
                    {strength.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-4 border-t border-white/8 py-10 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <article
                key={project.slug}
                className="overflow-hidden rounded-[2rem] border border-white/8 bg-[#17181b] shadow-[0_18px_50px_rgba(0,0,0,0.18)]"
              >
                <div className="relative aspect-[1.25/1]">
                  <Image
                    src={previewImages[index] ?? previewImages[0]}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 30vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,18,20,0.03),rgba(17,18,20,0.72))]" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500">
                      {project.period}
                    </p>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-stone-400">
                      {project.visibility}
                    </span>
                  </div>
                  <h2 className="mt-3 font-heading text-3xl tracking-tight text-stone-50">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-stone-300">{project.role}</p>
                  <p className="mt-4 text-sm leading-7 text-stone-400">{project.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white/6 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-stone-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-100 transition-colors hover:text-white"
                  >
                    Open case study
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </>
  )
}

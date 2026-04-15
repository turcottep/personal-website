import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Download, Mail } from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { projects } from "@/lib/projects"
import { experience, site, strengths } from "@/lib/site-data"

const investigations = [
  {
    slug: "jane-street-model-reconstruction",
    image: "/project-assets/jane-street/viz-pairing-matches.png",
    thesis: "Recovered the original network by solving matching and ordering as separate engineering problems.",
  },
  {
    slug: "jane-street-neolithic-reverse-engineering",
    image: "/project-assets/jane-street-neolithic/fullnet-viz.png",
    thesis: "Turned an opaque sparse network into something interpretable enough to attack at the right abstraction level.",
  },
  {
    slug: "arc-agi-agent-workbench",
    image: "/project-assets/arc-agi/transition.png",
    thesis: "Built an agent research loop where prediction artifacts and transitions are part of the evaluation, not hidden behind a score.",
  },
] as const

export default function CasefileV3ConceptPage() {
  return (
    <>
      <style>{`html, body { background: #f5efe4 !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-[#f5efe4] text-zinc-950">
        <div className="mx-auto flex w-full max-w-6xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
          <header className="sticky top-0 z-30 border-b border-zinc-900/10 bg-[rgba(245,239,228,0.92)] py-4 backdrop-blur">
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
                  Live site
                </Link>
              </div>

              <ConceptSwitcher
                current="casefile-v3"
                prefixClassName="text-zinc-400"
                itemClassName="rounded-none border-zinc-900/10 bg-transparent"
                activeClassName="border-zinc-950 bg-zinc-950 text-white"
                inactiveClassName="text-zinc-700 hover:border-zinc-900/25 hover:text-zinc-950"
              />
            </div>
          </header>

          <article className="py-10">
            <section className="border-b border-zinc-900/10 pb-12">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_13rem]">
                <p className="font-mono text-sm text-zinc-500">01</p>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                    Philippe Turcotte
                  </p>
                  <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] text-zinc-950 sm:text-6xl lg:text-[5rem]">
                    Software engineer.
                  </h1>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">
                    I build AI products, automation systems, and fast web
                    applications. My best work usually sits where product
                    judgment and technical depth have to meet.
                  </p>
                </div>

                <div className="grid gap-3 self-start">
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 border border-zinc-950 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-white"
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Download className="size-4" />
                    View resume
                  </a>
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 px-1 text-sm font-semibold text-zinc-700 transition hover:text-zinc-950"
                    href={`mailto:${site.email}`}
                  >
                    <Mail className="size-4" />
                    Email Philippe
                  </a>
                </div>
              </div>
            </section>

            <section className="border-b border-zinc-900/10 py-12">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)]">
                <p className="font-mono text-sm text-zinc-500">02</p>
                <div>
                  <div className="max-w-2xl">
                    <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                      Selected work
                    </p>
                    <p className="mt-4 text-base leading-8 text-zinc-700">
                      Public technical investigations and systems work, each with
                      a dedicated case study behind it.
                    </p>
                  </div>

                  <div className="mt-8 space-y-6">
                    {investigations.map((item) => {
                      const project = projects.find((entry) => entry.slug === item.slug)

                      if (!project) return null

                      return (
                        <article
                          key={item.slug}
                          className="border border-zinc-900/8 bg-[#f5efe4] px-3 py-3 transition-colors hover:bg-[#f7f1e7] sm:px-4 sm:py-4"
                        >
                          <div className="grid gap-5 lg:grid-cols-[minmax(22rem,1fr)_minmax(19rem,0.95fr)] lg:items-start lg:gap-6">
                            <div className={item.slug === "jane-street-neolithic-reverse-engineering" ? "min-w-0 pt-2" : "min-w-0"}>
                              <Image
                                src={item.image}
                                alt={project.title}
                                width={1600}
                                height={900}
                                sizes="(min-width: 1024px) 38rem, 100vw"
                                className="block h-auto w-full"
                              />
                            </div>

                            <div className="min-w-0 lg:pr-2">
                              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                                {project.period}
                              </p>
                              <h2 className="mt-2 max-w-md text-[2rem] font-semibold leading-[0.98] tracking-[-0.045em] text-zinc-950 sm:text-[2.55rem]">
                                <Link
                                  href={`/projects/${project.slug}`}
                                  className="transition-colors hover:text-zinc-700"
                                >
                                  {project.title}
                                </Link>
                              </h2>
                              <p className="mt-3 text-sm font-medium text-zinc-700">
                                {project.role}
                              </p>
                              <p className="mt-4 max-w-md text-base leading-8 text-zinc-800">
                                {item.thesis}
                              </p>
                              <p className="mt-3 max-w-md text-sm leading-7 text-zinc-600">
                                {project.summary}
                              </p>
                              <Link
                                href={`/projects/${project.slug}`}
                                className="mt-5 inline-flex h-10 items-center gap-2 bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
                              >
                                Read case study
                                <ArrowUpRight className="size-4" />
                              </Link>
                            </div>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                </div>
              </div>
            </section>

            <section className="border-b border-zinc-900/10 py-12">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_18rem]">
                <p className="font-mono text-sm text-zinc-500">03</p>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                    How I work
                  </p>
                  <div className="mt-5 space-y-4">
                    {strengths.map((strength, index) => (
                      <div key={strength.title} className="border-l border-zinc-900/12 pl-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                          Note 0{index + 1}
                        </p>
                        <h3 className="mt-2 text-xl font-semibold text-zinc-950">
                          {strength.title}
                        </h3>
                        <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-700">
                          {strength.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-zinc-900/10 bg-white p-5 text-sm text-zinc-700">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    Focus
                  </p>
                  <p className="mt-3 leading-7">
                    Best fit: teams that care about both product usefulness and
                    engineering quality, especially in AI-heavy or systems-heavy
                    work.
                  </p>
                </div>
              </div>
            </section>

            <section className="py-12">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_18rem]">
                <p className="font-mono text-sm text-zinc-500">04</p>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                    Experience
                  </p>
                  <div className="mt-5 space-y-5">
                    {experience.map((item) => (
                      <div key={`${item.company}-${item.role}`} className="border-t border-zinc-900/10 pt-4 first:border-t-0 first:pt-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h3 className="text-lg font-semibold text-zinc-950">{item.role}</h3>
                          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                            {item.period}
                          </p>
                        </div>
                        <p className="mt-1 text-sm font-medium text-zinc-700">{item.company}</p>
                        <p className="mt-3 text-sm leading-7 text-zinc-700">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-zinc-900/10 bg-white p-5 text-sm leading-7 text-zinc-700">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    Contact
                  </p>
                  <p className="mt-3">
                    Available for full-time software roles after May 2026.
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-zinc-950 transition-colors hover:text-zinc-700"
                  >
                    {site.email}
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  )
}

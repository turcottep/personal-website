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
    note: "Solver analysis and intermediate matching diagnostics.",
    signal: "Recovered the model by turning reconstruction into staged matching and ordering decisions.",
  },
  {
    slug: "jane-street-neolithic-reverse-engineering",
    image: "/project-assets/jane-street-neolithic/fullnet-viz.png",
    note: "Large-scale model structure and reverse-engineering context.",
    signal: "The breakthrough came from changing abstraction level, not adding brute force.",
  },
  {
    slug: "arc-agi-agent-workbench",
    image: "/project-assets/arc-agi/transition.png",
    note: "Debug-state transition artifact from the ARC workbench.",
    signal: "The evaluation loop records artifacts so agent behavior can be inspected instead of only scored.",
  },
] as const

export default function CasefileV2ConceptPage() {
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
                current="casefile-v2"
                prefixClassName="text-zinc-400"
                itemClassName="rounded-none border-zinc-900/10 bg-transparent"
                activeClassName="border-zinc-950 bg-zinc-950 text-white"
                inactiveClassName="text-zinc-700 hover:border-zinc-900/25 hover:text-zinc-950"
              />
            </div>
          </header>

          <article className="py-10">
            <section className="border-b border-zinc-900/10 pb-10">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_12rem]">
                <p className="font-mono text-sm text-zinc-500">01</p>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                    Philippe Turcotte
                  </p>
                  <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] text-zinc-950 sm:text-6xl lg:text-[5rem]">
                    Engineer.
                  </h1>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">
                    I am finishing a master&apos;s degree in Artificial Intelligence
                    while working across product engineering, automation, and
                    performance-sensitive backend systems. I like projects where
                    the technical details actually matter.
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

            <section className="border-b border-zinc-900/10 py-10">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)]">
                <p className="font-mono text-sm text-zinc-500">02</p>
                <div className="space-y-8">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                      Selected work
                    </p>
                    <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-700">
                      A mix of reverse engineering, agent research, and
                      production-oriented systems work. Each project opens into a
                      dedicated case study with more technical detail.
                    </p>
                  </div>

                  {investigations.map((item, index) => {
                    const project = projects.find((entry) => entry.slug === item.slug)

                    if (!project) return null

                    return (
                      <section key={item.slug} className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
                        <figure className="border border-zinc-900/10 bg-white/65 p-3">
                          <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100">
                            <Image
                              src={item.image}
                              alt={project.title}
                              fill
                              className="object-cover"
                              sizes="(min-width: 1024px) 55vw, 100vw"
                            />
                          </div>
                          <figcaption className="mt-3 text-sm leading-7 text-zinc-700">
                            <span className="mr-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                              Fig. 0{index + 1}
                            </span>
                            {item.note}
                          </figcaption>
                        </figure>

                        <div className="border border-zinc-900/10 bg-white/45 p-5">
                          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                            {project.period}
                          </p>
                          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-zinc-950">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="transition-colors hover:text-zinc-700"
                            >
                              {project.title}
                            </Link>
                          </h2>
                          <p className="mt-3 text-sm leading-7 text-zinc-700">
                            {item.signal}
                          </p>
                          <p className="mt-4 text-sm font-medium text-zinc-700">
                            {project.role}
                          </p>
                          <Link
                            href={`/projects/${project.slug}`}
                            className="mt-6 inline-flex h-11 items-center justify-center gap-2 self-start border border-zinc-950 bg-white px-4 text-sm font-semibold text-zinc-950 shadow-[0_1px_0_rgba(24,25,24,0.08)] transition hover:bg-zinc-950 hover:text-white"
                          >
                            Read case study
                            <ArrowUpRight className="size-4" />
                          </Link>
                        </div>
                      </section>
                    )
                  })}
                </div>
              </div>
            </section>

            <section className="border-b border-zinc-900/10 py-10">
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

                    <div className="border border-zinc-900/10 bg-white/45 p-5 text-sm text-zinc-700">
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    Focus
                      </p>
                      <p className="mt-3 leading-7">
                    I am strongest in roles that sit between product judgment
                    and implementation depth: applied AI, full-stack products,
                    backend systems, and technical investigations.
                      </p>
                    </div>
              </div>
            </section>

            <section className="py-10">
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

                <div className="border border-zinc-900/10 bg-white/45 p-5 text-sm leading-7 text-zinc-700">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    Contact
                  </p>
                  <p className="mt-3">
                    Available for full-time software roles after May 2026.
                    Reach me at {site.email} or through LinkedIn.
                  </p>
                </div>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  )
}

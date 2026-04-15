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
    note: "Recovered model structure by turning a reconstruction problem into staged matching and ordering decisions.",
    signal: "Exact reconstruction, not just an approximate surrogate.",
  },
  {
    slug: "jane-street-neolithic-reverse-engineering",
    image: "/project-assets/jane-street-neolithic/fullnet-viz.png",
    note: "Reduced a giant sparse network into a more interpretable hash-style checking process.",
    signal: "The key move was changing abstraction level, not adding brute force.",
  },
  {
    slug: "arc-agi-agent-workbench",
    image: "/project-assets/arc-agi/transition.png",
    note: "Built an experimentation framework where agent behavior could be inspected instead of only scored.",
    signal: "Prediction artifacts become part of the research loop.",
  },
] as const

export default function CasefileConceptPage() {
  return (
    <>
      <style>{`html, body { background: #f5efe4 !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-[#f5efe4] text-stone-950">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-20 pt-6 sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16 lg:px-8">
          <aside className="lg:sticky lg:top-6 lg:h-fit">
            <div className="border border-stone-900/12 bg-white/50 p-5">
              <div className="flex flex-wrap items-center gap-3 text-sm text-stone-600">
                <Link
                  href="/concepts"
                  className="inline-flex items-center gap-2 font-medium transition-colors hover:text-stone-950"
                >
                  <ArrowLeft className="size-4" />
                  All concepts
                </Link>
                <span className="text-stone-300">/</span>
                <Link href="/" className="font-medium transition-colors hover:text-stone-950">
                  Live site
                </Link>
              </div>

              <div className="mt-8 border-t border-stone-900/10 pt-5">
                <p className="text-[11px] uppercase tracking-[0.26em] text-stone-500">
                  Casefile PT-26
                </p>
                <h1 className="mt-3 font-heading text-4xl tracking-tight text-stone-950">
                  Technical dossier
                </h1>
                <p className="mt-3 text-sm leading-7 text-stone-700">
                  A layout that treats the homepage more like an index of
                  investigations than a conventional landing page.
                </p>
              </div>

              <div className="mt-8 border-t border-stone-900/10 pt-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                  Sections
                </p>
                <div className="mt-3 space-y-2 text-sm text-stone-700">
                  <p>01 Thesis</p>
                  <p>02 Investigations</p>
                  <p>03 Working style</p>
                  <p>04 Operating context</p>
                </div>
              </div>

              <div className="mt-8 border-t border-stone-900/10 pt-5 text-sm text-stone-700">
                <p>{site.name}</p>
                <p className="mt-1">{site.role}</p>
                <a href={`mailto:${site.email}`} className="mt-4 block transition-colors hover:text-stone-950">
                  {site.email}
                </a>
              </div>
            </div>

            <div className="mt-4">
              <ConceptSwitcher
                current="casefile"
                prefixClassName="text-stone-400"
                itemClassName="rounded-none border-stone-900/10 bg-transparent"
                activeClassName="border-stone-950 bg-stone-950 text-stone-50"
                inactiveClassName="text-stone-600 hover:border-stone-900/20 hover:text-stone-950"
              />
            </div>
          </aside>

          <article className="pb-8">
            <section className="border-b border-stone-900/12 pb-10 pt-2 lg:pt-6">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_12rem]">
                <p className="font-mono text-sm text-stone-500">01</p>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-stone-500">
                    Thesis
                  </p>
                  <h2 className="mt-4 max-w-4xl font-heading text-5xl tracking-tight text-stone-950 sm:text-6xl">
                    Present the site as evidence of how you think, not just what you shipped.
                  </h2>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
                    This concept is built around the idea that your strongest
                    work is often technical and investigative. The homepage acts
                    like a dossier: fewer generic marketing moves, more figures,
                    notes, constraints, and reading cues.
                  </p>
                </div>

                <div className="grid gap-3 self-start">
                  <a
                    className="inline-flex h-11 items-center gap-2 border border-stone-950 bg-stone-950 px-4 text-sm font-semibold text-stone-50 transition hover:bg-stone-800"
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Download className="size-4" />
                    Resume
                  </a>
                  <a
                    className="inline-flex h-11 items-center gap-2 border border-stone-900/10 bg-white/60 px-4 text-sm font-semibold text-stone-950 transition hover:bg-white"
                    href={`mailto:${site.email}`}
                  >
                    <Mail className="size-4" />
                    Email
                  </a>
                </div>
              </div>
            </section>

            <section className="border-b border-stone-900/12 py-10">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)]">
                <p className="font-mono text-sm text-stone-500">02</p>
                <div className="space-y-8">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.26em] text-stone-500">
                      Investigations
                    </p>
                    <p className="mt-4 max-w-2xl text-base leading-8 text-stone-700">
                      Each entry uses an image, a short finding, and a concrete
                      signal. The point is to make the technical shape of the
                      work visible before someone clicks into the full case study.
                    </p>
                  </div>

                  {investigations.map((item, index) => {
                    const project = projects.find((entry) => entry.slug === item.slug)

                    if (!project) return null

                    return (
                      <section key={item.slug} className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
                        <figure className="border border-stone-900/10 bg-white/65 p-3">
                          <div className="relative aspect-[16/9] overflow-hidden bg-stone-100">
                            <Image
                              src={item.image}
                              alt={project.title}
                              fill
                              className="object-cover"
                              sizes="(min-width: 1024px) 55vw, 100vw"
                            />
                          </div>
                          <figcaption className="mt-3 text-sm leading-7 text-stone-700">
                            <span className="mr-3 font-mono text-[11px] uppercase tracking-[0.22em] text-stone-500">
                              Fig. 0{index + 1}
                            </span>
                            {item.note}
                          </figcaption>
                        </figure>

                        <div className="border border-stone-900/10 bg-white/45 p-5">
                          <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                            Signal
                          </p>
                          <h3 className="mt-3 font-heading text-3xl tracking-tight text-stone-950">
                            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-stone-700">
                            {item.signal}
                          </p>
                          <p className="mt-4 text-sm font-medium text-stone-700">
                            {project.role}
                          </p>
                          <Link
                            href={`/projects/${project.slug}`}
                            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-stone-950 transition-colors hover:text-stone-700"
                          >
                            Open case study
                            <ArrowUpRight className="size-4" />
                          </Link>
                        </div>
                      </section>
                    )
                  })}
                </div>
              </div>
            </section>

            <section className="border-b border-stone-900/12 py-10">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_18rem]">
                <p className="font-mono text-sm text-stone-500">03</p>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-stone-500">
                    Working style
                  </p>
                  <div className="mt-5 space-y-4">
                    {strengths.map((strength, index) => (
                      <div key={strength.title} className="border-l border-stone-900/12 pl-5">
                        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-stone-500">
                          Note 0{index + 1}
                        </p>
                        <h3 className="mt-2 text-xl font-semibold text-stone-950">
                          {strength.title}
                        </h3>
                        <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-700">
                          {strength.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-stone-900/10 bg-white/45 p-5 text-sm text-stone-700">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                    Reading note
                  </p>
                  <p className="mt-3 leading-7">
                    This structure is less recruiter-scannable than a stripped
                    resume layout, but stronger for showcasing technical depth
                    and research-style projects.
                  </p>
                </div>
              </div>
            </section>

            <section className="py-10">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_18rem]">
                <p className="font-mono text-sm text-stone-500">04</p>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-stone-500">
                    Operating context
                  </p>
                  <div className="mt-5 space-y-5">
                    {experience.map((item) => (
                      <div key={`${item.company}-${item.role}`} className="border-t border-stone-900/10 pt-4 first:border-t-0 first:pt-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h3 className="text-lg font-semibold text-stone-950">{item.role}</h3>
                          <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                            {item.period}
                          </p>
                        </div>
                        <p className="mt-1 text-sm font-medium text-stone-700">{item.company}</p>
                        <p className="mt-3 text-sm leading-7 text-stone-700">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-stone-900/10 bg-white/45 p-5 text-sm leading-7 text-stone-700">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                    Thesis recap
                  </p>
                  <p className="mt-3">
                    This is the concept to use if you want the site to feel like
                    a technical archive with judgment and depth.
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

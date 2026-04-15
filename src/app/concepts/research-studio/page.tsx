import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Download, Mail } from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { projects } from "@/lib/projects"
import { education, experience, site } from "@/lib/site-data"

const visualPairs = [
  {
    src: "/project-assets/jane-street/viz-pairing-matches.png",
    caption: "Solver analysis and intermediate matching diagnostics.",
  },
  {
    src: "/project-assets/jane-street-neolithic/fullnet-viz.png",
    caption: "Large-scale model structure and reverse-engineering context.",
  },
  {
    src: "/project-assets/arc-agi/transition.png",
    caption: "Debug-state transition artifact from the ARC workbench.",
  },
] as const

export default function ResearchStudioConceptPage() {
  return (
    <>
      <style>{`html, body { background: #f6f1e8 !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-[#f6f1e8] text-stone-950">
        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-4 border-b border-stone-900/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-sm text-stone-600">
              <Link
                href="/concepts"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-stone-950"
              >
                <ArrowLeft className="size-4" />
                All concepts
              </Link>
              <span className="hidden text-stone-300 lg:inline">/</span>
              <Link href="/" className="font-medium transition-colors hover:text-stone-950">
                Live site
              </Link>
            </div>

            <ConceptSwitcher
              current="research-studio"
              prefixClassName="text-stone-400"
              itemClassName="rounded-full border-stone-900/10 bg-transparent"
              activeClassName="border-stone-950 bg-stone-950 text-stone-50"
              inactiveClassName="text-stone-600 hover:border-stone-900/20 hover:text-stone-950"
            />
          </header>

          <section className="grid gap-12 py-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
            <div className="space-y-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                  Research studio
                </p>
                <h1 className="mt-5 font-heading text-5xl leading-[1.02] tracking-tight text-stone-950 sm:text-6xl lg:text-[4.8rem]">
                  Let the site read like a body of technical investigations.
                </h1>
              </div>

              <p className="max-w-lg text-lg leading-8 text-stone-700">
                This direction shifts the site away from landing-page patterns.
                It treats projects more like annotated case studies, where
                diagrams, screenshots, and slower pacing do the persuasion.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-stone-950 bg-stone-950 px-5 text-sm font-semibold text-stone-50 transition hover:bg-stone-800"
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download className="size-4" />
                  Resume
                </a>
                <a
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-stone-900/12 bg-white/70 px-5 text-sm font-semibold text-stone-950 transition hover:bg-white"
                  href={`mailto:${site.email}`}
                >
                  <Mail className="size-4" />
                  Email
                </a>
              </div>

              <div className="grid gap-3 pt-3 sm:grid-cols-2">
                {experience.slice(0, 2).map((item) => (
                  <div
                    key={`${item.company}-${item.role}`}
                    className="rounded-[1.5rem] border border-stone-900/10 bg-white/70 px-4 py-4"
                  >
                    <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                      {item.period}
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-stone-950">
                      {item.role}
                    </h2>
                    <p className="mt-1 text-sm text-stone-700">{item.company}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {visualPairs.map((visual, index) => (
                <figure
                  key={visual.src}
                  className="overflow-hidden rounded-[2rem] border border-stone-900/10 bg-white/80 shadow-[0_18px_45px_rgba(41,37,36,0.06)]"
                >
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={visual.src}
                      alt={visual.caption}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 46vw, 100vw"
                    />
                  </div>
                  <figcaption className="px-5 py-4 text-sm leading-7 text-stone-700">
                    <span className="mr-3 font-mono text-[11px] uppercase tracking-[0.22em] text-stone-500">
                      0{index + 1}
                    </span>
                    {visual.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="grid gap-5 border-t border-stone-900/10 py-12 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <article
                key={project.slug}
                className="rounded-[2rem] border border-stone-900/10 bg-white/78 p-6 shadow-[0_18px_45px_rgba(41,37,36,0.05)]"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                  {project.period}
                </p>
                <h2 className="mt-3 font-heading text-3xl tracking-tight text-stone-950">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-stone-700">{project.role}</p>
                <p className="mt-4 text-sm leading-7 text-stone-700">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-stone-100 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-stone-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </section>

          <section className="grid gap-8 border-t border-stone-900/10 py-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stone-500">
                Why this is interesting
              </p>
              <h2 className="mt-4 max-w-2xl font-heading text-4xl tracking-tight text-stone-950 sm:text-5xl">
                Better for reverse engineering, AI experiments, and project pages with actual artifacts.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-stone-700">
                This concept gives visuals a real role in the page structure. It
                makes your public research projects feel substantial instead of
                compressing them into the same pattern as private client work.
              </p>
            </div>

            <div className="rounded-[2rem] border border-stone-900/10 bg-white/78 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">
                Education snapshot
              </p>
              <div className="mt-5 space-y-5">
                {education.map((item) => (
                  <div key={`${item.school}-${item.degree}`}>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-stone-950">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-stone-700">{item.school}</p>
                    <p className="mt-1 text-sm text-stone-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

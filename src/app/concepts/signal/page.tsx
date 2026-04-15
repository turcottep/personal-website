import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Download, Mail } from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { projects } from "@/lib/projects"
import { highlights, site, strengths } from "@/lib/site-data"

const covers = {
  chart: "/project-assets/jane-street/viz-sa-ordering.png",
  graph: "/project-assets/jane-street-neolithic/approaches-viz.png",
  arc: "/project-assets/arc-agi/prediction.png",
} as const

export default function SignalConceptPage() {
  return (
    <>
      <style>{`html, body { background: #f4f7fb !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-[#f4f7fb] text-slate-950">
        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-5 sm:px-6 lg:px-8">
          <header className="sticky top-0 z-40 rounded-[1.6rem] border border-slate-900/8 bg-white/85 px-4 py-3 shadow-[0_16px_40px_rgba(15,23,42,0.06)] backdrop-blur-xl sm:px-5">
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
                  Live site
                </Link>
              </div>

              <ConceptSwitcher
                current="signal"
                prefixClassName="text-slate-400"
                itemClassName="border-slate-900/10 bg-transparent"
                activeClassName="border-slate-950 bg-slate-950 text-white"
                inactiveClassName="text-slate-600 hover:border-slate-900/20 hover:text-slate-950"
              />
            </div>
          </header>

          <section className="grid gap-6 py-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(24rem,0.95fr)] lg:py-10">
            <div className="rounded-[2rem] border border-slate-900/8 bg-[linear-gradient(135deg,#ffffff_0%,#eef5ff_100%)] p-7 shadow-[0_22px_60px_rgba(15,23,42,0.07)] sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-700/75">
                Signal concept
              </p>
              <h1 className="mt-5 max-w-4xl font-heading text-5xl tracking-tight text-slate-950 sm:text-6xl lg:text-[4.7rem]">
                Make the site feel like a high-end product, not a stack of cards.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                This direction leans into product analytics: sharper grids,
                stronger evidence blocks, cleaner surfaces, and project previews
                that feel closer to live systems than to a generic portfolio.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
                  href={site.resume}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download className="size-4" />
                  Resume
                </a>
                <a
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-900/10 bg-white px-5 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
                  href={`mailto:${site.email}`}
                >
                  <Mail className="size-4" />
                  Email
                </a>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {highlights.slice(0, 3).map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.4rem] border border-slate-900/8 bg-white px-4 py-4"
                  >
                    <p className="font-heading text-3xl tracking-tight text-slate-950">
                      {item.value}
                    </p>
                    <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700/70">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-slate-900/8 bg-slate-950 shadow-[0_22px_60px_rgba(15,23,42,0.12)]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 text-xs uppercase tracking-[0.24em] text-slate-400">
                <span>Project signal</span>
                <span>{site.role}</span>
              </div>
              <div className="relative aspect-[1.08/1]">
                <Image
                  src={covers.chart}
                  alt="Signal concept preview graph"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.05),rgba(2,6,23,0.76))]" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[1.2rem] border border-white/12 bg-slate-950/85 p-4 backdrop-blur-sm">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-sky-300/70">
                        Direction
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-200">
                        Stronger project covers and proof-led section pacing.
                      </p>
                    </div>
                    <div className="rounded-[1.2rem] border border-white/12 bg-slate-950/85 p-4 backdrop-blur-sm">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-sky-300/70">
                        Tone
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-200">
                        Product-minded, current, technical, but still recruiter-friendly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div className="rounded-[2rem] border border-slate-900/8 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
                Why it works
              </p>
              <div className="mt-6 space-y-4">
                {strengths.map((strength, index) => (
                  <div
                    key={strength.title}
                    className="rounded-[1.4rem] border border-slate-900/8 bg-slate-50 px-4 py-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-700/70">
                      0{index + 1}
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-slate-950">
                      {strength.title}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {strength.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {projects.slice(0, 3).map((project, index) => {
                const image = [covers.graph, covers.arc, covers.chart][index] ?? covers.chart

                return (
                  <article
                    key={project.slug}
                    className="grid overflow-hidden rounded-[2rem] border border-slate-900/8 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.05)] md:grid-cols-[15rem_minmax(0,1fr)]"
                  >
                    <div className="relative min-h-56">
                      <Image
                        src={image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 768px) 240px, 100vw"
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                          {project.period}
                        </p>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600">
                          {project.visibility}
                        </span>
                      </div>
                      <h2 className="mt-3 font-heading text-3xl tracking-tight text-slate-950">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-sm font-medium text-slate-700">
                        {project.role}
                      </p>
                      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
                        {project.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.stack.slice(0, 5).map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-slate-900/8 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-slate-600"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

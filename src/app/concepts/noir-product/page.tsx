import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Download, Mail } from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { projects } from "@/lib/projects"
import { site } from "@/lib/site-data"

const featured = [
  {
    slug: "solana-nft-arbitrage-engine",
    image: "/project-assets/exotec/apple-route-report.png",
  },
  {
    slug: "jane-street-neolithic-reverse-engineering",
    image: "/project-assets/jane-street-neolithic/fullnet-viz.png",
  },
  {
    slug: "arc-agi-agent-workbench",
    image: "/project-assets/arc-agi/transition.png",
  },
] as const

export default function NoirProductConceptPage() {
  return (
    <>
      <style>{`html, body { background: #0f1012 !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-[#0f1012] text-stone-200">
        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-sm text-stone-400">
              <Link
                href="/concepts"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-stone-100"
              >
                <ArrowLeft className="size-4" />
                All concepts
              </Link>
              <span className="text-stone-700">/</span>
              <Link href="/" className="font-medium transition-colors hover:text-stone-100">
                Live site
              </Link>
            </div>

            <ConceptSwitcher
              current="noir-product"
              prefixClassName="text-stone-500"
              itemClassName="border-white/10 bg-transparent"
              activeClassName="border-amber-200/30 bg-amber-200/12 text-amber-50"
              inactiveClassName="text-stone-400 hover:border-white/18 hover:text-stone-100"
            />
          </header>

          <section className="grid gap-8 py-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-end lg:py-16">
            <div className="space-y-6">
              <p className="text-[11px] uppercase tracking-[0.32em] text-amber-100/55">
                Noir product
              </p>
              <h1 className="max-w-xl font-heading text-5xl leading-[0.98] tracking-tight text-stone-50 sm:text-6xl lg:text-[5rem]">
                A dark concept built around atmosphere and featured work.
              </h1>
              <p className="max-w-lg text-lg leading-8 text-stone-400">
                This is not a darker version of the same portfolio. It uses a
                small number of oversized project spotlights, quieter chrome,
                and stronger imagery to feel more like a premium product brand.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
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
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/12 px-5 text-sm font-semibold text-stone-100 transition hover:bg-white/6"
                  href={`mailto:${site.email}`}
                >
                  <Mail className="size-4" />
                  Email
                </a>
              </div>
            </div>

            <div className="relative min-h-[26rem] overflow-hidden rounded-[2.2rem] border border-white/8 bg-[#17181b] shadow-[0_28px_90px_rgba(0,0,0,0.35)]">
              <Image
                src="/project-assets/jane-street-neolithic/approaches-viz.png"
                alt="Noir concept hero visual"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(15,16,18,0.35),rgba(15,16,18,0.8))]" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.28em] text-amber-100/60">
                  Featured posture
                </p>
                <p className="mt-3 max-w-xl text-base leading-7 text-stone-200">
                  Instead of listing everything equally, this layout lets a few
                  projects carry the visual identity of the site.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-6 border-t border-white/8 py-10">
            {featured.map((item, index) => {
              const project = projects.find((entry) => entry.slug === item.slug)

              if (!project) return null

              return (
                <article
                  key={item.slug}
                  className="grid gap-0 overflow-hidden rounded-[2rem] border border-white/8 bg-[#17181b] shadow-[0_22px_70px_rgba(0,0,0,0.22)] lg:grid-cols-2"
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                    <div className="relative min-h-[22rem] lg:min-h-full">
                      <Image
                        src={item.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,18,0.05),rgba(15,16,18,0.48))]" />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-7 sm:p-10">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-amber-100/55">
                      Featured 0{index + 1}
                    </p>
                    <h2 className="mt-4 font-heading text-4xl tracking-tight text-stone-50 sm:text-5xl">
                      {project.title}
                    </h2>
                    <p className="mt-3 text-sm font-medium text-stone-300">
                      {project.role}
                    </p>
                    <p className="mt-5 max-w-xl text-base leading-8 text-stone-400">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-stone-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-amber-100 transition-colors hover:text-white"
                    >
                      View case study
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </section>

          <section className="grid gap-6 border-t border-white/8 py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-stone-500">
                Secondary index
              </p>
              <h2 className="mt-4 font-heading text-4xl tracking-tight text-stone-50">
                Everything else stays quieter.
              </h2>
            </div>
            <div className="divide-y divide-white/8 border-y border-white/8">
              {projects
                .filter((project) => !featured.some((entry) => entry.slug === project.slug))
                .slice(0, 5)
                .map((project) => (
                  <div key={project.slug} className="flex flex-wrap items-center justify-between gap-4 py-4">
                    <div>
                      <p className="text-sm font-semibold text-stone-100">{project.title}</p>
                      <p className="mt-1 text-sm text-stone-500">{project.role}</p>
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500">
                      {project.period}
                    </p>
                  </div>
                ))}
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

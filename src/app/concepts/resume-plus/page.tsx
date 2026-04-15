import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Download, Mail, Phone } from "lucide-react"

import { ConceptSwitcher } from "@/components/concepts/concept-switcher"
import { projects } from "@/lib/projects"
import { education, experience, site, skillGroups } from "@/lib/site-data"

const projectVisuals: Record<string, string> = {
  "solana-nft-arbitrage-engine": "/project-assets/exotec/apple-route-report.png",
  "jane-street-model-reconstruction": "/project-assets/jane-street/viz-pairing-matches.png",
  "jane-street-neolithic-reverse-engineering": "/project-assets/jane-street-neolithic/approaches-viz.png",
  "arc-agi-agent-workbench": "/project-assets/arc-agi/prediction.png",
  "exotec-snakebird-ai-workbench": "/project-assets/exotec/test-results-report.png",
}

export default function ResumePlusConceptPage() {
  return (
    <>
      <style>{`html, body { background: #fbfaf7 !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-[#fbfaf7] text-stone-950">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-20 pt-6 sm:px-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14 lg:px-8">
          <aside className="lg:sticky lg:top-6 lg:h-fit">
            <div className="border-b border-stone-900/10 pb-5">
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
            </div>

            <div className="border-b border-stone-900/10 py-6">
              <p className="font-heading text-4xl tracking-tight text-stone-950">
                {site.name}
              </p>
              <p className="mt-2 text-sm font-medium uppercase tracking-[0.22em] text-stone-500">
                {site.role}
              </p>
              <p className="mt-4 text-sm leading-7 text-stone-700">
                Recruiter-first concept: less landing page, more premium resume
                system.
              </p>
            </div>

            <div className="border-b border-stone-900/10 py-6 text-sm text-stone-700">
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                    Availability
                  </p>
                  <p className="mt-1 leading-6">{site.availability}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                    Location
                  </p>
                  <p className="mt-1 leading-6">{site.location}</p>
                </div>
                <a href={`mailto:${site.email}`} className="block transition-colors hover:text-stone-950">
                  {site.email}
                </a>
                <a href="tel:+18196405828" className="block transition-colors hover:text-stone-950">
                  {site.phone}
                </a>
              </div>
            </div>

            <div className="py-6">
              <ConceptSwitcher
                current="resume-plus"
                className="items-start"
                prefixClassName="text-stone-400"
                itemClassName="rounded-none border-stone-900/10 bg-transparent"
                activeClassName="border-stone-950 bg-stone-950 text-stone-50"
                inactiveClassName="text-stone-600 hover:border-stone-900/20 hover:text-stone-950"
              />
            </div>
          </aside>

          <div>
            <section className="border-b border-stone-900/10 pb-10 pt-2 lg:pt-8">
              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-stone-500">
                    Resume+ concept
                  </p>
                  <h1 className="mt-5 max-w-4xl font-heading text-5xl tracking-tight text-stone-950 sm:text-6xl lg:text-[5rem]">
                    A cleaner hiring page built around proof, not decoration.
                  </h1>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
                    This version drops cards, metrics strips, and landing-page
                    polish. It behaves more like a sharp digital resume with
                    stronger project evidence and a stricter reading flow.
                  </p>
                </div>

                <div className="grid gap-3 self-start pt-1">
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
                    className="inline-flex h-11 items-center gap-2 border border-stone-900/10 px-4 text-sm font-semibold text-stone-950 transition hover:bg-white"
                    href={`mailto:${site.email}`}
                  >
                    <Mail className="size-4" />
                    Email
                  </a>
                  <a
                    className="inline-flex h-11 items-center gap-2 border border-stone-900/10 px-4 text-sm font-semibold text-stone-950 transition hover:bg-white"
                    href="tel:+18196405828"
                  >
                    <Phone className="size-4" />
                    Call
                  </a>
                </div>
              </div>
            </section>

            <section className="border-b border-stone-900/10 py-10">
              <div className="grid gap-6 lg:grid-cols-[11rem_minmax(0,1fr)]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500">
                    Selected work
                  </p>
                </div>
                <div className="divide-y divide-stone-900/10 border-y border-stone-900/10">
                  {projects.slice(0, 6).map((project) => (
                    <article
                      key={project.slug}
                      className="grid gap-4 py-6 lg:grid-cols-[5rem_minmax(0,1fr)_10rem] lg:items-start"
                    >
                      <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                        {project.period}
                      </p>

                      <div>
                        <h2 className="text-3xl font-semibold tracking-tight text-stone-950">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="transition-colors hover:text-stone-700"
                          >
                            {project.title}
                          </Link>
                        </h2>
                        <p className="mt-2 text-sm font-medium text-stone-700">
                          {project.role}
                        </p>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-700">
                          {project.summary}
                        </p>
                        <p className="mt-4 border-l border-stone-900/12 pl-4 text-sm leading-7 text-stone-600">
                          {project.outcomes[0]}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-stone-500">
                          {project.stack.slice(0, 5).map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>

                      <div className="relative hidden aspect-[4/5] overflow-hidden border border-stone-900/10 bg-stone-100 lg:block">
                        <Image
                          src={projectVisuals[project.slug] ?? "/project-assets/arc-agi/before.png"}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="160px"
                        />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="grid gap-10 border-b border-stone-900/10 py-10 lg:grid-cols-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500">
                  Experience
                </p>
                <div className="mt-6 space-y-5">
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

              <div className="grid gap-10 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500">
                    Education
                  </p>
                  <div className="mt-6 space-y-5">
                    {education.map((item) => (
                      <div key={`${item.school}-${item.degree}`} className="border-t border-stone-900/10 pt-4 first:border-t-0 first:pt-0">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-stone-500">
                          {item.period}
                        </p>
                        <h3 className="mt-2 text-base font-semibold text-stone-950">
                          {item.degree}
                        </h3>
                        <p className="text-sm text-stone-700">{item.school}</p>
                        <p className="mt-2 text-sm text-stone-600">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500">
                    Skills
                  </p>
                  <div className="mt-6 space-y-5">
                    {skillGroups.map((group) => (
                      <div key={group.title} className="border-t border-stone-900/10 pt-4 first:border-t-0 first:pt-0">
                        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-800">
                          {group.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-stone-700">
                          {group.items.join(" / ")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  )
}

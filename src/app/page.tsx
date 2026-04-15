import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Download, Mail, Phone } from "lucide-react"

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
  { label: "Approach", href: "#approach" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const

const featuredProjectMeta = {
  "jane-street-model-reconstruction": {
    image: "/project-assets/jane-street/viz-pairing-matches.png",
    thesis:
      "Recovered the original network by solving matching and ordering as separate engineering problems.",
  },
  "jane-street-neolithic-reverse-engineering": {
    image: "/project-assets/jane-street-neolithic/fullnet-viz.png",
    thesis:
      "Turned an opaque sparse network into something interpretable enough to attack at the right abstraction level.",
    thin: true,
  },
  "arc-agi-agent-workbench": {
    image: "/project-assets/arc-agi/transition.png",
    thesis:
      "Built an agent research loop where prediction artifacts and transitions are part of the evaluation, not hidden behind a score.",
  },
  "exotec-snakebird-ai-workbench": {
    image: "/project-assets/exotec/apple-route-report.png",
    thesis:
      "Built a competitive AI sandbox with repeatable local simulation, replay tooling, and benchmark reports.",
  },
} as const

const featuredProjects = projects.filter(
  (project) => project.slug in featuredProjectMeta
)

const additionalProjects = projects.filter(
  (project) => !(project.slug in featuredProjectMeta)
)

export default function Home() {
  return (
    <>
      <style>{`html, body { background: #f5efe4 !important; background-image: none !important; }`}</style>

      <main className="min-h-screen bg-[#f5efe4] text-zinc-950">
        <div className="mx-auto flex w-full max-w-6xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
          <header className="sticky top-0 z-30 border-b border-zinc-900/10 bg-[rgba(245,239,228,0.92)] py-4 backdrop-blur">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-base font-semibold tracking-tight text-zinc-950">
                  {site.name}
                </p>
                <p className="text-sm text-zinc-600">{site.role}</p>
              </div>

              <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-600">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="transition-colors hover:text-zinc-950"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </header>

          <article className="py-10">
            <section className="border-b border-zinc-900/10 pb-12">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_13rem]">
                <p className="font-mono text-sm text-zinc-500">01</p>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                    {site.name}
                  </p>
                  <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] text-zinc-950 sm:text-6xl lg:text-[5rem]">
                    AI developer.
                  </h1>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">
                    I build AI products, automation systems, and fast web
                    applications. My best work usually sits where product
                    judgment and technical depth have to meet.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-700">
                    <span>{site.location}</span>
                    <a
                      href={`mailto:${site.email}`}
                      className="transition-colors hover:text-zinc-950"
                    >
                      {site.email}
                    </a>
                    <a
                      href="tel:+18196405828"
                      className="transition-colors hover:text-zinc-950"
                    >
                      {site.phone}
                    </a>
                  </div>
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
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 px-1 text-sm font-semibold text-zinc-700 transition hover:text-zinc-950"
                    href={site.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                    <ArrowUpRight className="size-4" />
                  </a>
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 px-1 text-sm font-semibold text-zinc-700 transition hover:text-zinc-950"
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </section>

            <section id="work" className="scroll-mt-24 border-b border-zinc-900/10 py-12">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)]">
                <p className="font-mono text-sm text-zinc-500">02</p>

                <div>
                  <div className="max-w-2xl">
                    <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                      Selected work
                    </p>
                    <p className="mt-4 text-base leading-8 text-zinc-700">
                      A mix of public technical investigations and production
                      work. Each project opens into a dedicated case study.
                    </p>
                  </div>

                  <div className="mt-8 space-y-6">
                    {featuredProjects.map((project) => {
                      const meta = featuredProjectMeta[project.slug as keyof typeof featuredProjectMeta]
                      const isThin = "thin" in meta && meta.thin

                      return (
                        <article
                          key={project.slug}
                          className="border border-zinc-900/8 bg-[#f5efe4] px-3 py-3 transition-colors hover:bg-[#f7f1e7] sm:px-4 sm:py-4"
                        >
                          <div
                            className={`grid gap-5 lg:items-start lg:gap-6 ${
                              isThin
                                ? "lg:grid-cols-[minmax(22rem,1fr)_minmax(19rem,0.95fr)]"
                                : "lg:grid-cols-[minmax(22rem,1fr)_minmax(19rem,0.95fr)]"
                            }`}
                          >
                            <div className={isThin ? "min-w-0 pt-2" : "min-w-0"}>
                              <Image
                                src={meta.image}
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
                                {meta.thesis}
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

                  <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
                    <div className="border-t border-zinc-900/10 pt-6">
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                        Additional work
                      </p>
                      <div className="mt-4 divide-y divide-zinc-900/10 border-y border-zinc-900/10">
                        {additionalProjects.map((project) => (
                          <div
                            key={project.slug}
                            className="grid gap-3 py-4 md:grid-cols-[7rem_minmax(0,1fr)_10rem] md:items-start"
                          >
                            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                              {project.period}
                            </p>
                            <div>
                              <p className="text-lg font-semibold text-zinc-950">
                                {project.title}
                              </p>
                              <p className="mt-1 text-sm text-zinc-700">
                                {project.role}
                              </p>
                              <p className="mt-2 text-sm leading-7 text-zinc-600">
                                {project.summary}
                              </p>
                            </div>
                            <div className="md:justify-self-end">
                              <Link
                                href={`/projects/${project.slug}`}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 transition-colors hover:text-zinc-700"
                              >
                                Read case study
                                <ArrowUpRight className="size-4" />
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border border-zinc-900/10 bg-white p-5 text-sm text-zinc-700">
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                        Proof
                      </p>
                      <div className="mt-4 space-y-4">
                        {highlights.slice(0, 3).map((highlight) => (
                          <div key={highlight.label}>
                            <p className="text-2xl font-semibold tracking-tight text-zinc-950">
                              {highlight.value}
                            </p>
                            <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                              {highlight.label}
                            </p>
                            <p className="mt-2 leading-6 text-zinc-600">
                              {highlight.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="approach" className="scroll-mt-24 border-b border-zinc-900/10 py-12">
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
                    engineering quality, especially in AI-heavy or
                    systems-heavy work.
                  </p>
                </div>
              </div>
            </section>

            <section id="experience" className="scroll-mt-24 border-b border-zinc-900/10 py-12">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_18rem]">
                <p className="font-mono text-sm text-zinc-500">04</p>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                    Experience
                  </p>
                  <div className="mt-5 space-y-5">
                    {experience.map((item) => (
                      <div
                        key={`${item.company}-${item.role}`}
                        className="border-t border-zinc-900/10 pt-4 first:border-t-0 first:pt-0"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h3 className="text-lg font-semibold text-zinc-950">
                            {item.role}
                          </h3>
                          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                            {item.period}
                          </p>
                        </div>
                        <p className="mt-1 text-sm font-medium text-zinc-700">
                          {item.company}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-zinc-700">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div id="education" className="border border-zinc-900/10 bg-white p-5 text-sm text-zinc-700">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    Education
                  </p>
                  <div className="mt-4 space-y-5">
                    {education.map((item) => (
                      <div key={`${item.school}-${item.degree}`}>
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                          {item.period}
                        </p>
                        <h3 className="mt-2 text-base font-semibold text-zinc-950">
                          {item.degree}
                        </h3>
                        <p className="text-sm text-zinc-700">{item.school}</p>
                        <p className="mt-2 leading-6 text-zinc-600">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="border-b border-zinc-900/10 py-12">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)]">
                <p className="font-mono text-sm text-zinc-500">05</p>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                    Skills
                  </p>
                  <div className="mt-5 grid gap-6 md:grid-cols-3">
                    {skillGroups.map((group) => (
                      <div key={group.title}>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-800">
                          {group.title}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-zinc-700">
                          {group.items.join(" / ")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section id="contact" className="scroll-mt-24 py-12">
              <div className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)_18rem]">
                <p className="font-mono text-sm text-zinc-500">06</p>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
                    Contact
                  </p>
                  <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-zinc-950 sm:text-5xl">
                    If you need someone who can move between product, AI, and backend systems, let&apos;s talk.
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-700">
                    I enjoy work where strong product thinking matters just as much as implementation quality, especially when AI features need to ship as solid products.
                  </p>
                </div>

                <div className="border border-zinc-900/10 bg-white p-5 text-sm leading-7 text-zinc-700">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                    Reach out
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-zinc-950 transition-colors hover:text-zinc-700"
                  >
                    <Mail className="size-4" />
                    {site.email}
                  </a>
                  <a
                    href="tel:+18196405828"
                    className="mt-3 inline-flex items-center gap-2 font-semibold text-zinc-950 transition-colors hover:text-zinc-700"
                  >
                    <Phone className="size-4" />
                    {site.phone}
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 font-semibold text-zinc-950 transition-colors hover:text-zinc-700"
                  >
                    LinkedIn
                    <ArrowUpRight className="size-4" />
                  </a>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 font-semibold text-zinc-950 transition-colors hover:text-zinc-700"
                  >
                    GitHub
                    <ArrowUpRight className="size-4" />
                  </a>
                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 font-semibold text-zinc-950 transition-colors hover:text-zinc-700"
                  >
                    <Download className="size-4" />
                    View resume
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

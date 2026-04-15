import Link from "next/link";
import Image from "next/image";

import { ArrowLeft, ArrowUpRight, Download, Mail } from "lucide-react";

import { ConceptSwitcher } from "@/components/concepts/concept-switcher";
import { projects } from "@/lib/projects";
import { education, experience, site, skillGroups } from "@/lib/site-data";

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
] as const;

export default function MinimalConceptPage() {
  return (
    <main className="min-h-screen bg-[#E6E6E6] text-[#181918]">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-6 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-30 border-b border-[#7F7E7E] bg-[rgba(247,247,244,0.92)] py-4 backdrop-blur">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600">
              <Link
                href="/concepts"
                className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#181918]"
              >
                <ArrowLeft className="size-4" />
                All concepts
              </Link>
              <span className="hidden text-zinc-300 lg:inline">/</span>
              <Link href="/" className="font-medium transition-colors hover:text-[#181918]">
                Current site
              </Link>
            </div>

            <ConceptSwitcher
              current="minimal-custom"
              prefixClassName="text-zinc-400"
              itemClassName="rounded-none border-[#7F7E7E] bg-transparent"
              activeClassName="border-zinc-950 bg-zinc-950 text-white"
              inactiveClassName="text-[#181918] hover:border-zinc-900/25 hover:text-[#181918]"
            />
          </div>
        </header>

        <section className="grid gap-10 border-b border-[#7F7E7E] py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
              Premium minimal / Swiss concept
            </p>
            <h1 className="mt-6 max-w-5xl text-6xl font-semibold leading-[0.92] tracking-[-0.06em] text-[#181918] sm:text-7xl lg:text-[5.8rem]">
              <span className="font-normal">Philippe</span>
              <br />
              <span>Turcotte</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#181918]">
              This version strips back the warm glass treatment and lets spacing, hierarchy, and alignment do most of
              the work.
            </p>
          </div>

          <div className="grid gap-6 border-t border-[#7F7E7E] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">Role</p>
              <p className="mt-2 text-base font-medium text-[#181918]">{site.role}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">Location</p>
              <p className="mt-2 text-base font-medium text-[#181918]">{site.location}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">Availability</p>
              <p className="mt-2 text-base font-medium text-[#181918]">{site.availability}</p>
            </div>
          </div>
        </section>

        <section className="flex flex-wrap items-center gap-4 border-b border-[#7F7E7E] py-6">
          <a
            className="inline-flex h-11 items-center gap-2 border border-zinc-950 bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800"
            href={site.resume}
            target="_blank"
            rel="noreferrer"
          >
            <Download className="size-4" />
            Resume
          </a>
          <a
            className="inline-flex h-11 items-center gap-2 border border-zinc-900/12 px-5 text-sm font-semibold text-[#181918] transition hover:bg-white"
            href={`mailto:${site.email}`}
          >
            <Mail className="size-4" />
            Email
          </a>
          <a
            className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-[#181918] transition hover:text-[#181918]"
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
            <ArrowUpRight className="size-4" />
          </a>
        </section>

        <section className="border-b border-[#7F7E7E] py-10">
          <div className="space-y-8">
            {investigations.map((item, index) => {
              const project = projects.find((entry) => entry.slug === item.slug);

              if (!project) return null;

              return (
                <div
                  key={item.slug}
                  className="grid gap-8 lg:grid-cols-[4.5rem_minmax(0,1fr)]"
                >
                  <div className="font-mono text-sm text-zinc-500">
                    <p>{index.toString().padStart(2, "0")}</p>
                  </div>
                  <section
                    className="grid lg:grid-cols-[minmax(0,1fr)_16rem] border border-[#7F7E7E] p-5 lg:gap-8"
                  >
                    <figure className="">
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

                    <div className="border-l border-[#7F7E7E] p-5 pr-0 flex flex-col justify-between">
                      {/* <div className="flex flex-col justify-around h-full"> */}
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                        {project.period}
                      </p>
                      <h2 className=" text-3xl font-semibold tracking-[-0.03em] text-zinc-950">
                        <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-zinc-700">
                          {project.title}
                        </Link>
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-zinc-700">{item.signal}</p>
                      <p className="mt-4 text-sm font-medium text-zinc-700">{project.role}</p>
                      {/* </div> */}
                      <Link
                        href={`/projects/${project.slug}`}
                        className="mt-6 inline-flex h-11 items-center justify-center gap-2 self-start border border-zinc-950  px-4 text-sm font-semibold text-zinc-950 shadow-[0_1px_0_rgba(24,25,24,0.08)] transition hover:bg-zinc-950 hover:text-white mx-auto"
                      >
                        Read case study
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </div>
                  </section>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-8 border-t border-[#7F7E7E] py-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">Experience</p>
            <div className="mt-6 space-y-5">
              {experience.map((item) => (
                <div
                  key={`${item.company}-${item.role}`}
                  className="border-t border-[#7F7E7E] pt-4 first:border-t-0 first:pt-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold text-[#181918]">{item.role}</h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">{item.period}</p>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#181918]">{item.company}</p>
                  <p className="mt-3 text-sm leading-7 text-[#181918]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:col-span-7 lg:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">Education</p>
              <div className="mt-6 space-y-5">
                {education.map((item) => (
                  <div
                    key={`${item.school}-${item.degree}`}
                    className="border-t border-[#7F7E7E] pt-4 first:border-t-0 first:pt-0"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">{item.period}</p>
                    <h3 className="mt-2 text-base font-semibold text-[#181918]">{item.degree}</h3>
                    <p className="text-sm text-[#181918]">{item.school}</p>
                    <p className="mt-2 text-sm text-zinc-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">Skills</p>
              <div className="mt-6 space-y-5">
                {skillGroups.map((group) => (
                  <div key={group.title} className="border-t border-[#7F7E7E] pt-4 first:border-t-0 first:pt-0">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-800">{group.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#181918]">{group.items.join(" / ")}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 border-t border-[#7F7E7E] py-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">Contact</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-[#181918] sm:text-5xl">
              Same story, reduced to structure, spacing, and contrast.
            </h2>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <a
              href={`mailto:${site.email}`}
              className="block border-b border-[#7F7E7E] pb-3 text-sm font-medium text-[#181918] transition-colors hover:text-[#181918]"
            >
              {site.email}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="block border-b border-[#7F7E7E] pb-3 text-sm font-medium text-[#181918] transition-colors hover:text-[#181918]"
            >
              LinkedIn
            </a>
            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer"
              className="block border-b border-[#7F7E7E] pb-3 text-sm font-medium text-[#181918] transition-colors hover:text-[#181918]"
            >
              Resume PDF
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

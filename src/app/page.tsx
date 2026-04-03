import Link from "next/link"
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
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
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const

const ctaBaseClass =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-all outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"

export default function Home() {
  return (
    <main className="relative flex-1 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(circle_at_top,_rgba(180,83,9,0.14),_transparent_42%),radial-gradient(circle_at_85%_12%,_rgba(161,98,7,0.14),_transparent_22%)]"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col px-5 pb-20 sm:px-6 lg:px-8">
        <header className="sticky top-0 z-30 -mx-5 border-b border-white/50 bg-[rgba(255,251,245,0.7)] px-5 py-4 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <div>
              <p className="font-heading text-xl font-semibold tracking-tight text-foreground">
                {site.name}
              </p>
              <p className="text-sm text-muted-foreground">{site.role}</p>
            </div>

            <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  className="transition-colors hover:text-foreground"
                  href={item.href}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <section className="grid gap-8 py-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.9fr)] lg:gap-12 lg:py-20">
          <div className="animate-fade-up space-y-8">
            <Badge
              variant="outline"
              className="border-amber-800/15 bg-white/70 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-amber-900"
            >
              {site.availability}
            </Badge>

            <div className="space-y-5">
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-800/75">
                Based in {site.location}
              </p>
              <h1 className="max-w-3xl font-heading text-5xl leading-[0.95] tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl">
                I build AI products, fast web apps, and systems that hold up
                under pressure.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                I am finishing a master&apos;s degree in Artificial Intelligence
                while building software across product engineering, automation,
                and high-performance backend systems. I am looking for a team
                where I can ship useful things quickly and keep learning fast.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                className={cn(
                  ctaBaseClass,
                  "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
                  "rounded-full px-5 text-sm font-semibold shadow-[0_14px_35px_rgba(180,83,9,0.18)]"
                )}
                href={site.resume}
                target="_blank"
                rel="noreferrer"
              >
                <Download className="size-4" />
                Resume
              </a>
              <a
                className={cn(
                  ctaBaseClass,
                  "border-amber-900/15 text-foreground hover:bg-muted",
                  "rounded-full border-amber-900/15 bg-white/75 px-5 text-sm font-semibold"
                )}
                href={`mailto:${site.email}`}
              >
                <Mail className="size-4" />
                Email me
              </a>
              <a
                className={cn(
                  ctaBaseClass,
                  "border-transparent bg-transparent text-amber-900 hover:bg-amber-950/5",
                  "rounded-full px-5 text-sm font-semibold text-amber-900 hover:bg-amber-950/5"
                )}
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <ArrowUpRight className="size-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-amber-800" />
                {site.location}
              </span>
              <a
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                href={`mailto:${site.email}`}
              >
                <Mail className="size-4 text-amber-800" />
                {site.email}
              </a>
              <a
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                href="tel:+18196405828"
              >
                <Phone className="size-4 text-amber-800" />
                {site.phone}
              </a>
            </div>
          </div>

          <div className="animate-fade-up rounded-[2rem] border border-white/60 bg-white/72 p-6 shadow-[0_24px_70px_rgba(88,55,20,0.08)] backdrop-blur-xl [animation-delay:120ms] sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-amber-800/70">
                  At a glance
                </p>
                <h2 className="mt-2 font-heading text-3xl tracking-tight text-foreground">
                  What I bring to a team
                </h2>
              </div>
              <Badge className="rounded-full bg-amber-900 text-amber-50">
                Open to roles
              </Badge>
            </div>

            <div className="mt-8 space-y-5">
              {strengths.map((strength, index) => (
                <div
                  key={strength.title}
                  className="animate-fade-up rounded-[1.4rem] border border-amber-900/10 bg-amber-50/55 p-4"
                  style={{ animationDelay: `${180 + index * 80}ms` }}
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {strength.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {strength.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="animate-fade-up py-6 [animation-delay:220ms]">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="rounded-[1.75rem] border border-white/55 bg-white/68 p-5 shadow-[0_14px_40px_rgba(88,55,20,0.06)] backdrop-blur-xl"
              >
                <p className="font-heading text-4xl tracking-tight text-foreground">
                  {highlight.value}
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-800/75">
                  {highlight.label}
                </p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {highlight.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="scroll-mt-28 py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-800/75">
              Selected work
            </p>
            <h2 className="font-heading text-4xl tracking-tight text-foreground sm:text-5xl">
              Recent projects with real operating constraints.
            </h2>
            <p className="text-lg leading-8 text-muted-foreground">
              This mix includes private client work and public research-style
              projects. Each case study focuses on the problem, the technical
              approach, and the outcome rather than just a list of tools.
            </p>
          </div>

          <div className="mt-10 grid gap-5 xl:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="animate-fade-up rounded-[2rem] border border-white/55 bg-white/74 p-6 shadow-[0_18px_55px_rgba(88,55,20,0.06)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-800/75">
                      {project.period}
                    </p>
                    <h3 className="mt-2 font-heading text-3xl tracking-tight text-foreground">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-amber-800"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-foreground/80">
                      {project.role}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-amber-900/15 bg-amber-50/80 text-amber-900"
                  >
                    {project.visibility}
                  </Badge>
                </div>

                <p className="mt-5 text-base leading-7 text-muted-foreground">
                  {project.summary}
                </p>

                <ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
                  {project.outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-3">
                      <span className="mt-2 size-2 shrink-0 rounded-full bg-amber-700/75" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <Badge
                      key={item}
                      variant="secondary"
                      className="rounded-full bg-stone-900/5 px-2.5 text-stone-700"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-900 transition-colors hover:text-amber-700"
                  >
                    Read case study
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-8 py-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div id="experience" className="scroll-mt-28 space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-800/75">
              Experience
            </p>
            <h2 className="font-heading text-4xl tracking-tight text-foreground">
              A mix of startup, freelance, and performance-critical work.
            </h2>
            <p className="text-base leading-7 text-muted-foreground">
              My background spans AI product development, ecommerce
              automation, full-stack delivery, and low-latency blockchain
              systems.
            </p>
          </div>

          <div className="space-y-4">
            {experience.map((item, index) => (
              <div
                key={`${item.company}-${item.role}`}
                className="animate-fade-up rounded-[1.75rem] border border-white/55 bg-white/70 p-5 backdrop-blur-xl"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.role}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.company}</p>
                  </div>
                  <p className="text-sm font-medium text-amber-900/70">
                    {item.period}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-5 py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div id="education" className="scroll-mt-28 rounded-[2rem] border border-white/55 bg-white/74 p-6 shadow-[0_18px_55px_rgba(88,55,20,0.06)] backdrop-blur-xl">
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-800/75">
              Education
            </p>
            <div className="mt-6 space-y-6">
              {education.map((item) => (
                <div key={`${item.school}-${item.degree}`}>
                  <p className="text-sm font-medium text-amber-900/70">
                    {item.period}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {item.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.school}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/55 bg-white/74 p-6 shadow-[0_18px_55px_rgba(88,55,20,0.06)] backdrop-blur-xl">
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-800/75">
              Skills
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.title} className="space-y-3">
                  <h3 className="text-base font-semibold text-foreground">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge
                        key={item}
                        variant="outline"
                        className="rounded-full border-stone-900/10 bg-amber-50/70 px-2.5 text-stone-700"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-28 rounded-[2.2rem] border border-amber-900/10 bg-[linear-gradient(135deg,rgba(146,64,14,0.96),rgba(120,53,15,0.9))] px-6 py-10 text-amber-50 shadow-[0_26px_65px_rgba(120,53,15,0.24)] sm:px-8 lg:px-10"
        >
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-100/80">
                Contact
              </p>
              <h2 className="mt-4 max-w-2xl font-heading text-4xl tracking-tight text-balance sm:text-5xl">
                If you need someone who can move between product, AI, and backend systems, let&apos;s talk.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-amber-50/82">
                I am actively looking for full-time software roles and I enjoy
                projects where strong product thinking matters just as much as
                implementation quality.
              </p>
            </div>

            <div className="space-y-3 rounded-[1.75rem] border border-white/12 bg-white/8 p-5 backdrop-blur-md">
              <a
                className="flex items-center justify-between gap-4 rounded-[1.15rem] bg-white/8 px-4 py-3 transition hover:bg-white/14"
                href={`mailto:${site.email}`}
              >
                <span>
                  <span className="block text-sm text-amber-100/70">Email</span>
                  <span className="mt-1 block font-medium text-white">
                    {site.email}
                  </span>
                </span>
                <Mail className="size-5" />
              </a>

              <a
                className="flex items-center justify-between gap-4 rounded-[1.15rem] bg-white/8 px-4 py-3 transition hover:bg-white/14"
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <span className="block text-sm text-amber-100/70">LinkedIn</span>
                  <span className="mt-1 block font-medium text-white">
                    philippe-turcotte-734a3b159
                  </span>
                </span>
                <ArrowUpRight className="size-5" />
              </a>

              <a
                className="flex items-center justify-between gap-4 rounded-[1.15rem] bg-white/8 px-4 py-3 transition hover:bg-white/14"
                href={site.resume}
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <span className="block text-sm text-amber-100/70">Resume</span>
                  <span className="mt-1 block font-medium text-white">
                    Download PDF
                  </span>
                </span>
                <Download className="size-5" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

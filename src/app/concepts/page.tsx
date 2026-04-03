import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { concepts } from "@/lib/concepts"

export default function ConceptsPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fcfaf5_0%,#f7f3ea_100%)] text-stone-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-5 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-stone-900/10 bg-white/80 p-6 shadow-[0_20px_60px_rgba(41,37,36,0.06)] backdrop-blur sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition-colors hover:text-stone-950"
            >
              <ArrowRight className="size-4 rotate-180" />
              Back to current homepage
            </Link>
            <a
              href="/resume-philippe-turcotte.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition-colors hover:text-stone-950"
            >
              Resume
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="mt-10 max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-stone-500">
              Parallel directions
            </p>
            <h1 className="mt-4 max-w-3xl font-heading text-5xl tracking-tight text-stone-950 sm:text-6xl">
              Three parallel homepage styles, isolated from your main site.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
              Each concept reuses the same content and data, but changes the
              presentation layer so you can compare visual directions safely.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {concepts.map((concept, index) => (
            <article
              key={concept.slug}
              className="rounded-[2rem] border border-stone-900/10 bg-white/70 p-6 shadow-[0_18px_50px_rgba(41,37,36,0.05)]"
            >
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-stone-500">
                0{index + 1}
              </p>
              <h2 className="mt-4 font-heading text-3xl tracking-tight text-stone-950">
                {concept.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-stone-700">
                {concept.label}
              </p>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                {concept.description}
              </p>
              <Link
                href={`/concepts/${concept.slug}`}
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-stone-950 transition-colors hover:text-stone-700"
              >
                Open concept
                <ArrowUpRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}

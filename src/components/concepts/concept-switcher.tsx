import Link from "next/link"

import { concepts, type ConceptSlug } from "@/lib/concepts"
import { cn } from "@/lib/utils"

type ConceptSwitcherProps = {
  current?: ConceptSlug
  className?: string
  itemClassName?: string
  activeClassName?: string
  inactiveClassName?: string
  prefixClassName?: string
}

export function ConceptSwitcher({
  current,
  className,
  itemClassName,
  activeClassName,
  inactiveClassName,
  prefixClassName,
}: ConceptSwitcherProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <span className={cn("text-xs uppercase tracking-[0.24em]", prefixClassName)}>
        Concepts
      </span>
      {concepts.map((concept) => {
        const isActive = concept.slug === current

        return (
          <Link
            key={concept.slug}
            href={`/concepts/${concept.slug}`}
            className={cn(
              "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
              itemClassName,
              isActive ? activeClassName : inactiveClassName
            )}
          >
            {concept.title}
          </Link>
        )
      })}
    </div>
  )
}

/* eslint-disable @next/next/no-img-element */

import type { MDXComponents } from "mdx/types"

const components: MDXComponents = {
  h1: (props) => <h1 className="font-heading mt-8 text-4xl tracking-tight text-foreground first:mt-0 sm:text-5xl" {...props} />,
  h2: (props) => <h2 className="font-heading mt-12 text-3xl tracking-tight text-foreground first:mt-0 sm:text-4xl" {...props} />,
  h3: (props) => <h3 className="mt-8 text-xl font-semibold tracking-tight text-foreground" {...props} />,
  p: (props) => <p className="mt-5 text-base leading-8 text-muted-foreground" {...props} />,
  ul: (props) => <ul className="mt-5 space-y-3 text-base leading-8 text-muted-foreground" {...props} />,
  ol: (props) => <ol className="mt-5 list-decimal space-y-3 pl-6 text-base leading-8 text-muted-foreground" {...props} />,
  li: (props) => <li className="ml-5 pl-1" {...props} />,
  a: (props) => <a className="font-medium text-amber-900 underline decoration-amber-700/40 underline-offset-4 transition-colors hover:text-amber-700" {...props} />,
  blockquote: (props) => <blockquote className="mt-6 rounded-[1.5rem] border border-amber-900/10 bg-amber-50/70 px-5 py-4 text-base leading-8 text-foreground" {...props} />,
  hr: (props) => <hr className="mt-10 border-border" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  code: (props) => <code className="rounded-md bg-stone-900/6 px-1.5 py-0.5 font-mono text-[0.95em] text-foreground" {...props} />,
  pre: (props) => <pre className="mt-6 overflow-x-auto rounded-[1.5rem] bg-stone-950 px-5 py-4 font-mono text-sm leading-7 text-stone-100" {...props} />,
  img: (props) => <img className="mt-8 w-full rounded-[1.6rem] border border-white/50 bg-white shadow-[0_18px_40px_rgba(88,55,20,0.08)]" {...props} alt={props.alt ?? ""} />,
}

export function useMDXComponents(): MDXComponents {
  return components
}

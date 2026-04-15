declare module "*.mdx" {
  import type { ComponentType } from "react";

  export const metadata: {
    slug: string;
    title: string;
    date: string;
    role: string;
    period: string;
    visibility: string;
    summary: string;
    outcomes: string[];
    stack: string[];
    order: number;
  };

  const MDXComponent: ComponentType;
  export default MDXComponent;
}

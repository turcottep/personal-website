import type { ComponentType } from "react";

import PodcastClipGeneration, {
  metadata as podcastClipGenerationMetadata,
} from "@/content/projects/automated-podcast-clip-generation.mdx";
import ArcAgiAgentWorkbench, {
  metadata as arcAgiAgentWorkbenchMetadata,
} from "@/content/projects/arc-agi-agent-workbench.mdx";
import ExotecSnakebirdAiWorkbench, {
  metadata as exotecSnakebirdAiWorkbenchMetadata,
} from "@/content/projects/exotec-snakebird-ai-workbench.mdx";
import JaneStreetModelReconstruction, {
  metadata as janeStreetModelReconstructionMetadata,
} from "@/content/projects/jane-street-model-reconstruction.mdx";
import JaneStreetNeolithicReverseEngineering, {
  metadata as janeStreetNeolithicReverseEngineeringMetadata,
} from "@/content/projects/jane-street-neolithic-reverse-engineering.mdx";
import ShopifyInventoryAutomation, {
  metadata as shopifyInventoryAutomationMetadata,
} from "@/content/projects/shopify-inventory-and-fulfillment-automation.mdx";
import SolanaNftArbitrageEngine, {
  metadata as solanaNftArbitrageEngineMetadata,
} from "@/content/projects/solana-nft-arbitrage-engine.mdx";
import TaxStrategyWebApplication, {
  metadata as taxStrategyWebApplicationMetadata,
} from "@/content/projects/tax-strategy-web-application.mdx";

export type ProjectMetadata = {
  slug: string;
  title: string;
  role: string;
  period: string;
  visibility: string;
  summary: string;
  outcomes: string[];
  stack: string[];
  order: number;
};

export type Project = ProjectMetadata & {
  Content: ComponentType;
};

const projectModules: Project[] = [
  {
    ...podcastClipGenerationMetadata,
    Content: PodcastClipGeneration,
  },
  {
    ...janeStreetModelReconstructionMetadata,
    Content: JaneStreetModelReconstruction,
  },
  {
    ...janeStreetNeolithicReverseEngineeringMetadata,
    Content: JaneStreetNeolithicReverseEngineering,
  },
  {
    ...exotecSnakebirdAiWorkbenchMetadata,
    Content: ExotecSnakebirdAiWorkbench,
  },
  {
    ...arcAgiAgentWorkbenchMetadata,
    Content: ArcAgiAgentWorkbench,
  },
  {
    ...solanaNftArbitrageEngineMetadata,
    Content: SolanaNftArbitrageEngine,
  },
  {
    ...taxStrategyWebApplicationMetadata,
    Content: TaxStrategyWebApplication,
  },
  {
    ...shopifyInventoryAutomationMetadata,
    Content: ShopifyInventoryAutomation,
  },
].sort((a, b) => a.order - b.order);

export const projects = projectModules;

export const projectSlugs = projects.map((project) => project.slug);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

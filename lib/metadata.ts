import type { Metadata } from "next";
import { site } from "./site";
import { getWork, workHref } from "./work";

/**
 * Open Graph fields shared by every page. Next.js replaces (not merges) a
 * parent's openGraph object when a page defines its own, so pages that set
 * openGraph should spread this in.
 */
export const baseOpenGraph = {
  siteName: site.name,
  locale: site.locale,
} satisfies NonNullable<Metadata["openGraph"]>;

/** Metadata for a case study page, derived from its entry in lib/work.ts. */
export function caseStudyMetadata(slug: string): Metadata {
  const item = getWork(slug);
  const url = workHref(slug);
  const fullTitle = `${item.title} · ${site.name}`;

  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: url },
    openGraph: {
      ...baseOpenGraph,
      type: "article",
      url,
      title: fullTitle,
      description: item.summary,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description: item.summary,
    },
  };
}

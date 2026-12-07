/**
 * Selected work. Single source of truth for each case study's slug, title,
 * summary, tags, and status: the home page cards, case study headers, and
 * case study metadata all read from here. Order here is display order.
 */

export type WorkStatus = "in-progress" | "shipped" | "archived";

export type WorkItem = {
  /** URL segment; the case study lives at app/work/<slug>/page.mdx. */
  slug: string;
  /** Display title. */
  title: string;
  /** One or two sentences. Used on the card, the case study header, and as the meta description. */
  summary: string;
  tags: string[];
  status: WorkStatus;
};

export const workStatusLabel: Record<WorkStatus, string> = {
  "in-progress": "In progress",
  shipped: "Shipped",
  archived: "Archived",
};

export const selectedWork: WorkItem[] = [
  {
    slug: "truq",
    title: "Truq",
    summary:
      "QR-code ordering for food trucks and mobile vendors. Founder, product owner, and sole engineer.",
    tags: ["Product", "Full-stack", "Multi-tenant SaaS"],
    status: "in-progress",
  },
];

export function workHref(slug: string): `/work/${string}` {
  return `/work/${slug}`;
}

/** Look up a work item by slug. Throws (failing the build) if it doesn't exist. */
export function getWork(slug: string): WorkItem {
  const item = selectedWork.find((w) => w.slug === slug);
  if (!item) {
    throw new Error(`No work item with slug "${slug}" in lib/work.ts`);
  }
  return item;
}

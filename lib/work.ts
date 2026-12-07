/**
 * Selected work shown on the home page. Order here is display order.
 */

export type WorkStatus = "in-progress" | "shipped" | "archived";

export type WorkItem = {
  /** Display title. */
  title: string;
  /** One sentence. Keep it short enough to fit on two lines at card width. */
  summary: string;
  tags: string[];
  /** Internal route for the case study, e.g. "/work/truq". */
  href: `/${string}`;
  status: WorkStatus;
};

export const workStatusLabel: Record<WorkStatus, string> = {
  "in-progress": "In progress",
  shipped: "Shipped",
  archived: "Archived",
};

export const selectedWork: WorkItem[] = [
  {
    title: "Truq",
    summary:
      "QR-code ordering for food trucks and mobile vendors. Founder, product owner, and sole engineer.",
    tags: ["Product", "Full-stack", "Multi-tenant SaaS"],
    href: "/work/truq",
    status: "in-progress",
  },
];

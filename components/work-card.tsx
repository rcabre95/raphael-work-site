import Link from "next/link";
import { type WorkItem, workHref, workStatusLabel } from "@/lib/work";

export function WorkCard({ item }: { item: WorkItem }) {
  return (
    <article className="group relative rounded-sm border border-rule px-5 py-5 transition-colors hover:bg-surface">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-h3 font-medium">
          {/* The stretched ::after makes the whole card clickable while keeping one link in the a11y tree. */}
          <Link
            href={workHref(item.slug)}
            className="underline-offset-4 decoration-1 group-hover:underline after:absolute after:inset-0 after:content-['']"
          >
            {item.title}
          </Link>
        </h3>
        <p className="font-mono text-meta text-muted">{workStatusLabel[item.status]}</p>
      </div>
      <p className="mt-2 text-muted">{item.summary}</p>
      {item.tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-rule px-2 py-0.5 font-mono text-meta text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

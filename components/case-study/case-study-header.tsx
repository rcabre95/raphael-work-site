import { type WorkItem, workStatusLabel } from "@/lib/work";

export type CaseStudyLink = {
  label: string;
  href: string;
};

export type CaseStudyHeaderProps = Pick<WorkItem, "title" | "summary" | "status"> & {
  role: string;
  timeline: string;
  stack: string[];
  links?: CaseStudyLink[];
};

/**
 * Title block for a case study. Renders the page's only <h1>.
 *
 * In MDX, spread the work item so title/summary/status come from lib/work.ts:
 *   <CaseStudyHeader {...getWork("truq")} role="..." timeline="..." stack={[...]} />
 */
export function CaseStudyHeader({
  title,
  summary,
  status,
  role,
  timeline,
  stack,
  links = [],
}: CaseStudyHeaderProps) {
  return (
    <header className="mb-14 border-b border-rule pb-10">
      <h1 className="text-h1 font-medium text-balance">{title}</h1>
      <p className="mt-5 text-lede text-muted text-pretty">{summary}</p>

      <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 text-[0.9375rem] leading-relaxed sm:grid-cols-[7rem_1fr]">
        <Field label="Role">{role}</Field>
        <Field label="Timeline">{timeline}</Field>
        <Field label="Status">{workStatusLabel[status]}</Field>
        <Field label="Stack">
          <ul className="flex flex-wrap gap-x-1">
            {stack.map((item, i) => (
              <li key={item}>
                {item}
                {i < stack.length - 1 && <span aria-hidden="true">,</span>}
              </li>
            ))}
          </ul>
        </Field>
        {links.length > 0 && (
          <Field label="Links">
            <ul className="flex flex-wrap gap-x-4">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </Field>
        )}
      </dl>
    </header>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="contents">
      <dt className="label pt-[0.2em] max-sm:mt-2">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

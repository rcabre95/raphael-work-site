import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto max-w-measure px-6 py-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-meta">
          <li>
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
          </li>
          <li>
            <a href={site.social.github} className="link">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.social.linkedin} className="link">
              LinkedIn
            </a>
          </li>
        </ul>
        <p className="mt-6 text-meta text-muted">
          Also an actor:{" "}
          <a href={site.actingSite.href} className="link">
            {site.actingSite.label}
          </a>
        </p>
      </div>
    </footer>
  );
}

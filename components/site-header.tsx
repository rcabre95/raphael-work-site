import Link from "next/link";
import { site } from "@/lib/site";
import { NavLink } from "./nav-link";

export function SiteHeader() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-measure flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-6 py-6">
        <Link
          href="/"
          className="font-medium tracking-tight text-fg no-underline hover:text-accent"
        >
          {site.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex gap-6 font-mono text-meta">
            {site.nav.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

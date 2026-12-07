"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

const baseClass =
  "text-muted underline-offset-4 transition-colors hover:text-fg hover:underline aria-[current=page]:text-fg aria-[current=page]:underline";

/**
 * Primary nav link. Marks the current page with aria-current.
 * Static files (e.g. /resume.pdf) render as a plain anchor.
 */
export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isFile = /\.[a-z0-9]+$/i.test(href);
  const isCurrent = !href.includes("#") && pathname === href;

  if (isFile) {
    return (
      <a href={href} className={baseClass}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={baseClass} aria-current={isCurrent ? "page" : undefined}>
      {children}
    </Link>
  );
}

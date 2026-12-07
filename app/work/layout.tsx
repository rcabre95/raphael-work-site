import Link from "next/link";

export default function WorkLayout({ children }: LayoutProps<"/work">) {
  return (
    <div className="mx-auto max-w-measure px-6 pt-10 sm:pt-14">
      <Link
        href="/#work"
        className="font-mono text-meta text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
      >
        <span aria-hidden="true">← </span>Back to work
      </Link>
      <article className="pt-10 sm:pt-14">{children}</article>
    </div>
  );
}

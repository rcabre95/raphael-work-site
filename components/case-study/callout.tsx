type CalloutProps = {
  /** Short label shown above the body, e.g. "Key decision" or "Lesson". */
  label?: string;
  children: React.ReactNode;
};

/** Aside for a key decision or lesson within a case study. */
export function Callout({ label = "Key decision", children }: CalloutProps) {
  return (
    <aside
      aria-label={label}
      className="my-8 border-l-2 border-accent bg-surface px-5 py-4 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_p]:my-3"
    >
      <p className="label mb-2!">{label}</p>
      {children}
    </aside>
  );
}

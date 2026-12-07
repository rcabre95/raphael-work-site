export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-measure px-6 pt-20 pb-16 sm:pt-28">
      {children}
    </div>
  );
}
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-measure px-6 pt-20 pb-16 sm:pt-28">
      <h1 className="text-h1 font-medium">About</h1>
      {/* TODO: write About copy (background, how I work, what I'm looking for). */}
      <p className="mt-6 text-muted">This page is being written.</p>
    </div>
  );
}

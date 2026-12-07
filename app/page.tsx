import { WorkCard } from "@/components/work-card";
import { selectedWork } from "@/lib/work";

export default function Home() {
  return (
    <div className="mx-auto max-w-measure px-6">
      <section aria-labelledby="intro-heading" className="pt-20 pb-16 sm:pt-28">
        <h1 id="intro-heading" className="text-h1 font-medium text-balance">
          I build and evaluate AI products.
        </h1>
        <p className="mt-6 text-lede text-muted text-pretty">
          Full-stack engineer, Certified Scrum Product Owner, and a statistician by training. Based
          in Chicago.
        </p>
      </section>

      <section id="work" aria-labelledby="work-heading" className="scroll-mt-8 py-8">
        <h2 id="work-heading" className="label">
          Selected work
        </h2>
        <ul className="mt-6 space-y-4">
          {selectedWork.map((item) => (
            <li key={item.slug}>
              <WorkCard item={item} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="currently-heading" className="py-8">
        <h2 id="currently-heading" className="label">
          Currently
        </h2>
        <p className="mt-4 text-pretty">
          Building an AI evals project: trace logging, error analysis, and LLM judges validated
          against human labels.
        </p>
      </section>
    </div>
  );
}

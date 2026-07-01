import { waLink } from "@/lib/business";

const issues = [
  {
    label: "Broken or chipped tooth",
    message: "Hi, I have a broken/chipped tooth and need urgent help.",
  },
  {
    label: "Lost crown or filling",
    message: "Hi, my crown or filling came out and I need to be seen soon.",
  },
  {
    label: "Severe pain",
    message: "Hi, I'm in severe dental pain and need an urgent appointment.",
  },
  {
    label: "Swelling or abscess",
    message: "Hi, I have swelling near a tooth and I'm worried it's an abscess.",
  },
];

export default function TriageStrip() {
  return (
    <section id="triage" className="mx-auto max-w-6xl px-5 py-14">
      <div className="mb-6 flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-patina">
          Tell us what&rsquo;s wrong
        </span>
        <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
          Tap your emergency &mdash; we&rsquo;ll open WhatsApp with the details filled in.
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {issues.map((issue) => (
          <a
            key={issue.label}
            href={waLink(issue.message)}
            className="group flex flex-col justify-between gap-4 rounded-2xl border border-stone-light bg-paper p-5 transition-colors hover:border-patina"
          >
            <span className="font-display text-base font-medium text-ink">
              {issue.label}
            </span>
            <span className="text-sm font-medium text-patina group-hover:underline">
              Message us &rarr;
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

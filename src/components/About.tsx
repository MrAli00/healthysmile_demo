import { business } from "@/lib/business";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[220px_1fr]">
        <div className="flex h-[220px] w-[220px] items-center justify-center rounded-full bg-patina-light">
          <span className="font-display text-5xl font-semibold text-patina-dark">
            MM
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-patina">
            Your dentist
          </span>
          <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
            {business.doctor}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
            Over 30 years of continuous practice in Rome, with a US dental
            license alongside Italian credentials &mdash; which is part of
            why English-speaking and expat patients travel across the city
            for emergency and cosmetic care here.
          </p>
          <p className="text-xs text-stone">
            Photo placeholder &mdash; replace with the doctor&rsquo;s real
            portrait before this goes live.
          </p>
        </div>
      </div>
    </section>
  );
}

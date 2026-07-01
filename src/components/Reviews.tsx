import { business } from "@/lib/business";

const placeholderReviews = [
  {
    name: "Verified Patient",
    text: "Placeholder review text — pull real, recent reviews in via the Google Places API before launch.",
  },
  {
    name: "Verified Patient",
    text: "Placeholder review text — pull real, recent reviews in via the Google Places API before launch.",
  },
  {
    name: "Verified Patient",
    text: "Placeholder review text — pull real, recent reviews in via the Google Places API before launch.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="border-y border-stone-light bg-travertine-soft">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-10 flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-patina">
            What patients say
          </span>
          <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
            {business.rating}★ average, {business.reviewCount} Google reviews
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {placeholderReviews.map((r, i) => (
            <div
              key={i}
              className="flex flex-col gap-3 rounded-2xl border border-dashed border-stone-light bg-paper p-5"
            >
              <span className="text-terracotta">★★★★★</span>
              <p className="text-sm italic leading-relaxed text-ink-soft">
                &ldquo;{r.text}&rdquo;
              </p>
              <span className="text-xs font-medium text-stone">{r.name}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-stone">
          [Demo content] Connect the live Google Reviews widget so real,
          current reviews render here automatically, with schema markup so
          the {business.rating}★ rating is eligible to show in search
          results.
        </p>
      </div>
    </section>
  );
}

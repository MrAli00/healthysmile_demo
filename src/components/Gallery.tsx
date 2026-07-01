const placeholders = [
  "Broken tooth repair",
  "Implant restoration",
  "Veneer smile makeover",
];

export default function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <div className="mb-10 flex flex-col gap-1">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-patina">
          Real results
        </span>
        <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
          Case gallery
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {placeholders.map((label) => (
          <div
            key={label}
            className="flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-stone-light bg-travertine-soft px-4 text-center"
          >
            <ToothOutline />
            <span className="text-sm font-medium text-ink-soft">{label}</span>
            <span className="text-xs text-stone">
              Before / after photo goes here
            </span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-stone">
        Placeholder frames &mdash; swap in the clinic&rsquo;s own case photos
        (with patient consent) before this goes live.
      </p>
    </section>
  );
}

function ToothOutline() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-stone" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2c-3 0-5 2-5 5 0 2 1 3 1 5 0 2-1 4-2 6-1 1.5 0 3 1.5 2 1-1 1-3 2-4 .5-.5 1-.5 1.5 0 1 1 1 3 2 4 1.5 1 2.5-.5 1.5-2-1-2-2-4-2-6 0-2 1-3 1-5 0-3-2-5-5-5z"
      />
    </svg>
  );
}

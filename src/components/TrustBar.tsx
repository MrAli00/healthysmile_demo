const badges = [
  { label: "Licensed", detail: "Ordine degli Odontoiatri, Roma" },
  { label: "30+ years", detail: "In continuous practice" },
  { label: "US-trained", detail: "Doctor holds US dental license" },
  { label: "0% installments", detail: "On treatment plans" },
];

export default function TrustBar() {
  return (
    <section className="border-b border-stone-light bg-travertine-soft">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 md:grid-cols-4">
        {badges.map((b) => (
          <div key={b.label} className="flex flex-col gap-0.5">
            <span className="font-display text-lg font-semibold text-ink">
              {b.label}
            </span>
            <span className="text-xs text-stone">{b.detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

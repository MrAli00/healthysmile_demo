const services = [
  {
    name: "Emergency Dentistry",
    copy:
      "Same-day treatment for broken teeth, lost fillings, abscesses, and severe pain. Walk-ins welcome by WhatsApp.",
  },
  {
    name: "Dental Implants",
    copy:
      "Single-tooth and full-arch implants, planned with 3D imaging and placed in-house from consultation to crown.",
  },
  {
    name: "Veneers",
    copy:
      "Porcelain veneers for chipped, discolored, or uneven teeth, designed around your natural smile line.",
  },
  {
    name: "Invisalign",
    copy:
      "Clear aligner treatment for adults and teens, with digital scanning instead of messy impressions.",
  },
  {
    name: "Cosmetic Dentistry",
    copy:
      "Whitening, bonding, and smile makeovers for patients visiting Rome who want results before they fly home.",
  },
  {
    name: "Family Dental Care",
    copy:
      "Routine checkups, cleanings, and pediatric care for the whole family, in English or Italian.",
  },
];

export default function Services() {
  return (
    <section id="services" className="border-y border-stone-light bg-travertine-soft">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-10 flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-patina">
            Beyond the emergency visit
          </span>
          <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
            Full-service care once the pain is under control.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.name} className="flex flex-col gap-2">
              <h3 className="font-display text-lg font-semibold text-ink">
                {s.name}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft">{s.copy}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-stone">
          Production note: each service above should ship as its own indexable
          page (/implants, /veneers, /invisalign&hellip;) once live &mdash;
          this demo keeps them on one page for a fast preview.
        </p>
      </div>
    </section>
  );
}

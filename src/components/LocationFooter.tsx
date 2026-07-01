import { business, waLink } from "@/lib/business";

export default function LocationFooter() {
  return (
    <>
      <section id="location" className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-patina">
              Find us
            </span>
            <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
              {business.addressLine}
            </h2>
            <p className="text-sm text-ink-soft">{business.metroNote}</p>
            <a
              href={business.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block w-fit rounded-full border border-patina px-5 py-2.5 text-sm font-medium text-patina transition-colors hover:bg-patina hover:text-paper"
            >
              Get directions
            </a>
          </div>

          <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-stone-light bg-travertine-soft text-center">
            <span className="px-6 text-xs text-stone">
              Live Google Map embed goes here (requires a Maps API key at
              deploy time)
            </span>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-light bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 text-travertine-soft md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-display text-lg font-semibold text-paper">
              {business.name}
            </span>
            <span className="text-sm text-stone">{business.addressLine}</span>
            <a href={business.phoneHref} className="text-sm text-stone hover:text-paper">
              {business.phoneDisplay}
            </a>
            <a
              href={waLink("Hi, I'd like more information.")}
              className="text-sm text-stone hover:text-paper"
            >
              WhatsApp: {business.whatsappDisplay}
            </a>
          </div>

          <div className="flex flex-col gap-1 text-sm text-stone">
            <span>Privacy Policy (GDPR)</span>
            <span>Cookie Policy</span>
            <span>P.IVA &mdash; placeholder, add real VAT number</span>
          </div>
        </div>
      </footer>
    </>
  );
}

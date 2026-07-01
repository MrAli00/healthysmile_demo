import { business, waLink } from "@/lib/business";

const navLinks = [
  { label: "Emergencies", href: "#triage" },
  { label: "Services", href: "#services" },
  { label: "Dr. Marullo", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-light/70 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Healthy Smile
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-patina">
            in Rome
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-ink-soft transition-colors hover:text-patina"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={business.phoneHref}
            className="text-sm font-medium text-ink-soft hover:text-patina"
          >
            {business.phoneDisplay}
          </a>
          <a
            href={waLink("Hi, I have a dental emergency and need help.")}
            className="rounded-full bg-patina px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-patina-dark"
          >
            WhatsApp Us
          </a>
        </div>

        {/* Mobile: compact call button only, full bar lives at bottom */}
        <a
          href={business.phoneHref}
          className="rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-paper md:hidden"
        >
          Call Now
        </a>
      </div>
    </header>
  );
}

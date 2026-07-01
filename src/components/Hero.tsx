import React from "react";
import { business, waLink } from "@/lib/business";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-stone-light">
      {/* Pulse-line signature: the emergency-monitor line running through the hero */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-16 h-24 w-full opacity-[0.35] md:top-24"
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-20,60 H120 L138,18 L156,102 L174,60 H420 L438,30 L456,92 L474,60 H1020"
          fill="none"
          stroke="var(--color-patina)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pulse-draw"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="flex flex-col items-start gap-6 md:max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-terracotta-light px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-terracotta-dark">
            Emergency dentistry &middot; open now
          </span>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-6xl">
            A dental emergency in Rome doesn&rsquo;t wait for office hours.
            <span className="text-patina"> Neither do we.</span>
          </h1>

          <p className="max-w-xl text-lg text-ink-soft">
            {business.name} treats broken teeth, lost crowns, and severe pain
            the same day &mdash; in English or Italian &mdash; two minutes from
            Metro B, Policlinico. Message us a photo and we&rsquo;ll tell you
            exactly what to do next.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={business.phoneHref}
              className="rounded-full bg-terracotta px-6 py-3.5 text-center text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-terracotta-dark"
            >
              Call {business.phoneDisplay}
            </a>
            <a
              href={waLink("Hi, I have a dental emergency and need help.")}
              className="rounded-full bg-patina px-6 py-3.5 text-center text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-patina-dark"
            >
              WhatsApp a photo of the problem
            </a>
          </div>

          <div className="flex items-center gap-3 pt-2 text-sm text-ink-soft">
            <span className="flex items-center gap-1 font-semibold text-ink">
              {business.rating}
              <StarIcon />
            </span>
            <span>from {business.reviewCount} Google reviews</span>
            <span className="hidden text-stone sm:inline">&middot;</span>
            <span className="hidden sm:inline">{business.metroNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-terracotta">
      <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7L10 1.5z" />
    </svg>
  );
}

"use client";

import { useState } from "react";
import { waLink } from "@/lib/business";

const reasons = [
  "Emergency / pain",
  "Checkup & cleaning",
  "Implants",
  "Veneers",
  "Invisalign",
  "Something else",
];

export default function Booking() {
  const [name, setName] = useState("");
  const [reason, setReason] = useState(reasons[0]);
  const [preferredTime, setPreferredTime] = useState("");

  const message = [
    `Hi, I'd like to book an appointment.`,
    name && `Name: ${name}`,
    `Reason: ${reason}`,
    preferredTime && `Preferred time: ${preferredTime}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="booking" className="border-y border-stone-light bg-travertine-soft">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <div className="mb-8 flex flex-col gap-1">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-patina">
            Book a visit
          </span>
          <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
            Tell us a bit about your visit, we&rsquo;ll confirm on WhatsApp.
          </h2>
        </div>

        <div className="flex flex-col gap-5 rounded-2xl border border-stone-light bg-paper p-6 md:p-8">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink">Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="rounded-lg border border-stone-light bg-paper px-3.5 py-2.5 text-ink outline-none focus:border-patina focus-visible:ring-2 focus-visible:ring-patina/30"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink">Reason for visit</span>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="rounded-lg border border-stone-light bg-paper px-3.5 py-2.5 text-ink outline-none focus:border-patina focus-visible:ring-2 focus-visible:ring-patina/30"
            >
              {reasons.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium text-ink">Preferred day/time</span>
            <input
              type="text"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              placeholder="e.g. Tomorrow morning, or 'as soon as possible'"
              className="rounded-lg border border-stone-light bg-paper px-3.5 py-2.5 text-ink outline-none focus:border-patina focus-visible:ring-2 focus-visible:ring-patina/30"
            />
          </label>

          <a
            href={waLink(message)}
            className="mt-1 rounded-full bg-patina px-6 py-3.5 text-center text-sm font-semibold text-paper transition-colors hover:bg-patina-dark"
          >
            Send to WhatsApp
          </a>

          <p className="text-xs text-stone">
            Demo behavior: this hands off to WhatsApp for confirmation.
            Production version connects to a live calendar (e.g. Cal.com)
            with optional Stripe deposit for tourist bookings.
          </p>
        </div>
      </div>
    </section>
  );
}

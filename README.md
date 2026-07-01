# Healthy Smile in Rome — Demo Rebuild

A working preview of what this clinic's site could look like, built to directly
fix the issues found in the audit: broken WhatsApp CTA, no real booking flow,
NAP inconsistency, no schema-eligible reviews, and keyword-stuffed (rather than
real) service pages.

This is a **pitch demo**, not the final production site — see "Before this
goes live" below for what still needs real client input.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel (free subdomain, ~2 minutes)

```bash
npm install -g vercel
vercel login
vercel --prod
```

This gives you a free `your-project-name.vercel.app` URL immediately — perfect
for sending to the client in your outreach email/WhatsApp. No domain purchase
required for the demo stage.

### Optional: custom domain for extra polish

Buy a small, clearly-separate domain for the demo (NOT the clinic's real
domain — you don't own healthysmileinrome.com and pointing a pitch demo at
a look-alike of their real domain reads as impersonation, not a pitch).
Something like `healthysmile-preview.<youragencyname>.com` or a distinct
one-off (~$1–12/yr on Namecheap/Porkbun/Cloudflare) works well. Then:

1. Vercel dashboard → your project → Settings → Domains → Add
2. Vercel gives you an A record + CNAME to add at your registrar
3. SSL provisions automatically within a few minutes

## Before this goes live for the real client

Everything below is intentionally left as a clearly-marked placeholder so
nothing fabricated gets presented as fact:

- **Doctor photo** — `src/components/About.tsx` uses a monogram placeholder
- **Before/after case photos** — `src/components/Gallery.tsx`, needs real
  patient photos with consent
- **Reviews** — `src/components/Reviews.tsx` has placeholder text; wire up
  the Google Places API for live reviews + add LocalBusiness/Dentist/
  AggregateRating JSON-LD schema so the rating is eligible for rich snippets
- **Map embed** — `src/components/LocationFooter.tsx` needs a Google Maps
  API key
- **Booking** — `src/components/Booking.tsx` currently hands off to
  WhatsApp (works fine as a real flow, but for a full production build,
  wire this to a live calendar like Cal.com, optionally with a Stripe
  deposit for tourist no-show protection)
- **Do not accept real payments or real patient health data** through this
  demo until the clinic has actually signed on — keep booking/payment as
  the WhatsApp hand-off shown here until then.

## Where the business info lives

`src/lib/business.ts` — one file, all NAP data (name, address, phone,
WhatsApp). Update once, it propagates everywhere. This alone fixes the
audit's #3 CRITICAL finding (phone number inconsistency).

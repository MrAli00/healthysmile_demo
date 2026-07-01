// ── Single source of truth for clinic details ──────────────────────────────
// Pulled from the client's live site + Google Business listing at audit time.
// Update here once; every component reads from this file.

export const business = {
  name: "Healthy Smile in Rome",
  doctor: "Dr. Maria Nuri Marullo, MD, DDS",
  addressLine: "Via Imperia, 1, 00161 Roma RM, Italy",
  metroNote: "2 min walk from Metro B — Policlinico",
  phoneDisplay: "+39 06 4429 1526",
  phoneHref: "tel:+390644291526",
  whatsappDisplay: "+39 324 046 8213",
  whatsappNumber: "393240468213", // no + or spaces, required for wa.me links
  rating: "4.9",
  reviewCount: "471",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Via+Imperia+1+00161+Roma+RM+Italy",
};

export function waLink(prefilledMessage: string) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(
    prefilledMessage
  )}`;
}

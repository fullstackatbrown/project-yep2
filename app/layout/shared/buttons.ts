// Shared button looks, based on the header's JOIN TODAY button.
// Use on <Link> or <button> so every CTA has the same size, radius and hover lift.

const base =
  "inline-block whitespace-nowrap rounded-lg px-5 py-2 text-sm font-medium uppercase tracking-wide transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy";

export const primaryButton = `${base} bg-yep-navy text-white hover:bg-yep-navy-700`;

export const accentButton = `${base} bg-yep-yellow-300 text-yep-ink hover:bg-yep-gold`;

// Transparent with a navy border, for secondary actions next to a filled button.
export const outlineButton = `${base} border-2 border-yep-navy text-yep-navy hover:bg-yep-yellow-100`;

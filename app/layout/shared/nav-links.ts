// Single source of truth for site navigation + contact info.
// Header and Footer both read from here, so a route rename only happens once.

export type NavLink = {
  label: string;
  href: string;
};

// The 4 "Page" slots in the header design.
// "Apply" is reached through the JOIN TODAY button instead of a nav slot.
export const PRIMARY_NAV: NavLink[] = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "Applications", href: "/applications" },
  { label: "About Us", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Media", href: "/media" },
];

export const JOIN_CTA: NavLink = { label: "Join Today", href: "/applications" };

// Footer link column (matches the newer footer frame).
export const FOOTER_NAV: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Applications", href: "/applications" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Apply", href: "/applications" },
  { label: "Team", href: "/team" },
  { label: "Media", href: "/media" },
];

// Values from the older footer frame; Instagram is still a placeholder in Figma.
export const CONTACT = {
  email: "yep@brown.edu",
  phone: "(401) 863-1000",
  instagramHandle: "", // TODO: fill in, e.g. "yepatbrown"
  location: "Providence, RI",
  address: "Nelson Center for Entrepreneurship, Euclid Avenue, Providence, RI, USA",
};
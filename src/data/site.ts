/**
 * ─────────────────────────────────────────────────────────────
 *  WEAVE & WILD — SITE CONFIGURATION
 *  Replace everything here with your real business details.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "WEAVE & WILD",
  nameParts: { first: "WEAVE", mid: "&", last: "WILD" },
  tagline: "Woven by hand. Made to be remembered.",
  intro: "Thoughtfully crafted accessories celebrating traditional weaving, natural materials, and the hands behind every piece.",

  // Contact details
  email: "hello@weaveandwild.com",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  address: "Studio 14, Weavers' Lane, Kalakendra Road, Jaipur, Rajasthan 302004",
  locationLabel: "Jaipur, Rajasthan, India",

  // Social
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  pinterest: "https://pinterest.com",

  // Commerce
  currency: "₹",
  freeShippingThreshold: 2999,
  shippingFlat: 199,
  taxLabel: "incl. of all taxes",

  // Studio hours
  hours: "Mon – Sat · 10:00 – 19:00 IST",
} as const;

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Bags", to: "/shop?cat=bags" },
  { label: "Baskets", to: "/shop?cat=baskets" },
  { label: "Our Craft", to: "/craft" },
  { label: "Our Story", to: "/story" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
] as const;

export const footerLinks = {
  shop: [
    { label: "All Products", to: "/shop" },
    { label: "Bags", to: "/shop?cat=bags" },
    { label: "Baskets", to: "/shop?cat=baskets" },
    { label: "New Arrivals", to: "/shop?sort=newest" },
    { label: "Bestsellers", to: "/shop?sort=featured" },
  ],
  about: [
    { label: "Our Story", to: "/story" },
    { label: "Our Craft", to: "/craft" },
    { label: "Our Artisans", to: "/story#artisans" },
    { label: "Sustainability", to: "/story#sustainability" },
    { label: "Journal", to: "/journal" },
  ],
  help: [
    { label: "Contact", to: "/contact" },
    { label: "Shipping", to: "/help#shipping" },
    { label: "Returns", to: "/help#returns" },
    { label: "Care Guide", to: "/help#care" },
    { label: "FAQs", to: "/help#faqs" },
  ],
  business: [
    { label: "Wholesale", to: "/custom-orders" },
    { label: "Custom Orders", to: "/custom-orders" },
    { label: "Corporate Gifting", to: "/custom-orders" },
  ],
} as const;

export const formatPrice = (n: number) =>
  `${site.currency}${n.toLocaleString("en-IN")}`;

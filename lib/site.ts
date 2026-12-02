// lib/site.ts
// Website ka saara content yahan hai — text, products, menu.
// Edit this file to change copy; components just read from it.

export type ProductKey = "caps" | "pouches" | "handkerchiefs" | "tshirts" | "babykit";

export const brand = {
  name: "&Yours",
  tagline: "Personalised embroidery, stitched just for you.",
  email: "hello@andyours.example", // TODO: apna asli email
  phone: "+91 00000 00000", // TODO: apna asli number
  city: "India",
};

export const announcements = [
  "Free name embroidery on every order this month",
  "Book &Yours for live embroidery at your next event",
  "Gift wrapping available on all personalised pieces",
];

export const socials = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "YouTube", href: "#" },
] as const;

export const products: {
  key: ProductKey;
  name: string;
  blurb: string;
  price: number; // TODO: asli price daalo (placeholder values)
}[] = [
  { key: "caps", name: "Caps", blurb: "Initials, names or a tiny motif on the front panel.", price: 699 },
  { key: "pouches", name: "Pouches", blurb: "Canvas pouches for makeup, tech or travel.", price: 549 },
  { key: "handkerchiefs", name: "Handkerchiefs", blurb: "Soft cotton squares with a hand-finished monogram.", price: 349 },
  { key: "tshirts", name: "T-Shirts", blurb: "Everyday tees with a stitched name or date.", price: 899 },
  { key: "babykit", name: "Baby Kit", blurb: "Bib, cap and hanky set with baby's name.", price: 1499 },
];

export const navMenu: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  {
    label: "Shop",
    href: "#shop",
    children: products.map((p) => ({ label: p.name, href: `#${p.key}` })),
  },
  {
    label: "Gifts",
    href: "#gifts",
    children: [
      { label: "For Her", href: "#gifts" },
      { label: "For Him", href: "#gifts" },
      { label: "For New Parents", href: "#babykit" },
      { label: "Under ₹500", href: "#gifts" },
    ],
  },
  {
    label: "Bespoke",
    href: "#bespoke",
    children: [
      { label: "Custom Orders", href: "#bespoke" },
      { label: "Corporate Gifting", href: "#bespoke" },
      { label: "Bulk Orders", href: "#bespoke" },
    ],
  },
  { label: "Live Events", href: "#events" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const steps = [
  { title: "Choose your piece", text: "Pick a cap, pouch, handkerchief, tee or baby kit." },
  { title: "Make it yours", text: "Add a name, initials or date and choose your thread colour." },
  { title: "We stitch & send", text: "Each piece is embroidered by hand-guided machine and packed with care." },
];

export const usps = [
  { title: "Premium threads", text: "Colour-fast threads that stay bright wash after wash." },
  { title: "Made to order", text: "Nothing sits on a shelf — every piece is stitched for you." },
  { title: "Gift ready", text: "Wrapped and ready to hand over, with a note if you like." },
  { title: "Live at events", text: "Our machines come to weddings, launches and pop-ups." },
];

// TODO: In placeholders ko apne asli customer reviews se badlo.
export const testimonials = [
  { quote: "Replace this with a real customer review — what they ordered and how it felt to receive it.", name: "Customer name" },
  { quote: "A second review goes here. Short, specific quotes read best in this slider.", name: "Customer name" },
  { quote: "Event clients are great to feature too — mention the occasion.", name: "Event client" },
];

export const journal = [
  { date: "Coming soon", title: "Choosing the right thread colour for your piece", excerpt: "A short guide to pairing thread with fabric so your initials really stand out." },
  { date: "Coming soon", title: "Behind the scenes at a live embroidery event", excerpt: "What happens when &Yours sets up at a wedding or brand launch." },
];

export const footerLinks = [
  { label: "Shop all", href: "#shop" },
  { label: "Bespoke orders", href: "#bespoke" },
  { label: "Live events", href: "#events" },
  { label: "Shipping & returns", href: "#" },
  { label: "Care guide", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Contact us", href: "#contact" },
];

export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

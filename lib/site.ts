// lib/site.ts
// Website ka saara content yahan hai — brand, menu, categories, announcements.
// Edit this file to change copy; components just read from it.

export const brand = {
  name: "&Yours",
  tagline: "Made personal. Made yours.",
  // TODO: asli email, phone aur address milne par yahan add karo (fake details mat daalna)
};

// Sabse upar ki strip ke messages (koi fake offer/discount nahi)
export const announcements = [
  "Made personal. Made yours.",
  "Custom embroidery for every occasion",
  "Shop ready-made designs or customize your own",
];

export const socials = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "YouTube", href: "#" },
] as const;

// Main menu (Navbar desktop + mobile drawer). Sirf asli routes, koi dropdown nahi.
export const navLinks: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Customize", href: "/customize" },
  { label: "Our Work", href: "/our-work" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// &Yours ki 13 categories. `slug` aage URL me kaam aayega (jaise /shop/craft-caps).
// Price, rating ya review yahan jaan-boojh kar nahi hai — asli data aane par add karenge.
export const categories: { slug: string; name: string; note?: string }[] = [
  { slug: "uniforms-shirts", name: "Uniforms / Shirts" },
  { slug: "t-shirts", name: "T-Shirts" },
  { slug: "craft-caps", name: "Craft Caps" },
  { slug: "handkerchiefs", name: "Handkerchiefs" },
  { slug: "leather-letters", name: "Leather Letters" },
  { slug: "watch-hoops", name: "Watch Hoops" },
  { slug: "coffee-mug-holder", name: "Coffee Mug Holder" },
  { slug: "photo-frame", name: "Photo Frame" },
  { slug: "baby-kit", name: "Baby Kit" },
  { slug: "pouches", name: "Pouches" },
  { slug: "set", name: "Set", note: "Matching product set" },
  { slug: "denim-fabric", name: "Denim / Fabric" },
  { slug: "golf-bag", name: "Golf Bag" },
];

// Footer ke "Info" column ke links — naye routes
export const footerLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Customize", href: "/customize" },
  { label: "Our Work", href: "/our-work" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// TODO: abhi kahin use nahi ho raha — asli product prices aane par shop page me kaam aayega.
export const formatPrice =(n: number) => `₹${n.toLocaleString("en-IN")}`;

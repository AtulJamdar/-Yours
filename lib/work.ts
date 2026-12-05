// lib/work.ts — Our Work gallery: asli customer work photos (public/work/).
// Sirf embroidery ka description — koi customer naam, price ya review nahi.
import { formatPrice } from "./site";

// Naam lib/site.ts ki categories se match karte hain ("Shirts" = site.ts ka "Uniforms / Shirts")
export type WorkCategory =
  | "T-Shirts"
  | "Shirts"
  | "Handkerchiefs"
  | "Baby Kit"
  | "Pouches"
  | "Socks"
  | "Coffee Mug Holder"
  | "Craft Caps"
  | "Leather Letters"
  | "Denim / Fabric"
  | "Golf Bag";

// TODO: Owner to fill real prices (rupees). null = "Price on enquiry" dikhta hai — kabhi 0 ya fake price mat daalna.
export const works: { id: string; image: string; category: WorkCategory; alt: string; price: number | null }[] = [
  { id: "tshirt-tennis", image: "/work/tshirt-tennis.jpeg", category: "T-Shirts", price: null, alt: "Green crossed tennis rackets and name embroidery on the back of a white t-shirt" },
  { id: "shirt-heart", image: "/work/shirt-heart.jpeg", category: "Shirts", price: null, alt: "Red heart tic-tac-toe motif and script lettering embroidered on a blue striped shirt" },
  { id: "handkerchief-message", image: "/work/handkerchief-message.jpeg", category: "Handkerchiefs", price: null, alt: "Personal message embroidered in green script on a white lace-edged handkerchief" },
  { id: "baby-onesie-r", image: "/work/baby-onesie-r.jpeg", category: "Baby Kit", price: null, alt: "Red initial letter embroidered on a printed beige baby onesie" },
  { id: "pouch-vedika", image: "/work/pouch-vedika.jpeg", category: "Pouches", price: null, alt: "Name embroidered in mauve thread on a quilted printed pouch" },
  { id: "pouches-pink", image: "/work/pouches-pink.jpeg", category: "Pouches", price: null, alt: "Gold brand-name embroidery on pink and orange striped quilted pouches" },
  { id: "bag-unite", image: "/work/bag-unite.jpeg", category: "Pouches", price: null, alt: "Multicolour logo and white name embroidery on a black zip pouch" },
  { id: "socks-trio", image: "/work/socks-trio.jpeg", category: "Socks", price: null, alt: "Small paddle, heart and lobster motifs embroidered on three bright socks" },
  { id: "baby-img-1", image: "/work/baby-img-1.jpeg", category: "Baby Kit", price: null, alt: "Yellow sun and white lettered phrase embroidered on the back of a navy ribbed baby onesie" },
  { id: "baby-img-2", image: "/work/baby-img-2.jpeg", category: "Baby Kit", price: null, alt: "Three white daisies embroidered on the front of a navy ribbed baby onesie" },
  { id: "baby-img-3", image: "/work/baby-img-3.jpeg", category: "Baby Kit", price: null, alt: "Raised red script lettering embroidered across a printed beige baby onesie" },
  { id: "baby-img-4", image: "/work/baby-img-4.jpeg", category: "Baby Kit", price: null, alt: "Name embroidered in charcoal thread on a cream printed baby onesie" },
  { id: "bag-img-1", image: "/work/bag-img-1.jpeg", category: "Pouches", price: null, alt: "Crossed pickleball paddles and ball embroidered in blue and gold on a cream bag" },
  { id: "bottel-cover-img-1", image: "/work/bottel-cover-img-1.jpeg", category: "Coffee Mug Holder", price: null, alt: "Cream logo embroidery on a maroon leather tumbler sleeve with strap" },
  { id: "cap-img-1", image: "/work/cap-img-1.jpeg", category: "Craft Caps", price: null, alt: "Name embroidered in red thread on the side of a black cap" },
  { id: "card-img-1", image: "/work/card-img-1.jpeg", category: "Leather Letters", price: null, alt: "Long personal letter embroidered in cream script on brown leather" },
  { id: "denim-img-1", image: "/work/denim-img-1.jpeg", category: "Denim / Fabric", price: null, alt: "Red roses with olive green stems and leaves embroidered on dark denim" },
  { id: "img-1", image: "/work/img-1.jpeg", category: "Shirts", price: null, alt: "Anatomical heart with swirling blue and yellow fill embroidered on a dark knit shirt" },
  { id: "img-5", image: "/work/img-5.jpeg", category: "T-Shirts", price: null, alt: "Multicolour team logo with a cricketer figure embroidered on a black t-shirt" },
  { id: "golf-bag-peshwas", image: "/work/golf-bag-peshwas.jpeg", category: "Golf Bag", price: null, alt: "Multicolour logo and white name embroidery on the front pocket of a black golf bag" },
];

// work.ts category → site.ts slug (Shop card link + Product page). TypeScript har category ka entry maangta hai.
export const categorySlug: Record<WorkCategory, string> = {
  "T-Shirts": "t-shirts",
  Shirts: "uniforms-shirts", // site.ts me "Uniforms / Shirts"
  Handkerchiefs: "handkerchiefs",
  "Baby Kit": "baby-kit",
  Pouches: "pouches",
  Socks: "socks",
  "Coffee Mug Holder": "coffee-mug-holder",
  "Craft Caps": "craft-caps",
  "Leather Letters": "leather-letters",
  "Denim / Fabric": "denim-fabric",
  "Golf Bag": "golf-bag",
};

// price null/0 → "Price on enquiry" (kabhi ₹0 ya fake price nahi). Shop card + Product page dono.
export const priceLabel = (price: number | null) => (price != null && price > 0 ? formatPrice(price) : "Price on enquiry");

// Ek site.ts category (slug) ki saari photos
export const worksForSlug = (slug: string) => works.filter((w) => categorySlug[w.category] === slug);

// Filter buttons: sirf woh categories jinki photo hai (khaali filter nahi dikhega)
export const workCategories = [...new Set(works.map((w) => w.category))];

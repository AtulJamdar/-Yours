// lib/customization.ts — Customize page ka data: font groups aur thread colours (business data se).
// Koi price ya font file yahan nahi hai.

export const fontGroups: { id: string; name: string; codes: string[] }[] = [
  { id: "names", name: "Names", codes: ["00", "09", "10", "40"] },
  { id: "professional-logos", name: "Professional Logos", codes: ["01", "04", "20", "25"] },
  { id: "traditional", name: "Traditional", codes: ["21", "22", "31"] },
  { id: "simple", name: "Simple", codes: ["02", "03", "07"] },
];

// NOTE: `hex` sirf swatch dikhane ke liye approximate hai — asli thread shade
// physically check karna zaroori hai (screen pe colour alag dikh sakta hai).
export const threadColours: { name: string; code?: string; hex: string }[] = [
  { name: "Khaki", code: "214", hex: "#C3B091" },
  { name: "Purple", code: "90", hex: "#6A3D8F" },
  { name: "Flesh", code: "23", hex: "#F1C9A5" },
  { name: "Dark Red", code: "130", hex: "#8B1A1A" },
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Emerald Green", code: "267", hex: "#1F7A4D" },
  { name: "Red", code: "136", hex: "#C8102E" },
  { name: "Navy Blue", code: "465", hex: "#1B2A4A" },
  { name: "Yellow", code: "229", hex: "#F2C230" },
  { name: "Linen", code: "13", hex: "#EDE3D0" },
];

export const MAX_TEXT_LENGTH = 30;

// Product page ka Quantity selector (sirf state; koi stock data nahi)
export const MIN_QTY = 1;
export const MAX_QTY = 10;
// URL ka ?qty= → 1..10 ke beech ka number (galat ho to undefined)
export const parseQty = (v: string | null) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= MIN_QTY && n <= MAX_QTY ? n : undefined;
};

// Product (fabric) colours. NOTE: hex approximate - confirm with physical fabric.
export const productColours: { name: string; hex: string }[] = [
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#111111" },
  { name: "Navy Blue", hex: "#1B2A4A" },
  { name: "Beige/Cream", hex: "#E8DCC4" },
  { name: "Grey", hex: "#8C8C8C" },
  { name: "Maroon", hex: "#6B1E2B" },
  { name: "Green", hex: "#2E6B3F" },
  { name: "Pink", hex: "#F2A7BE" },
];

// Embroidery kahan hogi
export const positions: { id: string; label: string }[] = [
  { id: "left-chest", label: "Left Chest" },
  { id: "right-chest", label: "Right Chest" },
  { id: "back-centre", label: "Back Centre" },
  { id: "sleeve", label: "Sleeve" },
  { id: "cuff", label: "Cuff / Collar" },
  { id: "pocket", label: "Front Pocket" },
];

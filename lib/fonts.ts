// lib/fonts.ts
// Sabhi fonts yahin define hain. Font badalna ho to sirf yahan badlo.
// (Swap these two for fonts from your "00-40" list — everything else follows.)
import { Cormorant_Garamond, Manrope } from "next/font/google";

export const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

// Body font: Manrope (brand guideline). Weights wahi hain jo pehle Jost ke the.
export const bodyFont = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

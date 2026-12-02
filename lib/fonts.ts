// lib/fonts.ts
// Sabhi fonts yahin define hain. Font badalna ho to sirf yahan badlo.
// (Swap these two for fonts from your "00-40" list — everything else follows.)
import { Cormorant_Garamond, Jost } from "next/font/google";

export const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const bodyFont = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

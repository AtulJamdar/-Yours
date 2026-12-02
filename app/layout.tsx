// app/layout.tsx
import type { Metadata } from "next";
import { bodyFont, displayFont } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "&Yours - Custom Embroidery Studio",
  description: "Personalised embroidery on caps, pouches, handkerchiefs, t-shirts & baby kits — plus live embroidery events.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode; // Ye 'children' matlab hai - iske andar humara poora page aayega
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}

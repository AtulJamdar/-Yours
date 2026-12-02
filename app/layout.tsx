// app/layout.tsx
import type { Metadata } from "next";
import { bodyFont, displayFont } from "@/lib/fonts";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
      <body>
        {/* Har page pe dikhne wale hisse: upar strip + navbar, neeche footer */}
        <AnnouncementBar />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

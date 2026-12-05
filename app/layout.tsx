// app/layout.tsx
import type { Metadata } from "next";
import { bodyFont, displayFont } from "@/lib/fonts";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// TODO: favicon — "&" wala favicon logo crop karke app/favicon.ico me replace hoga (abhi purani placeholder file hai).
// TODO: live domain milne par `metadataBase` add karo, taaki og:image ka poora URL bane.
export const metadata: Metadata = {
  title: "&Yours - Made personal. Made yours.",
  description: "Embroidery and personalized products - custom names, logos, fonts and thread colours.",
  openGraph: {
    images: ["/logo-cream.jpg"], // public/logo-cream.jpg — sirf social share ke liye
  },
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

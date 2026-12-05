"use client";
// components/Logo.tsx — &Yours logo.
// variant="dark"  → /logo.png (burgundy, light background ke liye)
// variant="light" → /logo-light.png (cream, dark background jaise Navbar/Footer ke liye)
// Fallback: logo-light.png na mile to burgundy logo.png pe CSS filter (cream jaisa); woh bhi na mile to text logo.
import { useState } from "react";
import Image from "next/image";

// width/height = files ka asli size (sirf ratio ke liye; dikhne wali height className se aati hai)
const files = {
  dark: { src: "/logo.png", width: 2613, height: 2613 },
  // TODO: logo-light.png abhi sirf 147×40 hai — 40-48px height pe retina screen pe dhundhla dikh sakta hai.
  // Isse badi (kam se kam 3x) ya SVG file milne par yahan replace karo.
  light: { src: "/logo-light.png", width: 147, height: 40 },
};

// TODO: ye sirf fallback hai — asli light logo file (public/logo-light.png) hamesha rakho.
const creamFilter = "brightness(0) invert(1) sepia(0.2) saturate(0.5)";

type Props = { variant?: "dark" | "light"; className?: string; priority?: boolean };

export default function Logo({ variant = "dark", className = "", priority = false }: Props) {
  // 0 = asli file, 1 = filter fallback (sirf light), 2 = text logo
  const [stage, setStage] = useState(0);

  if (stage === 2) {
    return (
      <span className="font-serif text-3xl tracking-wide">
        &amp;<span className="text-gold italic">Yours</span>
      </span>
    );
  }

  // logo.png 2613×2613 square hai, wordmark beech me patli patti me — poora square chhota dikhta.
  // Isliye dark variant ko 17:5 box me object-cover se crop karte hain (sirf wordmark dikhe).
  // TODO: tight-cropped dark logo file milne par ye crop hata do.
  if (variant === "dark") {
    return (
      <span className={`relative inline-block aspect-[17/5] ${className}`}>
        <Image
          src={files.dark.src}
          alt="&Yours - Made personal. Made yours."
          fill
          sizes="240px"
          priority={priority}
          onError={() => setStage(2)}
          className="object-cover"
        />
      </span>
    );
  }

  const useFilter = variant === "light" && stage === 1;
  const file = useFilter ? files.dark : files[variant];

  return (
    <Image
      key={file.src}
      src={file.src}
      alt="&Yours - Made personal. Made yours."
      width={file.width}
      height={file.height}
      priority={priority}
      onError={() => setStage(variant === "light" && stage === 0 ? 1 : 2)}
      style={useFilter ? { filter: creamFilter } : undefined}
      className={`w-auto ${className}`}
    />
  );
}

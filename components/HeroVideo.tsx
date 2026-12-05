"use client";
// components/HeroVideo.tsx — Hero ka background video + cream overlay (sirf md+ screens pe).
// TODO: ye internet se liya demo video hai — launch se pehle apne asli embroidery work ke video se replace karo.
// Note: public/videos/hero-embroidery.mp4 already H.264 MP4 hai (browser me chalta hai); .mov file folder me nahi hai.
import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  // Kuch browsers autoplay shuru nahi karte (sirf pehla frame dikhta hai) — muted karke khud play karte hain.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {}); // play block ho to bhi page nahi tootta
  }, []);

  // Video load na ho → video aur overlay dono hata do, sirf cream background
  if (failed) return null;

  return (
    <>
      {/* Mobile pe `hidden` (CSS) + <source media> se video download hi nahi hota */}
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        className="absolute inset-0 hidden size-full object-cover md:block"
      >
        <source
          src="/videos/hero-embroidery.mp4"
          type="video/mp4"
          media="(min-width: 48rem)"
          onError={() => setFailed(true)}
        />
      </video>
      {/* Cream overlay taaki text padhne me aaye */}
      <div aria-hidden className="absolute inset-0 hidden bg-cream/75 md:block" />
    </>
  );
}

"use client";
// components/WorkLightbox.tsx — Our Work popup: badi photo + category + alt text (story), View Product / Customize This,
// Prev/Next (sirf filtered list ke andar), Close X / bahar click / Esc se band. Khula ho to body scroll lock.
import { useEffect, useRef } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import { categorySlug, works } from "@/lib/work";

type Work = (typeof works)[number];

export default function WorkLightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: {
  items: Work[];
  index: number;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const w = items[index];
  const count = items.length;
  const prev = () => onIndexChange((index - 1 + count) % count);
  const next = () => onIndexChange((index + 1) % count);

  // Keyboard: Esc = close, ← / → = prev / next
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onIndexChange((index - 1 + count) % count);
      else if (e.key === "ArrowRight") onIndexChange((index + 1) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onClose, onIndexChange]);

  // Body scroll lock + close button pe focus (popup khulte hi)
  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = old;
    };
  }, []);

  if (!w) return null;
  const slug = categorySlug[w.category];
  const arrow =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-2xl text-maroon-dark shadow transition-colors hover:bg-gold";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${w.category} — ${w.alt}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-dark/85 p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-full w-full max-w-4xl flex-col overflow-y-auto rounded-lg bg-cream-light shadow-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-2xl leading-none text-maroon-dark shadow transition-colors hover:bg-gold"
        >
          ×
        </button>

        <div className="relative h-[55vh] max-h-[640px] w-full bg-maroon-dark/5">
          <Image key={w.id} src={w.image} alt={w.alt} fill sizes="(min-width: 896px) 896px, 100vw" className="object-contain" priority />
          {count > 1 && (
            <>
              <button type="button" onClick={prev} aria-label="Previous work" className={`${arrow} left-3`}>
                ‹
              </button>
              <button type="button" onClick={next} aria-label="Next work" className={`${arrow} right-3`}>
                ›
              </button>
            </>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs tracking-[0.2em] text-maroon-dark/50">
            {index + 1} / {count}
          </p>
          <h2 className="mt-2 font-serif text-3xl text-maroon">{w.category}</h2>
          <p className="mt-2 leading-relaxed text-maroon-dark/70">{w.alt}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={`/shop/${slug}`} variant="primary">View Product</Button>
            <Button href={`/shop/${slug}/customize`} variant="secondary">Customize This</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

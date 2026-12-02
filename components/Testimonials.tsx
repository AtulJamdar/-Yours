"use client";
// components/Testimonials.tsx — ek quote ek baar, dots + arrows, khud aage badhta hai
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/site";
import { ArrowLeft, ArrowRight } from "./Icons";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 6000);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <section
      className="bg-cream-light py-20"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="eyebrow mb-8 text-gold-dark">Kind words</p>
        <div className="grid">
          {testimonials.map((t, idx) => (
            <figure
              key={idx}
              aria-hidden={idx !== i}
              className={`col-start-1 row-start-1 transition-opacity duration-700 ${idx === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <blockquote className="font-serif text-2xl leading-snug italic md:text-4xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-xs tracking-[0.2em] uppercase text-maroon-dark/60">— {t.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 flex items-center justify-center gap-5">
          <button type="button" aria-label="Previous review" onClick={() => setI((i - 1 + n) % n)} className="hover:text-gold-dark"><ArrowLeft /></button>
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Review ${idx + 1}`}
                aria-current={idx === i}
                onClick={() => setI(idx)}
                className={`h-1.5 rounded-full transition-all ${idx === i ? "w-6 bg-maroon-dark" : "w-1.5 bg-maroon-dark/25"}`}
              />
            ))}
          </div>
          <button type="button" aria-label="Next review" onClick={() => setI((i + 1) % n)} className="hover:text-gold-dark"><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}

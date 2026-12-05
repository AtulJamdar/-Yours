"use client";
// app/our-work/page.tsx — Portfolio (trust page). Interactive: category filter pills (bina reload, fade ke saath),
// hover pe "View Work →", click pe lightbox (components/WorkLightbox.tsx). Koi price ya fake story nahi — sirf alt text.
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/components/Button";
import WorkLightbox from "@/components/WorkLightbox";
import { categories } from "@/lib/site";
import { works, categorySlug } from "@/lib/work";

const ALL = "all";

export default function OurWorkPage() {
  const [filter, setFilter] = useState<string>(ALL); // "all" ya site.ts ka category slug
  const [visible, setVisible] = useState(true); // fade ke liye
  const [open, setOpen] = useState<number | null>(null); // filtered list me lightbox index
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filtered = filter === ALL ? works : works.filter((w) => categorySlug[w.category] === filter);

  // Fade out → filter badlo → fade in
  const choose = (slug: string) => {
    if (slug === filter) return;
    if (timer.current) clearTimeout(timer.current);
    setVisible(false);
    timer.current = setTimeout(() => {
      setFilter(slug);
      setVisible(true);
    }, 180);
  };

  const close = useCallback(() => setOpen(null), []);

  const pill = (active: boolean) =>
    `rounded-full border px-4 py-2 text-xs tracking-[0.15em] uppercase transition-colors ${
      active
        ? "border-maroon bg-maroon text-white"
        : "border-maroon-dark/20 text-maroon-dark/70 hover:border-maroon hover:text-maroon"
    }`;

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="font-serif text-5xl text-maroon-dark md:text-6xl">Our Work</h1>
        <p className="mt-5 leading-relaxed text-maroon-dark/70">
          Every stitch tells a story. Real work, made for real people.
        </p>
      </header>

      {/* Filters: All + site.ts ki 14 categories */}
      <nav aria-label="Filter work by category" className="mt-12 flex flex-wrap justify-center gap-2">
        <button type="button" onClick={() => choose(ALL)} aria-pressed={filter === ALL} className={pill(filter === ALL)}>
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => choose(c.slug)}
            aria-pressed={filter === c.slug}
            className={pill(filter === c.slug)}
          >
            {c.name}
          </button>
        ))}
      </nav>

      <p aria-live="polite" className="mt-6 text-center text-sm tracking-[0.15em] text-maroon-dark/60 uppercase">
        {filtered.length} {filtered.length === 1 ? "work" : "works"}
      </p>

      <div className={`transition-opacity duration-200 ${visible ? "opacity-100" : "opacity-0"}`}>
        {filtered.length === 0 ? (
          <p className="mt-14 text-center text-maroon-dark/60">
            Photos for this category are coming soon.
          </p>
        ) : (
          <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {filtered.map((w, i) => (
              <li key={w.id}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`View work: ${w.alt}`}
                  className="group block w-full cursor-pointer text-left"
                >
                  {/* Even = 4/3, odd = 4/5 — grid me movement */}
                  <div className={`relative overflow-hidden rounded-lg ${i % 2 === 0 ? "aspect-[4/3]" : "aspect-[4/5]"}`}>
                    <Image
                      src={w.image}
                      alt={w.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-maroon-dark/0 transition-colors duration-300 group-hover:bg-maroon-dark/40">
                      <span className="text-xs font-medium tracking-[0.2em] text-cream uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        View Work →
                      </span>
                    </div>
                  </div>
                  <h2 className="mt-5 font-serif text-2xl text-maroon">{w.category}</h2>
                  <p className="mt-1 leading-relaxed text-maroon-dark/70">{w.alt}</p>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <section className="mt-20 border-t border-maroon-dark/15 pt-14 text-center">
        <h2 className="font-serif text-4xl text-maroon-dark md:text-5xl">Want yours like this?</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/shop" variant="primary">Shop Collection</Button>
          <Button href="/customize" variant="secondary">Customize Now</Button>
        </div>
      </section>

      {open !== null && filtered[open] && (
        <WorkLightbox items={filtered} index={open} onClose={close} onIndexChange={setOpen} />
      )}
    </main>
  );
}

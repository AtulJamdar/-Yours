"use client";
// components/ProductCarousel.tsx — product cards ki horizontal slider (arrows + swipe)
import { useRef } from "react";
import { formatPrice, products } from "@/lib/site";
import { ArrowLeft, ArrowRight } from "./Icons";
import ProductArt from "./ProductArt";

export default function ProductCarousel() {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-3 text-gold-dark">The collection</p>
            <h2 className="font-serif text-4xl md:text-5xl">Pieces made to be paired</h2>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" aria-label="Previous products" onClick={() => scroll(-1)} className="grid size-11 place-items-center border border-maroon-dark/25 transition-colors hover:border-maroon-dark hover:bg-maroon-dark hover:text-cream">
              <ArrowLeft />
            </button>
            <button type="button" aria-label="Next products" onClick={() => scroll(1)} className="grid size-11 place-items-center border border-maroon-dark/25 transition-colors hover:border-maroon-dark hover:bg-maroon-dark hover:text-cream">
              <ArrowRight />
            </button>
          </div>
        </div>

        <ul
          ref={track}
          className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
        >
          {products.map((p) => (
            <li id={p.key} key={p.key} className="w-[78%] shrink-0 snap-start scroll-mt-40 sm:w-[45%] lg:w-[calc((100%-2.5rem)/3)]">
              <article className="group">
                <div className="overflow-hidden">
                  <ProductArt kind={p.key} alt={p.name} className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl">Personalised {p.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-maroon-dark/65">{p.blurb}</p>
                  </div>
                  <p className="shrink-0 pt-1 text-sm font-medium">{formatPrice(p.price)}</p>
                </div>
                <a href="#contact" className="mt-4 inline-block bg-maroon-dark px-5 py-2.5 text-[0.7rem] font-medium tracking-[0.2em] text-cream uppercase transition-colors hover:bg-gold hover:text-maroon-dark">
                  Personalise
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";
// app/shop/page.tsx — Shop: asli work photos (lib/work.ts) product cards ki tarah, category filter ke saath.
// Poora card → /shop/<category-slug> (Product page; customization wahin hota hai). Koi price/stock/rating nahi.
// Home ke purane /shop?category=<slug> links us category ka filter pehle se select kar dete hain.
import { Suspense, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Button from "@/components/Button";
import { works, workCategories, categorySlug, priceLabel, type WorkCategory } from "@/lib/work";

function ShopGrid() {
  // ?category=<slug> → matching filter (jis category ki photo na ho, woh "All")
  const param = useSearchParams().get("category");
  const [filter, setFilter] = useState<WorkCategory | "All">(
    () => workCategories.find((c) => categorySlug[c] === param) ?? "All",
  );
  const shown = filter === "All" ? works : works.filter((w) => w.category === filter);

  return (
    <>
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {(["All", ...workCategories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`border px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors ${
              filter === c ? "border-maroon-dark bg-maroon-dark text-cream" : "border-maroon-dark/20 text-maroon-dark hover:border-gold-dark"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((w) => (
          <li key={w.id}>
            <Link href={`/shop/${categorySlug[w.category]}`} className="group flex h-full flex-col">
              {/* aspect + relative parent pe, Image fill andar (Our Work wala pattern) */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src={w.image}
                  alt={w.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <h2 className="mt-4 font-serif text-2xl text-maroon-dark">{w.category}</h2>
              <p className="price-text mt-1">{priceLabel(w.price)}</p>
              <p className="mt-1 mb-4 text-sm leading-relaxed text-maroon-dark/70">{w.alt}</p>
              <span className="mt-auto text-sm font-medium text-maroon-dark group-hover:text-gold-dark">
                View Product <span aria-hidden>→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="font-serif text-5xl text-maroon-dark md:text-6xl">Shop</h1>
        <p className="mt-5 leading-relaxed text-maroon-dark/70">
          Select a product to start customizing. Every piece is made to order.
        </p>
      </header>

      {/* useSearchParams ke liye Suspense zaroori hai */}
      <Suspense>
        <ShopGrid />
      </Suspense>

      <div className="mt-16 text-center">
        <Button href="/" variant="secondary">Back to Home</Button>
      </div>
    </main>
  );
}

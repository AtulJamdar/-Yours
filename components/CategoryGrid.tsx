// components/CategoryGrid.tsx — "Shop by Category": lib/site.ts ki saari categories, sirf naam ke saath.
// Har card abhi /shop?category=<slug> pe jaata hai (shop page baad me banega).
import Link from "next/link";
import { categories } from "@/lib/site";

export default function CategoryGrid() {
  return (
    <section aria-labelledby="shop-by-category" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      <h2 id="shop-by-category" className="mb-10 text-center font-serif text-4xl text-maroon-dark md:text-5xl">
        Shop by Category
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/shop?category=${c.slug}`}
              className="group flex h-full min-h-28 items-center justify-between gap-3 border border-maroon-dark/15 bg-cream-light p-5 font-serif text-xl text-maroon-dark transition-colors hover:border-gold-dark md:text-2xl"
            >
              {c.name}
              <span aria-hidden className="text-gold-dark transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

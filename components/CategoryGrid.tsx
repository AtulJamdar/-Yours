// components/CategoryGrid.tsx — "Shop by Category": lib/site.ts ki saari categories, sirf naam ke saath.
// Default: har card /shop?category=<slug> pe jaata hai (Home). `linkTo="customize"` → /customize?product=<slug> (Shop).
import Link from "next/link";
import { categories } from "@/lib/site";

type Props = {
  showHeading?: boolean; // false tab do jab page ka apna heading ho (jaise /shop)
  linkTo?: "shop" | "customize";
  note?: string; // grid ke neeche chhota text
};

export default function CategoryGrid({ showHeading = true, linkTo = "shop", note }: Props) {
  const href = (slug: string) => (linkTo === "customize" ? `/customize?product=${slug}` : `/shop?category=${slug}`);

  return (
    <section aria-labelledby={showHeading ? "shop-by-category" : undefined} className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      {showHeading && (
        <h2 id="shop-by-category" className="mb-10 text-center font-serif text-4xl text-maroon-dark md:text-5xl">
          Shop by Category
        </h2>
      )}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link
              href={href(c.slug)}
              className="group flex h-full min-h-28 items-center justify-between gap-3 border border-maroon-dark/15 bg-cream-light p-5 font-serif text-xl text-maroon-dark transition-colors hover:border-gold-dark md:text-2xl"
            >
              {c.name}
              <span aria-hidden className="text-gold-dark transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </li>
        ))}
      </ul>
      {note && <p className="mt-8 text-center text-sm text-maroon-dark/60">{note}</p>}
    </section>
  );
}

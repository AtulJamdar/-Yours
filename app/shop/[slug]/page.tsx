// app/shop/[slug]/page.tsx — Product page: photo + naam + price + Colour + Quantity + 2 buttons,
// neeche "You May Also Like". Customization alag page pe hai: /shop/[slug]/customize.
// Slug lib/site.ts ki category honi chahiye, warna 404. Koi fake price/backend nahi.
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductPhoto from "@/components/ProductPhoto";
import { categories } from "@/lib/site";
import { works, categorySlug, priceLabel, worksForSlug } from "@/lib/work";
import ProductOptions from "./ProductOptions";

// Saari categories build time pe hi ban jaati hain
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

// Cache Components + Partial Prefetching: params Suspense ke andar await karna zaroori (warna dev me error)
export default function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
      <Suspense fallback={<div className="aspect-[4/5] max-w-xl rounded-lg bg-cream-light" />}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}

// Similar: pehle isi category ki baaki photos, phir doosri categories (har category se ek) — max 3
function similarFor(slug: string, currentId?: string) {
  const same = worksForSlug(slug).filter((w) => w.id !== currentId);
  const seen = new Set<string>();
  const others = works.filter((w) => {
    const s = categorySlug[w.category];
    if (s === slug || seen.has(s)) return false;
    seen.add(s);
    return true;
  });
  return [...same, ...others].slice(0, 3);
}

async function ProductContent({ params }: Pick<PageProps<"/shop/[slug]">, "params">) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const main = worksForSlug(slug)[0]; // sirf pehli photo, koi thumbnail nahi
  const similar = similarFor(slug, main?.id);

  return (
    <>
      {/* TOP: product (dono columns normal scroll, koi sticky nahi) */}
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ProductPhoto photo={main} sizes="(min-width: 1024px) 50vw, 100vw" priority />

        <div className="lg:pt-6">
          <h1 className="font-serif text-5xl text-maroon-dark md:text-6xl">{category.name}</h1>
          <p className="price-text mt-3">{priceLabel(main?.price ?? null)}</p>
          <ProductOptions slug={slug} />
        </div>
      </div>

      {/* BOTTOM: You May Also Like */}
      <section className="mt-20 border-t border-maroon-dark/15 pt-14">
        <h2 className="text-center font-serif text-4xl text-maroon-dark md:text-5xl">You May Also Like</h2>
        <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((w) => (
            <li key={w.id}>
              <Link href={`/shop/${categorySlug[w.category]}`} className="group block">
                <ProductPhoto photo={w} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                <h3 className="mt-4 font-serif text-2xl text-maroon-dark">{w.category}</h3>
                <p className="price-text mt-1">{priceLabel(w.price)}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap justify-center gap-8">
          <Link href="/shop" className="back-link hover:text-gold-dark"><span aria-hidden>←</span> Back to Shop</Link>
          <Link href="/our-work" className="back-link hover:text-gold-dark">View Our Work <span aria-hidden>→</span></Link>
        </div>
      </section>
    </>
  );
}

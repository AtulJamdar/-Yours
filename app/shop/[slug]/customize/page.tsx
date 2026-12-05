// app/shop/[slug]/customize/page.tsx — Customize page (Product page se "Customize This Product").
// Left: wahi product photo; Right: CustomizeForm (apne scroll box me). Colour + qty URL se aate hain.
// Koi backend nahi. Purana /customize route alag hai aur waise hi chalta hai.
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductPhoto from "@/components/ProductPhoto";
import { categories } from "@/lib/site";
import { worksForSlug } from "@/lib/work";
import CustomizePanel from "./CustomizePanel";

// Product page jaisa: saari categories build time pe
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

// params Suspense ke andar await (Cache Components + Partial Prefetching)
export default function CustomizeProductPage({ params }: PageProps<"/shop/[slug]/customize">) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
      <Suspense fallback={<div className="aspect-[4/5] max-w-xl rounded-lg bg-cream-light" />}>
        <CustomizeContent params={params} />
      </Suspense>
    </main>
  );
}

async function CustomizeContent({ params }: Pick<PageProps<"/shop/[slug]/customize">, "params">) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const main = worksForSlug(slug)[0];

  return (
    <>
      <Link href={`/shop/${slug}`} className="back-link hover:text-gold-dark">
        <span aria-hidden>←</span> Back to Product
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* LEFT: photo (no thumbnails, no sticky) */}
        <div>
          <ProductPhoto photo={main} sizes="(min-width: 1024px) 50vw, 100vw" priority />
          <p className="helper-text mt-3">
            Preview photo is same as product page. Without-logo preview will be added later.
          </p>
        </div>

        {/* RIGHT: heading + form */}
        <div>
          <h1 className="font-serif text-4xl text-maroon-dark md:text-5xl">Customize {category.name}</h1>
          {/* useSearchParams (colour/qty) ke liye apna Suspense — photo static rehti hai */}
          <Suspense fallback={<p className="mt-6 text-maroon-dark/60">Loading options…</p>}>
            <div className="mt-6">
              <CustomizePanel slug={slug} />
            </div>
          </Suspense>
        </div>
      </div>
    </>
  );
}

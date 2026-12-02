// components/CategoryTiles.tsx — 6 tiles: 5 products + Bespoke (3 x 2 desktop, 2 x 3 mobile)
import { products } from "@/lib/site";
import ProductArt from "./ProductArt";

const tiles = [
  ...products.map((p) => ({ key: p.key, label: p.name, href: `#${p.key}` })),
  { key: "bespoke" as const, label: "Bespoke Orders", href: "#bespoke" },
];

export default function CategoryTiles() {
  return (
    <section id="shop" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mb-10 text-center">
        <p className="eyebrow mb-3 text-gold-dark">Shop by piece</p>
        <h2 className="font-serif text-4xl md:text-5xl">Choose what we stitch</h2>
      </div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {tiles.map((t, i) => (
          <li key={t.key}>
            <a href={t.href} className="group block">
              <div className="overflow-hidden">
                <ProductArt
                  kind={t.key}
                  alt={t.label}
                  tone={i % 2 ? "dark" : "light"}
                  className="aspect-square transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-3 flex items-center justify-between font-serif text-xl md:text-2xl">
                {t.label}
                <span className="text-gold-dark transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

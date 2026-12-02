// components/Hero.tsx
// Do banners ek ke neeche ek: pehla dark (text left, photo right), doosra light (photo left, text right).
import ProductArt from "./ProductArt";

function Cta({ href, children, variant = "gold" }: { href: string; children: React.ReactNode; variant?: "gold" | "outline" | "dark" }) {
  const cls = {
    gold: "bg-gold text-maroon-dark hover:bg-gold-dark",
    outline: "border border-cream/40 hover:border-gold hover:text-gold",
    dark: "bg-maroon-dark text-cream hover:bg-maroon",
  }[variant];
  return (
    <a href={href} className={`inline-block px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-colors ${cls}`}>
      {children}
    </a>
  );
}

export default function Hero() {
  return (
    <section id="top" aria-label="Featured">
      {/* Banner 1 */}
      <div className="bg-maroon-dark text-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <div className="order-2 md:order-1">
            <p className="eyebrow mb-5 text-gold">Personalised Embroidery Studio</p>
            <h1 className="font-serif text-5xl leading-[1.05] md:text-7xl">
              Stitched with<br />
              your name,<br />
              <span className="text-gold italic">made just for you.</span>
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-cream/75">
              Caps, pouches, handkerchiefs, tees and baby kits — each one embroidered to order
              with the initials, names and dates that matter to you.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Cta href="#shop">Shop the collection</Cta>
              <Cta href="#bespoke" variant="outline">Start a bespoke order</Cta>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/65">
              <span>★ 100+ Happy Clients</span>
              <span>★ Premium Threads</span>
              <span>★ Live Events</span>
            </div>
          </div>
          <div className="relative order-1 md:order-2">
            <ProductArt kind="caps" alt="Embroidered cap" className="aspect-[4/5] md:aspect-[5/6]" />
            <div className="absolute -bottom-4 -left-2 bg-gold px-5 py-3 text-maroon-dark shadow-lg md:-left-6">
              <p className="font-serif text-2xl leading-none">4.9 ★</p>
              <p className="mt-1 text-xs">Rated by Customers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Banner 2 */}
      <div id="gifts" className="bg-cream-light">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <ProductArt kind="babykit" alt="Personalised baby kit" className="aspect-[4/3] bg-cream!" />
          <div className="md:pl-8">
            <p className="eyebrow mb-5 text-gold-dark">New Arrivals</p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              The <span className="italic">Baby Kit</span>, embroidered with their very first name.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-maroon-dark/70">
              A soft bib, cap and handkerchief set — a keepsake gift for new parents that
              they&apos;ll hold on to long after it&apos;s outgrown.
            </p>
            <div className="mt-8">
              <Cta href="#babykit" variant="dark">Personalise a kit</Cta>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

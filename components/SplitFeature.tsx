// components/SplitFeature.tsx — text left, do photos right
import ProductArt from "./ProductArt";

export default function SplitFeature() {
  return (
    <section id="bespoke" className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.3fr]">
      <div>
        <p className="eyebrow mb-4 text-gold-dark">Bespoke</p>
        <h2 className="font-serif text-4xl leading-tight md:text-5xl">
          A gift that says <span className="italic">exactly</span> who it&apos;s for.
        </h2>
        <p className="mt-5 leading-relaxed text-maroon-dark/70">
          Have a logo, a hand-drawn motif or a design in mind? We&apos;ll turn it into
          embroidery — for one special gift, matching sets for a wedding party, or branded
          pieces for your team.
        </p>
        <a href="#contact" className="mt-8 inline-block border-b border-maroon-dark pb-1 text-xs font-medium tracking-[0.2em] uppercase transition-colors hover:border-gold-dark hover:text-gold-dark">
          Tell us your idea
        </a>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <ProductArt kind="pouches" alt="Embroidered pouch" className="aspect-[3/4]" />
        <ProductArt kind="handkerchiefs" alt="Monogrammed handkerchief" tone="dark" className="mt-10 aspect-[3/4]" />
      </div>
    </section>
  );
}

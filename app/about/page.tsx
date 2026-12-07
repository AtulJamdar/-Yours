// app/about/page.tsx — sirf known facts. Koi client name, founding year, customer count, address/phone/email nahi.
// Counts lib/site.ts + lib/customization.ts se aate hain (data badle to page apne aap update).
import Button from "@/components/Button";
import { brand, categories } from "@/lib/site";
import { fontGroups, threadColours, positions, MAX_TEXT_LENGTH } from "@/lib/customization";

const options = [
  {
    title: "Product",
    stat: `${categories.length} categories`,
    body: "T-Shirts, Uniforms, Caps, Pouches, Golf Bags, Baby Kit and more.",
  },
  {
    title: "Text",
    stat: `Up to ${MAX_TEXT_LENGTH} characters`,
    body: "A name, initials, a short line or your brand name.",
  },
  {
    title: "Fonts",
    stat: `${fontGroups.length} groups`,
    body: fontGroups.map((f) => f.name).join(", ") + ".",
  },
  {
    title: "Thread & Position",
    stat: `${threadColours.length} colours · ${positions.length} positions`,
    body: positions.map((p) => p.label).join(", ") + ".",
  },
];

const steps = [
  { title: "Choose Product", body: "Pick from our product categories." },
  { title: "Customize It", body: "Add your text, then choose a font, thread colour and position." },
  { title: "We Stitch It", body: "Your design is embroidered onto the product." },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-maroon-dark text-cream">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 md:py-28">
          <p className="eyebrow text-gold">About {brand.name}</p>
          <h1 className="mt-5 font-serif text-5xl md:text-6xl">Made personal. Made yours.</h1>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-cream/75">
            Every product is stitched with your name, your logo, your story - not just printed.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section aria-labelledby="our-story" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
        <p className="eyebrow text-gold-dark">Our Story</p>
        <h2 id="our-story" className="mt-3 font-serif text-4xl text-maroon-dark md:text-5xl">
          Embroidery, made for you
        </h2>
        <div className="mt-8 space-y-5 leading-relaxed text-maroon-dark/80">
          <p>
            {brand.name} customizes embroidery on products like T-Shirts, Caps, Pouches, Golf Bags, Baby Kit and more.
          </p>
          <p>Each order is made personal - stitched with the name, logo or design you choose.</p>
        </div>
      </section>

      {/* What You Can Customize */}
      <section aria-labelledby="customize-options" className="border-t border-maroon-dark/15 bg-cream-light">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <p className="eyebrow text-center text-gold-dark">Your Choices</p>
          <h2 id="customize-options" className="mt-3 text-center font-serif text-4xl text-maroon-dark md:text-5xl">
            What You Can Customize
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {options.map((o) => (
              <div key={o.title} className="border border-maroon-dark/15 bg-cream p-6">
                <div className="h-px w-10 bg-gold" />
                <h3 className="mt-5 font-serif text-2xl text-maroon-dark">{o.title}</h3>
                <p className="mt-2 font-medium text-gold-dark">{o.stat}</p>
                <p className="mt-3 leading-relaxed text-maroon-dark/70">{o.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-it-works" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
        <p className="eyebrow text-center text-gold-dark">Simple Process</p>
        <h2 id="how-it-works" className="mt-3 text-center font-serif text-4xl text-maroon-dark md:text-5xl">
          How It Works
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="text-center">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-gold font-serif text-xl text-gold-dark">
                {i + 1}
              </span>
              <h3 className="mt-5 font-serif text-2xl text-maroon-dark">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-maroon-dark/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Bottom CTA */}
      <section aria-labelledby="about-cta" className="bg-maroon text-cream">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
          <h2 id="about-cta" className="font-serif text-4xl md:text-5xl">
            Want yours like this?
          </h2>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Button href="/shop" variant="secondary">Shop Collection</Button>
            <Button href="/customize" variant="outline">Customize Now</Button>
          </div>
        </div>
      </section>
    </main>
  );
}

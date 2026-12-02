// components/FinalCTA.tsx — homepage ka aakhri section, burgundy band.
// bg-maroon (thoda halka) use kiya hai taaki neeche wale maroon-dark Footer se alag dikhe.
import Button from "./Button";

export default function FinalCTA() {
  return (
    <section aria-labelledby="final-cta" className="bg-maroon text-cream">
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h2 id="final-cta" className="font-serif text-4xl md:text-5xl">
          Ready to make something yours?
        </h2>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-cream/75">
          Browse ready-made designs or start a custom order.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          {/* Dark background pe primary button dikhta nahi, isliye secondary + outline */}
          <Button href="/shop" variant="secondary">Shop Collection</Button>
          <Button href="/customize" variant="outline">Customize Now</Button>
        </div>
      </div>
    </section>
  );
}

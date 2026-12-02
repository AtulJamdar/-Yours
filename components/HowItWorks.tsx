// components/HowItWorks.tsx — 3 numbered steps, sirf text
import { steps } from "@/lib/site";

export default function HowItWorks() {
  return (
    <section className="bg-maroon-dark text-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-3 text-gold">How it works</p>
          <h2 className="font-serif text-4xl md:text-5xl">Personalising is simple</h2>
          <p className="mt-4 text-cream/70">Three steps from idea to a piece that&apos;s unmistakably yours.</p>
        </div>
        <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="text-center md:px-6">
              <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-dashed border-gold font-serif text-3xl text-gold">
                {i + 1}
              </span>
              <h3 className="font-serif text-2xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-cream/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

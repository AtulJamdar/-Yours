// components/UspStrip.tsx — intro + 4 barabar columns
import { usps } from "@/lib/site";

export default function UspStrip() {
  return (
    <section id="about" className="border-y border-maroon-dark/10 bg-cream-light">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="mx-auto mb-12 max-w-2xl text-center font-serif text-2xl leading-snug md:text-3xl">
          &amp;Yours is a small embroidery studio stitching personal pieces — and bringing our
          machines to your celebrations.
        </p>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {usps.map((u) => (
            <li key={u.title} className="border-t border-gold pt-5">
              <h3 className="text-xs font-medium tracking-[0.2em] uppercase">{u.title}</h3>
              <p className="mt-2 leading-relaxed text-maroon-dark/70">{u.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

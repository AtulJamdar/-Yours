// components/Journal.tsx — 2 blog cards
import { journal } from "@/lib/site";
import ProductArt from "./ProductArt";

const art = ["tshirts", "event"] as const;

export default function Journal() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-3 text-gold-dark">Journal</p>
          <h2 className="font-serif text-4xl md:text-5xl">Notes from the studio</h2>
        </div>
        <a href="#" className="hidden border-b border-maroon-dark pb-1 text-xs tracking-[0.2em] uppercase hover:text-gold-dark sm:block">View all</a>
      </div>
      <ul className="grid gap-10 md:grid-cols-2">
        {journal.map((post, i) => (
          <li key={post.title}>
            <a href="#" className="group grid gap-5 sm:grid-cols-[0.9fr_1fr] sm:items-center">
              <div className="overflow-hidden">
                <ProductArt kind={art[i % art.length]} tone={i ? "dark" : "light"} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-maroon-dark/55">{post.date}</p>
                <h3 className="mt-2 font-serif text-2xl leading-snug group-hover:text-gold-dark">{post.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-maroon-dark/70">{post.excerpt}</p>
                <span className="mt-3 inline-block text-xs tracking-[0.2em] uppercase underline underline-offset-4">Read more</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

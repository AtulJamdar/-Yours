// components/ForBusinesses.tsx — business/team orders. MakeItYours jaisa design, bas ulta:
// desktop pe points left, text right. (Mobile pe heading pehle aata hai.)
import Button from "./Button";

const points = [
  { title: "Uniforms & Shirts", text: "Logo, style and marking" },
  { title: "Corporate Gifting", text: "Pouches, caps, handkerchiefs and more" },
  { title: "Bulk Orders", text: "Golf bags, denim, sets and custom work" },
];

export default function ForBusinesses() {
  return (
    <section aria-labelledby="for-businesses" className="border-y border-maroon-dark/10 bg-cream-light">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div className="md:order-2">
          <h2 id="for-businesses" className="font-serif text-4xl text-maroon-dark md:text-5xl">
            For Businesses &amp; Teams
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-maroon-dark/70">
            Uniforms, corporate gifting and bulk embroidery with your logo. Consistent quality
            for teams of every size.
          </p>
          {/* TODO: business page banne par href "/contact" se badlo */}
          <Button href="/contact" variant="primary" className="mt-8">
            Explore Business Embroidery
          </Button>
        </div>
        <ul className="grid gap-8 sm:grid-cols-3 md:order-1 md:grid-cols-1 lg:grid-cols-3">
          {points.map((p) => (
            <li key={p.title} className="border-t border-gold pt-5">
              <h3 className="font-serif text-2xl text-maroon-dark">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-maroon-dark/70">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

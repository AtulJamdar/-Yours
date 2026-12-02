// components/MakeItYours.tsx — customization ka intro: heading, subtext, 3 points aur ek button.
import Button from "./Button";

const points = [
  { title: "Choose your product", text: "T-shirts, caps, pouches, uniforms and more" },
  { title: "Personalize it", text: "Name, logo, font and thread colour" },
  { title: "We stitch it for you", text: "Handcrafted embroidery, made to order" },
];

export default function MakeItYours() {
  return (
    <section aria-labelledby="make-it-yours" className="border-y border-maroon-dark/10 bg-cream-light">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div>
          <h2 id="make-it-yours" className="font-serif text-4xl text-maroon-dark md:text-5xl">
            Make it Yours
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-maroon-dark/70">
            Choose a product, add your name, logo or design, pick thread colour and font. We
            stitch it just for you.
          </p>
          <Button href="/customize" variant="primary" className="mt-8">
            Start Customizing
          </Button>
        </div>
        <ul className="grid gap-8 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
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

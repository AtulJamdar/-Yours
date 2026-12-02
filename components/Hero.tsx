// components/Hero.tsx — homepage ka pehla section: heading, subtitle aur 2 buttons.
import Button from "./Button";

export default function Hero() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 md:py-28">
      <h1 className="font-serif text-5xl leading-[1.05] text-maroon-dark md:text-7xl">
        Not just stitched. <span className="italic">Made yours.</span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl leading-relaxed text-maroon-dark/70">
        Made personal. Made yours. Discover creative embroidered pieces or personalize
        something special with your own touch.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Button href="/shop" variant="primary">Shop Collection</Button>
        <Button href="/customize" variant="secondary">Customize Now</Button>
      </div>
    </section>
  );
}

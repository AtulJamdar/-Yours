// components/EventsFeature.tsx — badi video/photo block + heading + "Watch" link
import ProductArt from "./ProductArt";
import { PlayIcon } from "./Icons";

export default function EventsFeature() {
  return (
    <section id="events" className="bg-maroon-dark text-cream">
      <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
        <a href="#" className="group relative block" aria-label="Watch: live embroidery at events">
          {/* TODO: yahan event ki video/photo lagao */}
          <ProductArt kind="event" tone="dark" className="aspect-video" />
          <span className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-gold text-maroon-dark transition-transform group-hover:scale-110">
            <PlayIcon className="size-7 translate-x-0.5" />
          </span>
        </a>
        <p className="eyebrow mt-12 mb-4 text-gold">Live embroidery</p>
        <h2 className="font-serif text-4xl md:text-6xl">We bring the studio to your event</h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-cream/70">
          Weddings, brand launches, corporate days and pop-ups — guests choose a piece and
          watch their name stitched on the spot.
        </p>
        <a href="#contact" className="mt-8 inline-block bg-gold px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-maroon-dark uppercase transition-colors hover:bg-gold-dark">
          Book an event
        </a>
      </div>
    </section>
  );
}

// app/not-found.tsx — galat URL pe ye page dikhta hai (404).
// Layout (AnnouncementBar, Navbar, Footer) apne aap iske upar-neeche aa jaata hai.
import Link from "next/link";

// Button ki styling Hero.tsx ke Cta jaisi hi hai
const btn = "inline-block px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-colors";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 md:py-32">
      <p className="eyebrow mb-4 text-gold-dark">Error 404</p>
      <h1 className="font-serif text-5xl text-maroon-dark md:text-6xl">Page not found</h1>
      <p className="mt-5 max-w-md leading-relaxed text-maroon-dark/70">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link href="/" className={`${btn} bg-maroon-dark text-cream hover:bg-maroon`}>
          Go to Homepage
        </Link>
        {/* TODO: shop page banne ke baad "/shop" karo */}
        <Link href="/#shop" className={`${btn} bg-gold text-maroon-dark hover:bg-gold-dark`}>
          Explore Shop
        </Link>
      </div>
    </main>
  );
}

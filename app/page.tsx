// app/page.tsx — homepage ke sections, upar se neeche ke order me
// (AnnouncementBar, Navbar aur Footer ab app/layout.tsx me hain)
import Hero from "@/components/Hero";
import CategoryTiles from "@/components/CategoryTiles";
import HowItWorks from "@/components/HowItWorks";
import SplitFeature from "@/components/SplitFeature";
import UspStrip from "@/components/UspStrip";
import ProductCarousel from "@/components/ProductCarousel";
import EventsFeature from "@/components/EventsFeature";
import Testimonials from "@/components/Testimonials";
import Journal from "@/components/Journal";
import Newsletter from "@/components/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <CategoryTiles />
      <HowItWorks />
      <SplitFeature />
      <UspStrip />
      <ProductCarousel />
      <EventsFeature />
      <Testimonials />
      <Journal />
      <Newsletter />
    </main>
  );
}

// app/page.tsx — poora homepage, upar se neeche ke order me
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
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
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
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
      <Footer />
    </>
  );
}

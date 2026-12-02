// app/page.tsx — naya &Yours homepage (AnnouncementBar, Navbar aur Footer app/layout.tsx me hain).
// Sections upar se neeche ke order me; baaki sections ek-ek karke add honge.
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import MakeItYours from "@/components/MakeItYours";
import HowCustomizationWorks from "@/components/HowCustomizationWorks";
import ForBusinesses from "@/components/ForBusinesses";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <CategoryGrid />
      <MakeItYours />
      <HowCustomizationWorks />
      <ForBusinesses />
      <FinalCTA />
    </main>
  );
}

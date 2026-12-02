// app/page.tsx — naya &Yours homepage (AnnouncementBar, Navbar aur Footer app/layout.tsx me hain).
// Abhi 2 sections hain; baaki sections ek-ek karke add honge.
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";

export default function Home() {
  return (
    <main>
      <Hero />
      <CategoryGrid />
    </main>
  );
}

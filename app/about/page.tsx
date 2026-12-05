// app/about/page.tsx — sirf known facts. Koi founding year, founder story ya numbers nahi.
import PageIntro from "@/components/PageIntro";
import { brand } from "@/lib/site";

export default function AboutPage() {
  return (
    <PageIntro title={`About ${brand.name}`} subtitle={brand.tagline}>
      <div className="mt-10 space-y-5 text-left leading-relaxed text-maroon-dark/80">
        <p>{brand.name} is an embroidery and personalization brand.</p>
        <p>We offer ready-made embroidery products as well as custom embroidery orders.</p>
        <p>
          Customers can choose a product, add a name, logo or design, and select a font and thread colour. Our products
          include uniforms, t-shirts, caps, pouches, baby kits, golf bags and more.
        </p>
      </div>
    </PageIntro>
  );
}

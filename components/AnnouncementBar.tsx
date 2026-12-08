// components/AnnouncementBar.tsx — sabse upar ki maroon strip. Hamesha upar chipki rehti hai (sticky top-0).
// Height fixed h-8 (2rem) hai — Navbar ki nav row isi ke neeche `top-8` pe chipakti hai. Height badlo to wahan bhi badlo.
import { brand } from "@/lib/site";

export default function AnnouncementBar() {
  return (
    <div className="sticky top-0 z-50 flex h-8.5 items-center justify-center bg-maroon-dark px-4 text-center text-[0.72rem] tracking-[0.18em] text-white uppercase">
      {brand.tagline}
    </div>
  );
}

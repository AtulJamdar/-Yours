"use client";
// app/shop/[slug]/customize/CustomizePanel.tsx — URL ke ?colour= aur ?qty= se CustomizeForm pre-fill.
// Desktop pe form apne scroll box me (photo apni jagah rehti hai); mobile pe normal page scroll.
import { useSearchParams } from "next/navigation";
import CustomizeForm from "@/components/CustomizeForm";
import { parseQty } from "@/lib/customization";

export default function CustomizePanel({ slug }: { slug: string }) {
  const params = useSearchParams();
  return (
    // max-h = screen − sticky header (announcement 2rem + nav ~3.5rem) − thoda gap
    // Scrollbar chhupa hai (Firefox: scrollbar-width none, Chrome/Safari: ::-webkit-scrollbar hidden) — wheel/touch scroll chalta hai
    <div className="[scrollbar-width:none] lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pr-2 [&::-webkit-scrollbar]:hidden">
      <CustomizeForm
        productSlug={slug}
        showProductStep={false}
        compact
        initialColour={params.get("colour")}
        quantity={parseQty(params.get("qty")) ?? 1}
        submitLabel="Save & Add to Bag"
        submitMessage="Order backend will be added later."
      />
    </div>
  );
}

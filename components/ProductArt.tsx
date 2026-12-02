// components/ProductArt.tsx
// Asli photo aane tak ye "stitched" placeholder dikhata hai.
// Photo lagani ho: public/images/<key>.jpg daalo aur `src` prop pass karo.
import Image from "next/image";
import type { ProductKey } from "@/lib/site";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const stitch = { ...stroke, strokeDasharray: "3 3" };

function Drawing({ kind }: { kind: ProductKey | "bespoke" | "event" }) {
  switch (kind) {
    case "caps":
      return (<g><path {...stroke} d="M20 62c0-20 14-32 30-32s30 12 30 32H20Z" /><path {...stroke} d="M80 62c8 0 16 2 20 6H20" /><path {...stitch} d="M28 58c0-14 10-22 22-22s22 8 22 22" /><path {...stroke} d="M50 30v-4" /><text x="50" y="54" textAnchor="middle" className="font-serif" fontSize="11" fill="currentColor">AJ</text></g>);
    case "pouches":
      return (<g><rect {...stroke} x="18" y="30" width="64" height="44" rx="6" /><path {...stroke} d="M18 40h64" /><path {...stroke} d="M74 36h10" /><path {...stitch} d="M24 46h52v22H24z" /><text x="50" y="62" textAnchor="middle" className="font-serif" fontSize="11" fill="currentColor">yours</text></g>);
    case "handkerchiefs":
      return (<g><path {...stroke} d="M22 24h56v56H22z" transform="rotate(8 50 52)" /><path {...stitch} d="M28 30h44v44H28z" transform="rotate(8 50 52)" /><path {...stroke} d="M60 62c4-6 10-4 10 1s-6 6-10 2" /><text x="44" y="56" textAnchor="middle" className="font-serif italic" fontSize="13" fill="currentColor">R</text></g>);
    case "tshirts":
      return (<g><path {...stroke} d="M36 22 22 30l-8 14 12 6 4-6v36h40V44l4 6 12-6-8-14-14-8c-2 6-8 9-14 9s-12-3-14-9Z" /><path {...stitch} d="M54 44h12v10H54z" /><path {...stroke} d="M57 49h6" /></g>);
    case "babykit":
      return (<g><path {...stroke} d="M34 34a16 16 0 1 0 32 0" /><path {...stroke} d="M30 34h40" /><path {...stroke} d="M38 36c0 20 4 30 12 34 8-4 12-14 12-34" /><path {...stitch} d="M42 44c0 12 3 18 8 21 5-3 8-9 8-21" /><circle {...stroke} cx="50" cy="52" r="3" /><path {...stroke} d="M74 66c3-4 8-4 10 0" /></g>);
    case "event":
      return (<g><rect {...stroke} x="20" y="40" width="60" height="30" rx="3" /><path {...stroke} d="M30 40V26h40v14M50 26v20" /><circle {...stroke} cx="50" cy="52" r="5" /><path {...stitch} d="M22 78h56" /></g>);
    default: // bespoke
      return (<g><circle {...stroke} cx="50" cy="50" r="26" /><circle {...stitch} cx="50" cy="50" r="20" /><path {...stroke} d="M70 30 84 16M80 16h4v4" /><text x="50" y="56" textAnchor="middle" className="font-serif italic" fontSize="16" fill="currentColor">&amp;</text></g>);
  }
}

export default function ProductArt({
  kind,
  src,
  alt = "",
  tone = "light",
  className = "",
}: {
  kind: ProductKey | "bespoke" | "event";
  src?: string;
  alt?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const toneCls =
    tone === "dark" ? "bg-maroon text-gold" : "bg-cream-light text-maroon-dark/70";
  return (
    <div className={`relative overflow-hidden ${toneCls} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      ) : (
        <>
          {/* Stitched border */}
          <div className="absolute inset-3 border border-dashed border-current opacity-30" aria-hidden />
          <svg viewBox="0 0 100 100" className="absolute inset-0 m-auto h-3/5 w-3/5" role="img" aria-label={alt || kind}>
            <Drawing kind={kind} />
          </svg>
        </>
      )}
    </div>
  );
}

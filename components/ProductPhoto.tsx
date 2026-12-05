// components/ProductPhoto.tsx — 4:5 product photo (aspect + relative parent pe, Image fill andar).
// Photo na ho to "coming soon" box. Product page, Customize page aur "You May Also Like" cards me same.
import Image from "next/image";

type Props = { photo?: { image: string; alt: string }; sizes: string; priority?: boolean };

export default function ProductPhoto({ photo, sizes, priority = false }: Props) {
  if (!photo) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-lg border border-maroon-dark/15 bg-cream-light p-8 text-center text-maroon-dark/70">
        Photos of this product coming soon.
      </div>
    );
  }
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
      <Image
        src={photo.image}
        alt={photo.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover transition-transform group-hover:scale-105"
      />
    </div>
  );
}

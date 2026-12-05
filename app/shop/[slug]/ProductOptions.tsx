"use client";
// app/shop/[slug]/ProductOptions.tsx — Product page: Product Colour + Quantity + 2 buttons (sab sirf state me).
// "Customize This Product" → /shop/<slug>/customize?colour=…&qty=… (alag page). Koi backend/cart nahi.
import { useState } from "react";
import Button from "@/components/Button";
import { productColours, MIN_QTY, MAX_QTY } from "@/lib/customization";

// work.ts me product colour ka data nahi hai, isliye default White
const DEFAULT_COLOUR = "White";

export default function ProductOptions({ slug }: { slug: string }) {
  const [colour, setColour] = useState(DEFAULT_COLOUR);
  const [qty, setQty] = useState(MIN_QTY);
  const [ordered, setOrdered] = useState(false);

  const customizeHref = `/shop/${slug}/customize?${new URLSearchParams({ colour, qty: String(qty) })}`;
  const stepBtn =
    "grid size-10 place-items-center text-lg text-maroon-dark transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div className="mt-8 space-y-8">
      {/* a) Product Colour */}
      <fieldset>
        <legend className="form-label mb-3">Product Colour</legend>
        <div className="flex flex-wrap gap-3">
          {productColours.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-label={c.name}
              aria-pressed={colour === c.name}
              title={c.name}
              onClick={() => setColour(c.name)}
              className={`size-9 rounded-full border-2 p-0.5 transition-colors ${colour === c.name ? "border-maroon-dark" : "border-transparent hover:border-gold-dark"}`}
            >
              <span className="block size-full rounded-full border border-maroon-dark/20" style={{ backgroundColor: c.hex }} />
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-maroon-dark">
          Selected: <span className="font-medium">{colour}</span>
        </p>
        <p className="helper-text mt-1">Swatches are approximate; actual fabric colours may vary.</p>
      </fieldset>

      {/* b) Quantity */}
      <div>
        <p id="qty-label" className="form-label mb-3">Quantity</p>
        <div role="group" aria-labelledby="qty-label" className="inline-flex items-center border border-maroon-dark/20 bg-cream-light">
          <button type="button" aria-label="Decrease quantity" disabled={qty <= MIN_QTY} onClick={() => setQty((q) => Math.max(MIN_QTY, q - 1))} className={stepBtn}>
            −
          </button>
          <span aria-live="polite" className="w-10 text-center text-maroon-dark">{qty}</span>
          <button type="button" aria-label="Increase quantity" disabled={qty >= MAX_QTY} onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))} className={stepBtn}>
            +
          </button>
        </div>
      </div>

      {/* c) Buttons */}
      <div className="flex flex-wrap gap-4">
        <Button href={customizeHref}>Customize This Product</Button>
        <Button variant="secondary" onClick={() => setOrdered(true)}>Add to Bag / Order Now</Button>
      </div>
      {ordered && (
        <p role="status" className="border border-gold-dark/40 bg-cream-light p-4 text-maroon-dark">
          Order feature will be added with backend. Your selection (colour + qty) is saved for now.
        </p>
      )}
    </div>
  );
}

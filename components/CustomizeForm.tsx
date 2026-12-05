"use client";
// components/CustomizeForm.tsx — customization form, /customize aur Product page (/shop/[slug]) dono me same.
// Steps: (Product) → Product Colour → Your Text → Font Group → Thread Colour → Position → Review.
// `showProductStep={false}` (Product page): product pehle se fixed, Product step chhupa rehta hai.
// Sirf demo: koi backend, save ya price nahi.
import { useState, type ReactNode } from "react";
import Button from "@/components/Button";
import { categories } from "@/lib/site";
import { fontGroups, threadColours, productColours, positions, MAX_TEXT_LENGTH } from "@/lib/customization";

type Props = {
  productSlug?: string | null; // site.ts ka slug; galat ho to ignore
  showProductStep?: boolean;
  compact?: boolean; // narrow column ke liye chhote headings + kam columns
  initialColour?: string | null; // Product Colour pehle se select (productColours ka naam; galat ho to ignore)
  quantity?: number; // Review me dikhta hai (Product page se aata hai); na ho to row nahi dikhti
  submitLabel?: string;
  submitMessage?: string;
};

const choice = (active: boolean) =>
  `border px-4 py-3 text-left transition-colors ${
    active ? "border-maroon-dark bg-maroon-dark text-cream" : "border-maroon-dark/15 bg-cream-light text-maroon-dark hover:border-gold-dark"
  }`;

// Step component bahar hai (andar banane se har render pe remount hota — input ka focus chala jaata)
function Step({ n, title, compact, children }: { n: number; title: string; compact: boolean; children: ReactNode }) {
  return (
    <section className={`border-t border-maroon-dark/15 ${compact ? "py-8" : "py-10"}`}>
      <p className="eyebrow mb-2 text-gold-dark">Step {n}</p>
      <h2 className={`mb-6 font-serif text-maroon-dark ${compact ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl"}`}>{title}</h2>
      {children}
    </section>
  );
}

// Colour swatch button (product colour + thread colour dono me)
function Swatch({ hex, label, sub, active, onClick }: { hex: string; label: string; sub?: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`flex items-center gap-3 ${choice(active)}`}>
      <span aria-hidden className="size-7 shrink-0 rounded-full border border-maroon-dark/20" style={{ backgroundColor: hex }} />
      <span>
        {label} {sub && <span className="text-sm opacity-70">{sub}</span>}
      </span>
    </button>
  );
}

export default function CustomizeForm({
  productSlug,
  showProductStep = true,
  compact = false,
  initialColour,
  quantity,
  submitLabel = "Submit Request",
  submitMessage = "This is a demo preview. Order submission will be added with backend.",
}: Props) {
  const [product, setProduct] = useState(() => (categories.some((c) => c.slug === productSlug) ? productSlug! : ""));
  const [productColour, setProductColour] = useState(() => (productColours.some((c) => c.name === initialColour) ? initialColour! : ""));
  const [text, setText] = useState("");
  const [fontGroup, setFontGroup] = useState("");
  const [threadColour, setThreadColour] = useState("");
  const [position, setPosition] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const grid = compact ? "grid grid-cols-2 gap-3 xl:grid-cols-3" : "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4";
  // Product step chhupa ho to baaki steps 1 se shuru
  const first = showProductStep ? 2 : 1;

  const font = fontGroups.find((f) => f.id === fontGroup);
  const thread = threadColours.find((t) => t.name === threadColour);
  const summary = [
    ["Product", categories.find((c) => c.slug === product)?.name],
    ["Product colour", productColour],
    ...(quantity ? [["Quantity", String(quantity)]] : []),
    ["Text", text.trim()],
    ["Font group", font && `${font.name} (${font.codes.join(", ")})`],
    ["Thread colour", thread && `${thread.name}${thread.code ? ` ${thread.code}` : ""}`],
    ["Position", positions.find((p) => p.id === position)?.label],
  ];

  return (
    <div>
      {showProductStep && (
        <Step n={1} title="Product" compact={compact}>
          {!product && <p className="mb-4 text-sm text-maroon-dark/70">Please select a product</p>}
          <div className={grid}>
            {categories.map((c) => (
              <button key={c.slug} type="button" aria-pressed={product === c.slug} onClick={() => setProduct(c.slug)} className={choice(product === c.slug)}>
                {c.name}
              </button>
            ))}
          </div>
        </Step>
      )}

      <Step n={first} title="Product Colour" compact={compact}>
        <div className={grid}>
          {productColours.map((c) => (
            <Swatch key={c.name} hex={c.hex} label={c.name} active={productColour === c.name} onClick={() => setProductColour(c.name)} />
          ))}
        </div>
        <p className="helper-text mt-3">Swatches are approximate; actual fabric colours may vary.</p>
      </Step>

      <Step n={first + 1} title="Your Text" compact={compact}>
        <label htmlFor="custom-text" className="form-label mb-2 block">Name or text</label>
        <input
          id="custom-text"
          value={text}
          maxLength={MAX_TEXT_LENGTH}
          onChange={(e) => setText(e.target.value)}
          className="w-full border border-maroon-dark/15 bg-cream-light px-4 py-3 text-maroon-dark outline-none focus:border-gold-dark"
        />
        <p className="mt-2 text-right text-sm text-maroon-dark/60">{text.length}/{MAX_TEXT_LENGTH}</p>
      </Step>

      <Step n={first + 2} title="Font Group" compact={compact}>
        <fieldset className={compact ? "grid gap-3" : "grid gap-3 sm:grid-cols-2"}>
          <legend className="sr-only">Font group</legend>
          {fontGroups.map((f) => (
            <label key={f.id} className={`flex cursor-pointer items-center gap-3 ${choice(fontGroup === f.id)}`}>
              <input type="radio" name="font-group" value={f.id} checked={fontGroup === f.id} onChange={() => setFontGroup(f.id)} className="accent-gold" />
              <span>
                {f.name} <span className="text-sm opacity-70">({f.codes.join(", ")})</span>
              </span>
            </label>
          ))}
        </fieldset>
      </Step>

      <Step n={first + 3} title="Thread Colour" compact={compact}>
        <div className={grid}>
          {threadColours.map((t) => (
            <Swatch key={t.name} hex={t.hex} label={t.name} sub={t.code} active={threadColour === t.name} onClick={() => setThreadColour(t.name)} />
          ))}
        </div>
        <p className="helper-text mt-3">Swatches are approximate; actual thread shades may vary.</p>
      </Step>

      <Step n={first + 4} title="Position" compact={compact}>
        <div className={compact ? "grid grid-cols-2 gap-3" : "grid grid-cols-2 gap-3 sm:grid-cols-3"}>
          {positions.map((p) => (
            <button key={p.id} type="button" aria-pressed={position === p.id} onClick={() => setPosition(p.id)} className={choice(position === p.id)}>
              {p.label}
            </button>
          ))}
        </div>
      </Step>

      <Step n={first + 5} title="Review" compact={compact}>
        <dl className="border border-maroon-dark/15 bg-cream-light p-6 text-maroon-dark">
          {summary.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-b border-maroon-dark/10 py-3 last:border-0">
              <dt className="text-maroon-dark/60">{label}</dt>
              <dd className="text-right">{value || "Not selected"}</dd>
            </div>
          ))}
        </dl>
        <Button className="mt-8" onClick={() => setSubmitted(true)}>{submitLabel}</Button>
        {submitted && (
          <p role="status" className="mt-6 border border-gold-dark/40 bg-cream-light p-4 text-maroon-dark">
            {submitMessage}
          </p>
        )}
      </Step>
    </div>
  );
}

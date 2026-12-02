// components/HowCustomizationWorks.tsx — 4 numbered steps, sirf text.
const steps = [
  "Select Product",
  "Add Your Text or Logo",
  "Choose Font & Thread Colour",
  "Review & Order",
];

export default function HowCustomizationWorks() {
  return (
    <section aria-labelledby="how-customization-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <h2 id="how-customization-works" className="mb-12 text-center font-serif text-4xl text-maroon-dark md:text-5xl">
        How Customization Works
      </h2>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step} className="text-center">
            {/* Dashed border = silai (stitch) jaisa look */}
            <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-dashed border-gold-dark font-serif text-3xl text-maroon-dark">
              {i + 1}
            </span>
            <h3 className="font-serif text-2xl text-maroon-dark">{step}</h3>
          </li>
        ))}
      </ol>
    </section>
  );
}

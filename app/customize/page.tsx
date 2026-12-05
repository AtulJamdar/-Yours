"use client";
// app/customize/page.tsx — Customize: shared CustomizeForm (Product step ke saath).
// ?product=<slug> ho to woh product pehle se select. Sirf demo: koi backend, save, price nahi.
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import CustomizeForm from "@/components/CustomizeForm";

function FormFromUrl() {
  return <CustomizeForm productSlug={useSearchParams().get("product")} />;
}

export default function CustomizePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pt-16 pb-24 sm:px-6 md:pt-24">
      <header className="mb-10 text-center">
        <h1 className="font-serif text-5xl text-maroon-dark md:text-6xl">Customize</h1>
        <p className="mt-5 leading-relaxed text-maroon-dark/70">
          Choose a product, its colour, your text, a font group, a thread colour and a position.
        </p>
      </header>
      {/* useSearchParams ke liye Suspense zaroori hai */}
      <Suspense>
        <FormFromUrl />
      </Suspense>
    </main>
  );
}

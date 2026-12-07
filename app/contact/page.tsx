"use client";
// app/contact/page.tsx — Contact form (sirf demo, backend baad me) + contact details placeholder.
// Koi phone, email, address, Instagram ya WhatsApp yahan invent mat karna — owner dega.
import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import { categories } from "@/lib/site";

const field =
  "mt-2 w-full border border-maroon-dark/15 bg-cream-light px-4 py-3 text-maroon-dark outline-none focus:border-gold-dark";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  // Abhi koi backend nahi — required fields browser check karta hai, phir demo message
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <header className="text-center">
        <h1 className="font-serif text-5xl text-maroon-dark md:text-6xl">Contact Us</h1>
        <p className="mt-5 leading-relaxed text-maroon-dark/70">Tell us what you want stitched. We will get back to you.</p>
      </header>

      <div className="mt-14 grid gap-10 lg:grid-cols-[3fr_2fr]">
        {/* LEFT: form */}
        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label htmlFor="contact-name" className="form-label">Name *</label>
            <input id="contact-name" name="name" required autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="contact-reach" className="form-label">Phone / Email *</label>
            <input id="contact-reach" name="contact" required className={field} />
            <p className="helper-text mt-2">So we can get back to you.</p>
          </div>
          <div>
            <label htmlFor="contact-product" className="form-label">Product</label>
            <select id="contact-product" name="product" defaultValue="" className={field}>
              <option value="">Select a product (optional)</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" className="form-label">Message *</label>
            <textarea id="contact-message" name="message" required rows={6} className={field} />
            <p className="helper-text mt-2">Tell us the text, logo or design you want stitched.</p>
          </div>
          <Button type="submit">Submit</Button>
          {submitted && (
            <p role="status" className="border border-gold-dark/40 bg-cream-light p-4 text-maroon-dark">
              Contact form backend will be added later.
            </p>
          )}
        </form>

        {/* RIGHT: contact details (placeholder) */}
        <aside className="h-fit border border-maroon-dark/15 bg-cream-light p-8">
          <div className="h-px w-10 bg-gold" />
          <h2 className="mt-5 font-serif text-3xl text-maroon-dark">Contact Details</h2>
          <p className="mt-4 text-maroon-dark/80">Contact details to be added</p>
          <p className="helper-text mt-2">Owner will provide phone / email / address.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/our-work">View Our Work</Button>
            <Button href="/shop" variant="secondary">Shop Collection</Button>
          </div>
        </aside>
      </div>
    </main>
  );
}

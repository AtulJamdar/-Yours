"use client";
// components/Newsletter.tsx — email form (abhi backend nahi hai, sirf thank-you dikhata hai)
import { useState } from "react";

export default function Newsletter({ compact = false }: { compact?: boolean }) {
  const [done, setDone] = useState(false);

  const form = done ? (
    <p className="text-sm text-gold" role="status">Thank you — you&apos;re on the list.</p>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: yahan apna email service (Mailchimp, etc.) connect karo
        setDone(true);
      }}
      className="flex w-full max-w-md"
    >
      <label htmlFor={compact ? "nl-footer" : "nl-main"} className="sr-only">Email address</label>
      <input
        id={compact ? "nl-footer" : "nl-main"}
        type="email"
        required
        placeholder="Your email"
        className="min-w-0 flex-1 border border-current/30 bg-transparent px-4 py-3 text-sm placeholder:opacity-60 focus:border-gold focus:outline-none"
      />
      <button type="submit" className="bg-gold px-5 text-xs font-medium tracking-[0.2em] text-maroon-dark uppercase hover:bg-gold-dark">
        Join
      </button>
    </form>
  );

  if (compact) return form;

  return (
    <section className="bg-gold/25">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center sm:px-6">
        <h2 className="font-serif text-4xl">Join the &amp;Yours circle</h2>
        <p className="mt-3 mb-7 text-maroon-dark/70">New pieces, event dates and the occasional offer — never more than twice a month.</p>
        {form}
      </div>
    </section>
  );
}

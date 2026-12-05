// components/PageIntro.tsx — simple inner pages (Our Work, About, Contact) ka common layout:
// burgundy heading, subtext, aur neeche page ka content.
import type { ReactNode } from "react";

export default function PageIntro({ title, subtitle, children }: { title: string; subtitle: string; children?: ReactNode }) {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center sm:px-6 md:py-24">
      <h1 className="font-serif text-5xl text-maroon-dark md:text-6xl">{title}</h1>
      <p className="mt-5 leading-relaxed text-maroon-dark/70">{subtitle}</p>
      {children}
    </main>
  );
}

// "Coming soon" type message ke liye light box
export function PlaceholderBox({ children }: { children: ReactNode }) {
  return <div className="mt-10 w-full border border-maroon-dark/15 bg-cream-light p-8 text-maroon-dark">{children}</div>;
}

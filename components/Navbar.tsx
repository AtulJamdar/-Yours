"use client";
// components/Navbar.tsx — header ke 2 hisse (AnnouncementBar app/layout.tsx me inke upar hai):
//   1) Logo row  — cream, beech me logo, sticky NAHI (scroll par upar chala jaata hai)
//   2) Nav row   — sticky top-8 (AnnouncementBar h-8 ke theek neeche): left search, beech me menu, right account + bag.
// Dono <body> ke direct children hain (fragment) — tabhi nav row poore page par chipki rehti hai.
// Icons abhi sirf decorative hain (koi function nahi). Mobile pe hamburger se side drawer khulta hai.
import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks, socials } from "@/lib/site";
import Logo from "./Logo";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon, SocialIcon, UserIcon } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  // Drawer khula ho to page scroll band
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* 1) Logo row — scrolls away */}
      <div className="bg-cream py-4 text-center">
        <Link href="/" className="inline-block">
          <Logo variant="dark" priority className="h-12 md:h-14" />
        </Link>
      </div>

      {/* 2) Nav row — sticky, AnnouncementBar ke neeche. h-16 (64px), koi shadow nahi — sirf neeche border. */}
      <header className="sticky top-8 z-40  bg-cream text-maroon-dark shadow-none">
        <div className="mx-auto grid h-72px max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button type="button" className="-ml-1 p-1 md:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <MenuIcon className="size-7" />
            </button>
            <span aria-hidden className="text-maroon-dark/80"><SearchIcon className="size-7" /></span>
          </div>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-10 text-17px tracking-[0.16em] uppercase">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-5 transition-colors hover:text-gold-dark focus-visible:text-gold-dark">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* Mobile pe beech ka khaali column (menu drawer me hai) */}
          <span className="md:hidden" />

          <div aria-hidden className="flex items-center justify-end gap-4 text-maroon-dark/80">
            <UserIcon className="size-7" />
            <span className="relative">
              <BagIcon className="size-7" />
              <span className="absolute -top-1.5 -right-2 grid size-5 place-items-center rounded-full bg-gold text-[0.7rem] font-medium text-maroon-dark">0</span>
            </span>
          </div>
        </div>

        {/* Mobile drawer */}
        <div className={`fixed inset-0 z-50 md:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
          <div className={`absolute inset-0 bg-black/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
          <aside
            className={`absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-maroon-dark text-cream transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}
            style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
          >
            <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4">
              <Link href="/" onClick={() => setOpen(false)}>
                <Logo variant="light" className="h-10" />
              </Link>
              <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}><CloseIcon /></button>
            </div>
            <ul className="flex-1 overflow-y-auto px-5 py-2 text-sm tracking-[0.14em] uppercase">
              {navLinks.map((item) => (
                <li key={item.href} className="border-b border-cream/10">
                  <Link href={item.href} onClick={() => setOpen(false)} className="block py-4 hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex gap-5 border-t border-cream/10 px-5 py-5">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} className="text-cream/70 hover:text-gold">
                  <SocialIcon name={s.label} className="size-5" />
                </a>
              ))}
            </div>
          </aside>
        </div>
      </header>
    </>
  );
}

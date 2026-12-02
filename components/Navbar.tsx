"use client";
// components/Navbar.tsx
// Teen line: (1) social icons + utility icons, (2) beech me logo, (3) menu with dropdowns.
// Mobile pe hamburger se side drawer khulta hai.
import { useEffect, useState } from "react";
import { navMenu, socials } from "@/lib/site";
import { BagIcon, ChevronDown, CloseIcon, MenuIcon, SearchIcon, SocialIcon, UserIcon } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Drawer khula ho to page scroll band
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 bg-maroon-dark text-cream transition-shadow ${scrolled ? "shadow-lg shadow-black/20" : ""}`}>
      {/* Row 1 + 2: socials | logo | icons */}
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="-ml-1 p-1 md:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
          <ul className="hidden items-center gap-4 md:flex">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} className="text-cream/70 transition-colors hover:text-gold">
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#top"
          className={`font-serif tracking-wide transition-all duration-300 ${scrolled ? "py-3 text-3xl" : "py-5 text-4xl md:py-7 md:text-5xl"}`}
        >
          &amp;<span className="text-gold italic">Yours</span>
        </a>

        <div className="flex items-center justify-end gap-4">
          <a href="#" aria-label="Search" className="hidden hover:text-gold sm:block"><SearchIcon /></a>
          <a href="#" aria-label="Account" className="hidden hover:text-gold sm:block"><UserIcon /></a>
          <a href="#" aria-label="Bag, 0 items" className="relative hover:text-gold">
            <BagIcon />
            <span className="absolute -top-1.5 -right-2 grid size-4 place-items-center rounded-full bg-gold text-[0.6rem] font-medium text-maroon-dark">0</span>
          </a>
        </div>
      </div>

      {/* Row 3: desktop menu */}
      <nav aria-label="Main" className="hidden border-t border-cream/10 md:block">
        <ul className="mx-auto flex max-w-7xl items-center justify-center gap-10 px-6 text-[0.78rem] tracking-[0.16em] uppercase">
          {navMenu.map((item) => (
            <li key={item.label} className="group relative">
              <a href={item.href} className="flex items-center gap-1.5 py-3.5 transition-colors hover:text-gold group-focus-within:text-gold">
                {item.label}
                {item.children && <ChevronDown className="size-3 transition-transform group-hover:rotate-180" />}
              </a>
              {item.children && (
                <div className="invisible absolute top-full left-1/2 min-w-52 -translate-x-1/2 translate-y-1 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="border-t-2 border-gold bg-cream-light py-3 text-maroon-dark shadow-xl">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <a href={c.href} className="block px-5 py-2 text-[0.72rem] tracking-[0.14em] hover:bg-cream hover:text-gold-dark">
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 md:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col bg-maroon-dark transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}
          style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        >
          <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4">
            <span className="font-serif text-3xl">&amp;<span className="text-gold italic">Yours</span></span>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}><CloseIcon /></button>
          </div>
          <ul className="flex-1 overflow-y-auto px-5 py-2 text-sm tracking-[0.14em] uppercase">
            {navMenu.map((item) => (
              <li key={item.label} className="border-b border-cream/10">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 uppercase"
                      aria-expanded={expanded === item.label}
                      onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    >
                      {item.label}
                      <ChevronDown className={`size-3.5 transition-transform ${expanded === item.label ? "rotate-180" : ""}`} />
                    </button>
                    <div className={`grid overflow-hidden transition-all ${expanded === item.label ? "grid-rows-[1fr] pb-3" : "grid-rows-[0fr]"}`}>
                      <ul className="min-h-0">
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <a href={c.href} onClick={() => setOpen(false)} className="block py-2 pl-3 text-xs text-cream/75 normal-case tracking-normal hover:text-gold">
                              {c.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <a href={item.href} onClick={() => setOpen(false)} className="block py-4">{item.label}</a>
                )}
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
  );
}

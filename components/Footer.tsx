// components/Footer.tsx — 4 columns + neeche patli bar
import { brand, footerLinks, socials } from "@/lib/site";
import { SocialIcon } from "./Icons";
import Logo from "./Logo";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer id="contact" className="bg-maroon-dark text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_1.2fr_1fr]">
        <div>
          <div className="mb-6">
            <Logo variant="light" className="h-12" />
          </div>
          <h3 className="eyebrow mb-5 text-gold">About</h3>
          <p className="max-w-xs leading-relaxed text-cream/70">
            &amp;Yours - Made personal. Made yours. Embroidery and personalized products -
            uniforms, t-shirts, caps, pouches, baby kits, golf bags and more.
          </p>
          <div className="mt-6 flex gap-4">
            {socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="text-cream/70 hover:text-gold">
                <SocialIcon name={s.label} className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-5 text-gold">Info</h3>
          <ul className="space-y-2.5 text-sm text-cream/75">
            {footerLinks.map((l) => (
              <li key={l.label}><a href={l.href} className="hover:text-gold">{l.label}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5 text-gold">Stay in touch</h3>
          <p className="mb-5 text-sm text-cream/70">Event dates and new pieces, straight to your inbox.</p>
          <Newsletter compact />
        </div>

        <div>
          <p className="text-sm text-cream/70">{brand.tagline}</p>
          <address className="mt-5 space-y-1 text-sm not-italic text-cream/75">
            {/* TODO: asli contact details lib/site.ts (brand) me aane par yahan dikhao */}
            <p>Contact details to be added</p>
          </address>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 &amp;Yours. All rights reserved.</p>
          <ul className="flex flex-wrap gap-5">
            <li><a href="#" className="hover:text-gold">Privacy</a></li>
            <li><a href="#" className="hover:text-gold">Terms</a></li>
            <li><a href="#" className="hover:text-gold">Shipping</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

// components/Button.tsx — poori site ka ek hi button/CTA.
// `href` do to link (<a>) banta hai, na do to <button> banta hai.
import Link from "next/link";
import type { ComponentProps } from "react";

const base = "inline-block px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-colors";

const variants = {
  primary: "bg-maroon-dark text-cream hover:bg-maroon", // dark / burgundy
  secondary: "bg-gold text-maroon-dark hover:bg-gold-dark", // gold
  outline: "border border-cream/40 hover:border-gold hover:text-gold", // dark background pe halka button (Hero)
};

type Variant = keyof typeof variants;

type LinkProps = { href: string; variant?: Variant } & Omit<ComponentProps<typeof Link>, "href">;
type ButtonProps = { href?: undefined; variant?: Variant } & ComponentProps<"button">;

// Sab classes ek string me jodta hai (extra className ho to end me lagti hai)
function classes(variant: Variant = "primary", className?: string) {
  return [base, variants[variant], className].filter(Boolean).join(" ");
}

export default function Button(props: LinkProps | ButtonProps) {
  if (props.href !== undefined) {
    const { variant, className, ...linkProps } = props;
    return <Link {...linkProps} className={classes(variant, className)} />;
  }
  const { variant, className, type = "button", ...buttonProps } = props;
  return <button type={type} {...buttonProps} className={classes(variant, className)} />;
}

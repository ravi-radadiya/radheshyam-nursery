import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

const variants = {
  lime: "bg-lime text-forest hover:bg-lime-hover",
  dark: "bg-forest text-white hover:bg-forest-3",
  outlineLight: "border-[1.5px] border-white/70 text-white hover:bg-white/8",
  outlineDark: "border-[1.5px] border-forest text-forest hover:bg-forest/5",
  plain: "text-forest underline underline-offset-4",
} as const;

const sizes = {
  sm: "min-h-12.5 px-5 text-base",
  md: "min-h-13.5 px-6 text-[17px]",
  lg: "min-h-14 px-6.5 text-[17px]",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

type Look = { variant: ButtonVariant; size?: ButtonSize; className?: string };

/**
 * Classes for a button-shaped link or button. Exported for the rare link that needs props
 * ButtonLink does not pass on (see the plant catalogue's reset link).
 */
export function buttonClasses({ variant, size = "md", className = "" }: Look) {
  // Outlined buttons on dark read lighter at semibold, except in the compact size.
  const weight = variant === "outlineLight" && size !== "sm" ? "font-semibold" : "font-bold";
  return `group inline-flex items-center justify-center gap-2.5 rounded-md transition-[translate,background-color] duration-150 ease-[ease] hover:-translate-y-px ${sizes[size]} ${variants[variant]} ${weight} ${className}`;
}

/**
 * A link styled as a button. Paths starting with "/" use next/link; anything else (tel:, mailto:,
 * WhatsApp) is a plain anchor, opened in a new tab when `external` is set.
 */
export function ButtonLink({
  href,
  external = false,
  children,
  "aria-label": ariaLabel,
  ...look
}: Look & { href: string; external?: boolean; children: ReactNode; "aria-label"?: string }) {
  const className = buttonClasses(look);
  if (href.startsWith("/")) {
    return (
      <Link href={href} aria-label={ariaLabel} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

/** A <button> styled as a button. */
export function Button({
  variant,
  size,
  className = "",
  type = "button",
  ...props
}: Look & Omit<ComponentPropsWithoutRef<"button">, "className">) {
  return <button type={type} className={buttonClasses({ variant, size, className: `cursor-pointer ${className}` })} {...props} />;
}

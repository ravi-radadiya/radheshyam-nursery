import type { ReactNode } from "react";
import { Container } from "./Container";

/**
 * Background tones for full-width bands. Dark bands also turn the keyboard focus ring lime,
 * since the default forest ring would not show on forest green.
 */
export const tones = {
  light: "",
  lime: "bg-lime",
  dark: "bg-forest text-white **:focus-visible:outline-lime",
} as const;

export type Tone = keyof typeof tones;

/** A full-width band in one of the tones, with its content in the page column. */
export function Section({
  tone = "light",
  id,
  label,
  className = "",
  containerClassName = "",
  children,
}: {
  tone?: Tone;
  id?: string;
  label?: string;
  /** Classes for the full-width band. */
  className?: string;
  /** Classes for the content column inside it, usually the vertical padding. */
  containerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-label={label} className={`${tones[tone]} ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

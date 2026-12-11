import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";

/** Dark title band for inner pages. Starts at the top of the page, under the floating header. */
export function PageHead({
  title,
  intro,
  as: Tag = "h1",
  className = "py-12",
  children,
}: {
  title: string;
  intro?: ReactNode;
  /** The plants fallback renders a placeholder <p> instead of the real <h1>. */
  as?: "h1" | "p";
  /** Classes for the content column, usually the vertical padding. */
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Section tone="dark" className="pt-28" containerClassName={className}>
      <Tag className="text-[clamp(64px,10vw,128px)] font-extrabold leading-[0.86] font-stretch-66% tracking-[-0.01em]">
        {title}
      </Tag>
      {intro && <p className="mt-4 max-w-[38em] text-[19px] leading-normal text-mist-2">{intro}</p>}
      {children}
    </Section>
  );
}

import type { ReactNode } from "react";

/** A section heading in the condensed display face, at the shared section size. */
export function SectionTitle({
  as: Tag = "h2",
  className = "",
  children,
}: {
  as?: "h1" | "h2" | "h3";
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={`font-extrabold font-stretch-66% tracking-[-0.01em] text-section ${className}`}>{children}</Tag>;
}

/** A section's title with something beside it (a short intro, a link or a button), bottom-aligned. */
export function SectionHeader({
  title,
  titleClassName = "",
  className = "mb-12 gap-6",
  children,
}: {
  title: ReactNode;
  titleClassName?: string;
  /** Spacing: the bottom margin and the gap between title and aside. */
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`flex flex-wrap items-end justify-between ${className}`}>
      <SectionTitle className={titleClassName}>{title}</SectionTitle>
      {children}
    </div>
  );
}

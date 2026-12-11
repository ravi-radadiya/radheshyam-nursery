import type { ComponentPropsWithoutRef, ElementType } from "react";

type ContainerProps<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>;

/** The page's content column: 1320px at most, centred, with side padding. */
export function Container<T extends ElementType = "div">({ as, className = "", ...props }: ContainerProps<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={`mx-auto w-full max-w-330 px-8 max-sm:px-4 ${className}`} {...props} />;
}

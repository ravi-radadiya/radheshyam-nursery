import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** A lime icon in a forest-green circle, used on lime bands. */
export function IconCircle({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-12 items-center justify-center rounded-full bg-forest text-lime">
      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}

/** A forest icon on a soft lime square, used in ruled lists. */
export function IconTile({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <span className={`flex size-12 shrink-0 items-center justify-center rounded-md bg-lime-soft text-forest max-sm:size-10 ${className}`}>
      {children}
    </span>
  );
}

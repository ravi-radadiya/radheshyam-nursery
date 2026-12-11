import Link from "next/link";
import type { MouseEvent } from "react";
import { CategoryIcon } from "@/components/icons/PlantIcons";
import { categories } from "@/lib/plants";
import { hrefFor } from "./paths";

const chips = [{ slug: null, name: "All plants" }, ...categories];

/**
 * The category filter. Each chip is a real link, so it can be opened in a new tab; a plain click
 * is handed to onPick, which swaps the category in place.
 */
export function CategoryChips({
  activeSlug,
  onPick,
}: {
  activeSlug: string | null;
  onPick: (e: MouseEvent<HTMLAnchorElement>, slug: string | null) => void;
}) {
  return (
    <nav aria-label="Plant categories" className="flex flex-wrap gap-2">
      {chips.map((c) => {
        const on = activeSlug === c.slug;
        return (
          <Link
            key={c.slug ?? "all"}
            href={hrefFor(c.slug)}
            prefetch={false}
            scroll={false}
            onClick={(e) => onPick(e, c.slug)}
            aria-current={on ? "page" : undefined}
            className={`inline-flex min-h-11 items-center gap-2 rounded-md border-[1.5px] px-4 text-[15px] font-bold transition-colors ${
              on ? "border-lime bg-lime text-forest" : "border-white/30 text-white hover:border-white/60"
            }`}
          >
            <CategoryIcon slug={c.slug} size={17} strokeWidth={2} className={on ? "" : "text-lime"} />
            {c.name}
          </Link>
        );
      })}
    </nav>
  );
}

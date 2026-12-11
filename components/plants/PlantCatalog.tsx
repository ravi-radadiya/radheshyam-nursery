"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { RotateCcw } from "lucide-react";
import { PageHead } from "@/components/layout/PageHead";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { plants } from "@/lib/plants";
import { site } from "@/lib/site";
import { CategoryChips } from "./CategoryChips";
import { PlantCard } from "./PlantCard";
import { PlantDialog } from "./PlantDialog";
import { PlantSearch } from "./PlantSearch";
import { categoryFromPath, categoryName, hrefFor } from "./paths";

/**
 * The plants page: heading, category filter, search, the grid and the photo popup.
 * The URL is the source of truth for the category, so /plants/trees can be shared and indexed.
 * Picking a category updates the URL in place, without a page load.
 */
export function PlantCatalog() {
  const pathname = usePathname();
  const active = categoryFromPath(pathname);
  const [query, setQuery] = useState("");
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return plants.filter((p) => {
      if (active && p.category !== active.slug) return false;
      if (!q) return true;
      return [p.name, p.botanical, categoryName(p.category), ...p.tags].some((s) => s.toLowerCase().includes(q));
    });
  }, [active, query]);

  const index = openSlug ? visible.findIndex((p) => p.slug === openSlug) : -1;
  const current = index >= 0 ? visible[index] : null;

  useEffect(() => {
    document.title = `${active ? active.name : "Plants"} | ${site.name}`;
  }, [active]);

  const pick = (e: MouseEvent<HTMLAnchorElement>, slug: string | null) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    window.history.pushState(null, "", hrefFor(slug));
  };

  const step = (by: number) => {
    if (visible.length === 0 || index < 0) return;
    setOpenSlug(visible[(index + by + visible.length) % visible.length].slug);
  };

  return (
    <>
      <PageHead
        title={active ? active.name : "Our plants"}
        intro={`${active ? `${active.intro} ` : "Pick a category or search by name. "}Tap any plant to see a bigger photo.`}
      >
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
          <CategoryChips activeSlug={active?.slug ?? null} onPick={pick} />
          <PlantSearch value={query} onChange={setQuery} />
        </div>
      </PageHead>

      <Container as="section" className="pb-24 pt-14" aria-label="Plant list">
        <p aria-live="polite" className="mb-6 text-[15px] font-semibold text-muted">
          {visible.length === 1 ? "1 plant" : `${visible.length} plants`}
          {query.trim() && ` matching “${query.trim()}”`}
        </p>

        {visible.length > 0 ? (
          <ul className="grid grid-cols-4 gap-x-5 gap-y-7 max-lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-x-3 max-md:gap-y-5">
            {visible.map((p, i) => (
              <li key={p.slug}>
                <PlantCard plant={p} eager={i < 4} onOpen={() => setOpenSlug(p.slug)} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-10">
            <p className="text-[clamp(32px,4vw,48px)] font-extrabold leading-none font-stretch-66% tracking-[-0.01em] text-muted">
              No plants match that. Try another name or category.
            </p>
            <Link
              href="/plants"
              prefetch={false}
              scroll={false}
              onClick={(e) => {
                setQuery("");
                pick(e, null);
              }}
              className={buttonClasses({ variant: "dark", className: "mt-6" })}
            >
              <RotateCcw size={18} strokeWidth={2} aria-hidden="true" />
              Show all plants
            </Link>
          </div>
        )}

        {plants.some((p) => p.credit) && (
          <p className="mt-14 max-w-[46em] text-[13px] leading-relaxed text-muted">
            Some photos are by Wikimedia Commons contributors, used under their licences. Open a plant to see its photo
            credit.
          </p>
        )}
      </Container>

      <PlantDialog
        plant={current}
        position={current ? `${index + 1} of ${visible.length}` : ""}
        onClose={() => setOpenSlug(null)}
        onStep={step}
      />
    </>
  );
}

"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { LeafMark, SproutMark } from "@/components/icons/NatureMarks";
import { Grass } from "@/components/ui/Grass";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Moves the little garden (grass, sprouts, leaves) onto the active link. The box slides and resizes
 * with a CSS transition; on the way the garden sinks into the ground and grows back at the new link.
 * On first load it grows in.
 */
function useNavGarden(
  activeHref: string | null,
  navRef: RefObject<HTMLElement | null>,
  boxRef: RefObject<HTMLDivElement | null>,
  gardenRef: RefObject<HTMLDivElement | null>,
  links: RefObject<Map<string, HTMLAnchorElement>>,
) {
  const last = useRef<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const navEl = navRef.current;
    const box = boxRef.current;
    const garden = gardenRef.current;
    if (!navEl || !box || !garden) return;

    const place = (animate: boolean) => {
      const link = activeHref ? links.current.get(activeHref) : undefined;
      if (!link || link.getClientRects().length === 0) {
        box.style.opacity = "0";
        last.current = null;
        return;
      }
      // The link's box, measured from the nav's padding edge (where `left: 0` puts the garden).
      const linkBox = link.getBoundingClientRect();
      const left = linkBox.left - navEl.getBoundingClientRect().left - navEl.clientLeft;
      const width = linkBox.width;
      const prev = last.current;
      // Layout changes (resize, fonts) that don't move the link need no work.
      if (!animate && prev && Math.abs(left - prev.left) < 0.5 && Math.abs(width - prev.width) < 0.5) return;

      box.style.transition = animate && prev ? "" : "none";
      box.style.transform = `translateX(${left}px)`;
      box.style.width = `${width}px`;
      box.style.opacity = "1";
      last.current = { left, width };

      if (!animate || prefersReducedMotion()) return;
      if (!prev) {
        garden.animate(
          [
            { transform: "scaleY(0)", opacity: 0 },
            { transform: "scaleY(1.15)", opacity: 1, offset: 0.75 },
            { transform: "scaleY(1)", opacity: 1 },
          ],
          { duration: 520, delay: 150, easing: "ease-out", fill: "backwards" },
        );
        return;
      }
      const move = left + width / 2 - (prev.left + prev.width / 2);
      if (Math.abs(move) <= 1) return;
      garden.animate(
        [
          { transform: "scaleY(1)", opacity: 1 },
          { transform: "scaleY(0)", opacity: 0, offset: 0.25 },
          { transform: "scaleY(0)", opacity: 0, offset: 0.65 },
          { transform: "scaleY(1.15)", opacity: 1, offset: 0.88 },
          { transform: "scaleY(1)", opacity: 1 },
        ],
        { duration: 760, easing: "ease-in-out" },
      );
    };

    place(true);
    const ro = new ResizeObserver(() => place(false));
    ro.observe(navEl);
    links.current.forEach((el) => ro.observe(el));
    document.fonts?.ready.then(() => place(false));
    return () => ro.disconnect();
  }, [activeHref, navRef, boxRef, gardenRef, links]);
}

/**
 * A little garden around the active desktop link: grass below the label, sprouts at the sides and
 * two leaves at the top corners. Render it after the links, so their refs are set when it measures.
 */
export function NavGarden({
  activeHref,
  navRef,
  links,
}: {
  activeHref: string | null;
  navRef: RefObject<HTMLElement | null>;
  links: RefObject<Map<string, HTMLAnchorElement>>;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const gardenRef = useRef<HTMLDivElement>(null);
  useNavGarden(activeHref, navRef, boxRef, gardenRef, links);

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none absolute left-0 top-[calc(50%-20px)] z-10 h-10 transition-[transform,width,opacity] duration-650 ease-[cubic-bezier(0.65,0,0.35,1)] max-nav:hidden"
    >
      <div ref={gardenRef} className="absolute inset-0 origin-bottom">
        <Grass className="absolute inset-x-2.5 bottom-0.75 h-2.25" />
        <SproutMark size={19} className="absolute bottom-0.5 -left-1 origin-bottom -scale-x-100 animate-sway" />
        <SproutMark size={19} className="absolute bottom-0.5 -right-1 origin-bottom animate-sway [animation-delay:-2.2s]" />
        <LeafMark size={9} className="absolute left-0.5 top-1 -scale-x-100 rotate-12" />
        <LeafMark size={9} className="absolute right-0.5 top-1 -rotate-12" />
      </div>
    </div>
  );
}

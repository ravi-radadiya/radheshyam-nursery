"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { CategoryIcon, TagIcon } from "@/components/icons/PlantIcons";
import { Button } from "@/components/ui/Button";
import type { Plant } from "@/lib/plants";
import { categoryName } from "./paths";

/**
 * The full-screen plant popup: a big photo beside the plant's details, with previous/next.
 * A native <dialog>, so focus trapping and Escape come from the browser. Closing it in any way
 * calls onClose, which clears the open plant.
 */
export function PlantDialog({
  plant,
  position,
  onClose,
  onStep,
}: {
  plant: Plant | null;
  /** "3 of 24", shown beside the buttons. */
  position: string;
  onClose: () => void;
  onStep: (by: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (plant && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!plant && dialog.open) {
      dialog.close();
    }
  }, [plant]);

  return (
    <dialog
      ref={ref}
      aria-label={plant?.name}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onStep(1);
        if (e.key === "ArrowLeft") onStep(-1);
      }}
      className="fixed inset-0 size-full max-h-none max-w-none items-center justify-center bg-[rgba(10,18,7,0.94)] p-6 text-white open:flex max-sm:p-4 **:focus-visible:outline-lime"
    >
      {plant && (
        <div className="grid max-h-full w-full max-w-270 grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center gap-10 overflow-auto max-md:grid-cols-1 max-md:gap-5">
          <Image
            src={plant.image.src}
            alt={plant.image.alt}
            width={720}
            height={900}
            sizes="(max-width: 760px) 100vw, 560px"
            className="block aspect-4/5 max-h-[82vh] w-full rounded-md bg-forest-2 object-cover max-md:max-h-[52vh]"
          />
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded bg-lime px-2.5 py-1.5 text-[13px] font-bold text-forest">
                <CategoryIcon slug={plant.category} size={15} strokeWidth={2} />
                {categoryName(plant.category)}
              </span>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close"
                onClick={() => ref.current?.close()}
                className="flex size-12 cursor-pointer items-center justify-center rounded-md bg-lime text-forest"
              >
                <X size={22} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
            <h2 className="mt-5 text-[clamp(52px,7vw,96px)] font-extrabold leading-[0.86] font-stretch-66% tracking-[-0.01em]">
              {plant.name}
            </h2>
            <p className="mt-2.5 text-[21px] italic text-mist-2">{plant.botanical}</p>
            <ul className="mt-7 border-t border-white/20">
              {plant.tags.map((t) => (
                <li key={t} className="flex items-center gap-3 border-b border-white/20 py-3.25 text-lg font-medium">
                  <TagIcon tag={t} size={20} className="shrink-0 text-lime" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-7.5 flex flex-wrap items-center gap-2.5">
              <Button variant="outlineLight" size="sm" onClick={() => onStep(-1)}>
                <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
                Previous
              </Button>
              <Button variant="lime" size="sm" onClick={() => onStep(1)}>
                Next plant
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </Button>
              <span className="ml-2 text-sm text-mist">{position}</span>
            </div>
            {plant.credit && (
              <p className="mt-7 text-[13px] leading-relaxed text-faint">
                Photo:{" "}
                <a href={plant.credit.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                  {plant.credit.author}
                </a>
                , {plant.credit.license}, via Wikimedia Commons, cropped.
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

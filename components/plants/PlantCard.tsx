import Image from "next/image";
import type { Plant } from "@/lib/plants";
import { categoryName } from "./paths";

/** One plant in the grid: photo with its category, name, botanical name and tags. Opens the popup. */
export function PlantCard({ plant, eager, onOpen }: { plant: Plant; eager: boolean; onOpen: () => void }) {
  return (
    <button type="button" aria-haspopup="dialog" onClick={onOpen} className="group flex w-full cursor-pointer flex-col text-left text-ink">
      <span className="relative block aspect-4/5 w-full overflow-hidden rounded-md bg-sage">
        <Image
          src={plant.image.src}
          alt=""
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 760px) 50vw, (max-width: 1000px) 33vw, 320px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <span className="absolute left-2.5 top-2.5 rounded bg-lime px-2.25 py-1.25 text-xs font-bold">
          {categoryName(plant.category)}
        </span>
      </span>
      <span className="mt-3.5 text-[clamp(26px,2.6vw,34px)] font-extrabold leading-none font-stretch-66% tracking-[-0.01em]">
        {plant.name}
      </span>
      <span className="mt-1 text-[15px] italic text-muted">{plant.botanical}</span>
      <span className="mt-2.5 w-full border-t border-line pt-2.5 text-sm font-semibold text-on-lime">{plant.tags.join(" / ")}</span>
    </button>
  );
}

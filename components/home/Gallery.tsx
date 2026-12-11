import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { gallery, type GalleryPhoto } from "@/lib/content";
import { dummyGallery, showDummies } from "@/lib/dummy";

// Grid places for the four photos: one large, one wide, two small.
const spans = ["col-span-2 row-span-2 max-lg:row-span-1", "col-span-2", "", ""];

/** Shown once the owner sends nursery photos. In development, dummy photos fill the slots. */
export function Gallery() {
  if (gallery.length === 0 && !showDummies) return null;
  const photos: (GalleryPhoto & { credit?: string })[] = gallery.length > 0 ? gallery.slice(0, 4) : dummyGallery;
  return (
    <Section containerClassName="pb-24 pt-26 max-md:pt-16">
      <SectionTitle className="mb-8">Inside the nursery</SectionTitle>
      <div className="grid grid-cols-4 grid-rows-[260px_260px] gap-3 max-lg:grid-cols-2 max-lg:grid-rows-none max-lg:auto-rows-55">
        {photos.map((g, i) => (
          <div key={g.src} title={g.credit} className={`relative overflow-hidden rounded-md bg-sage ${spans[i]}`}>
            <Image src={g.src} alt={g.alt} fill sizes="(max-width: 1000px) 100vw, 660px" className="object-cover" />
          </div>
        ))}
      </div>
    </Section>
  );
}

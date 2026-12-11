import { ArrowRight, DraftingCompass, House, Landmark, MapPin, Tractor } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { IconCircle } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";

const buyers = [
  { title: "Homes and balconies", line: "Flowering, indoor and seasonal plants, one pot at a time.", icon: House },
  { title: "Farms and orchards", line: "Fruit plants and trees in the numbers a farm needs.", icon: Tractor },
  { title: "Landscape architects", line: "Plant lists for gardens, campuses and resorts.", icon: DraftingCompass },
  { title: "Government projects", line: "Trees and plants for public parks and roadsides.", icon: Landmark },
];

/** Who the nursery grows for, on lime, with links to the plants and the visit details. */
export function Buyers() {
  return (
    <Section tone="lime" containerClassName="py-24 max-md:py-16">
      <SectionTitle className="mb-12 max-w-[10em]">Who we grow for</SectionTitle>
      <ul className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {buyers.map((b) => (
          <li key={b.title} className="border-t-2 border-forest pt-4.5">
            <IconCircle icon={b.icon} />
            <h3 className="mt-4 text-[22px] font-bold">{b.title}</h3>
            <p className="mt-1.5 text-base leading-normal text-on-lime">{b.line}</p>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-wrap gap-3">
        <ButtonLink href="/plants" variant="dark">
          Browse plants
          <ArrowRight size={19} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </ButtonLink>
        <ButtonLink href="/contact" variant="outlineDark">
          <MapPin size={18} strokeWidth={1.9} aria-hidden="true" />
          Visit the nursery
        </ButtonLink>
      </div>
    </Section>
  );
}

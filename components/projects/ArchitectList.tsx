import { DraftingCompass } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionTitle";
import { architects } from "@/lib/content";

/** Landscape architects the nursery has supplied, one per ruled row with their firm. */
export function ArchitectList() {
  return (
    <Section containerClassName="py-26 max-md:py-16">
      <SectionHeader title="Landscape architects we have supplied" titleClassName="max-w-[10em]" className="mb-8 gap-6">
        <p className="max-w-[26em] text-lg leading-[1.55] text-muted">
          Gardens and landscapes in Ahmedabad and beyond, with architects and studios from India and abroad.
        </p>
      </SectionHeader>
      <ul className="border-t-2 border-forest">
        {architects.map((a) => (
          <li
            key={a.name}
            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-4 py-4.5 max-sm:px-1"
          >
            <span className="flex items-center gap-4">
              <DraftingCompass size={22} strokeWidth={1.8} className="shrink-0 text-lime-deep" aria-hidden="true" />
              <span className="text-[clamp(30px,3.6vw,46px)] font-extrabold leading-none font-stretch-66% tracking-[-0.01em]">
                {a.name}
              </span>
            </span>
            <span className="text-base text-muted">{a.firm}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

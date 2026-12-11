import { BadgeCheck, Handshake, IndianRupee, Scale, Truck, Warehouse, type LucideIcon } from "lucide-react";
import { NumberedItem } from "@/components/ui/NumberedItem";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionTitle";
import { reasons } from "@/lib/content";
import { site } from "@/lib/site";

const reasonIcons: Record<string, LucideIcon> = {
  "Affordable prices": IndianRupee,
  "Transparent dealings": Handshake,
  "Our own infrastructure": Warehouse,
  "Quality plants": BadgeCheck,
  "Fair business policies": Scale,
  "Prompt delivery": Truck,
};

/** Six numbered reasons to buy, on lime. */
export function WhyUs() {
  return (
    <Section tone="lime" containerClassName="py-24 max-md:py-16">
      <SectionHeader title="Why buy from Radheshyam" titleClassName="max-w-[9em]">
        <p className="max-w-[26em] text-lg leading-[1.55] text-on-lime">
          Grown and supplied from Uttarsanda since {site.since}, with our own people for production, quality checks,
          storage and dispatch.
        </p>
      </SectionHeader>
      <ol className="grid grid-cols-3 gap-x-6 gap-y-10 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {reasons.map((r, i) => (
          <NumberedItem key={r.title} n={i + 1} icon={reasonIcons[r.title] ?? BadgeCheck} title={r.title} line={r.line} />
        ))}
      </ol>
    </Section>
  );
}

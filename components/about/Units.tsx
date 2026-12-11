import { BadgeCheck, Megaphone, ShoppingBasket, Sprout, Warehouse } from "lucide-react";
import { IconTile } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionTitle";
import { twoDigits } from "@/lib/format";

const units = [
  { title: "Production", line: "Plants raised at our own nursery in Uttarsanda.", icon: Sprout },
  { title: "Procurement", line: "Procurement agents who source varieties and supplies.", icon: ShoppingBasket },
  { title: "Quality testing", line: "Quality controllers check plants before they are dispatched.", icon: BadgeCheck },
  { title: "Warehousing", line: "Storekeepers manage stock so orders are ready on time.", icon: Warehouse },
  { title: "Sales and marketing", line: "A sales team for home buyers, traders and project orders.", icon: Megaphone },
];

/** The nursery's in-house teams, as a numbered ruled list. */
export function Units() {
  return (
    <Section containerClassName="py-26 max-md:py-16">
      <SectionHeader title="Our own people, start to finish" titleClassName="max-w-[10em]" className="mb-10 gap-6">
        <p className="max-w-[28em] text-lg leading-[1.55] text-muted">
          Every unit runs under the guidance of our experts, so a plant is grown, checked, stored and dispatched by the
          same team.
        </p>
      </SectionHeader>
      <ol className="border-t-2 border-forest">
        {units.map((u, i) => (
          <li
            key={u.title}
            className="grid grid-cols-[72px_minmax(0,1fr)_minmax(0,1fr)] items-center gap-6 border-b border-line px-4 py-4.5 max-md:grid-cols-[40px_minmax(0,1fr)] max-md:gap-3 max-sm:px-1"
          >
            <span className="text-[15px] font-semibold text-muted">{twoDigits(i + 1)}</span>
            <h3 className="flex items-center gap-4 text-[clamp(32px,3.6vw,46px)] font-extrabold leading-none font-stretch-66% tracking-[-0.01em] max-sm:gap-3">
              <IconTile>
                <u.icon size={24} strokeWidth={1.8} aria-hidden="true" />
              </IconTile>
              {u.title}
            </h3>
            <p className="text-base leading-[1.45] text-muted max-md:col-start-2">{u.line}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

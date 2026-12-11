import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryIcon } from "@/components/icons/PlantIcons";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { IconTile } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionTitle";
import { twoDigits } from "@/lib/format";
import { categories } from "@/lib/plants";

/** Every plant category as a ruled row linking to its page. */
export function CategoryList() {
  return (
    <Section containerClassName="py-26 max-md:py-16">
      <SectionHeader title="Browse by category" className="mb-7 gap-5">
        <ArrowLink href="/plants">See all plants</ArrowLink>
      </SectionHeader>
      <ul className="border-t-2 border-forest">
        {categories.map((c, i) => (
          <li key={c.slug}>
            <Link
              href={`/plants/${c.slug}`}
              className="group grid grid-cols-[72px_minmax(0,1.1fr)_minmax(0,1fr)_auto] items-center gap-6 border-b border-line px-4 py-4.5 transition-colors hover:bg-lime-soft max-lg:grid-cols-[48px_minmax(0,1fr)_auto] max-sm:gap-3 max-sm:px-1"
            >
              <span className="text-[15px] font-semibold text-muted">{twoDigits(i + 1)}</span>
              <span className="flex items-center gap-4 max-sm:gap-3">
                <IconTile className="transition-colors group-hover:bg-lime">
                  <CategoryIcon slug={c.slug} size={24} />
                </IconTile>
                <span className="text-[clamp(34px,4.2vw,54px)] font-extrabold leading-none font-stretch-66% tracking-[-0.01em]">
                  {c.name}
                </span>
              </span>
              <span className="text-base leading-[1.45] text-muted max-lg:hidden">{c.line}</span>
              <span className="inline-flex items-center gap-1.5 text-[15px] font-bold">
                <span className="underline underline-offset-[5px] group-hover:decoration-2 max-sm:sr-only">See plants</span>
                <ArrowRight size={18} strokeWidth={2.2} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

import { ArrowRight, ClipboardList, Mail, ReceiptText, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { NumberedItem } from "@/components/ui/NumberedItem";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionTitle";
import { site } from "@/lib/site";
import { messages, waLink } from "@/lib/whatsapp";

const steps = [
  {
    title: "Send your plant list",
    line: "Plant names, quantities and the site location, on WhatsApp or by email.",
    icon: ClipboardList,
  },
  { title: "Get a quote", line: "We confirm what is available and send you rates for the full list.", icon: ReceiptText },
  { title: "We dispatch", line: "Plants are checked, packed and sent to your site on the agreed date.", icon: Truck },
];

/** The three steps of a bulk order, on lime, with the ways to send a plant list. */
export function BulkSteps() {
  return (
    <Section tone="lime" containerClassName="py-24 max-md:py-16">
      <SectionHeader title="How a bulk order works" titleClassName="max-w-[9em]">
        <p className="max-w-[26em] text-lg leading-[1.55] text-on-lime">
          For landscape contractors, architects, farms, traders and anyone planting in numbers.
        </p>
      </SectionHeader>
      <ol className="grid grid-cols-3 gap-x-6 gap-y-10 max-lg:grid-cols-1">
        {steps.map((s, i) => (
          <NumberedItem key={s.title} n={i + 1} icon={s.icon} title={s.title} line={s.line} />
        ))}
      </ol>
      <div className="mt-12 flex flex-wrap gap-3">
        <ButtonLink href={waLink(messages.bulk)} external variant="dark">
          <WhatsAppIcon />
          Send a list on WhatsApp
        </ButtonLink>
        <ButtonLink href={`mailto:${site.email}?subject=${encodeURIComponent("Bulk plant order")}`} variant="outlineDark">
          <Mail size={19} strokeWidth={1.9} aria-hidden="true" />
          Email the list
        </ButtonLink>
        <ButtonLink href="/plants" variant="plain">
          See our plants
          <ArrowRight size={18} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </ButtonLink>
      </div>
    </Section>
  );
}

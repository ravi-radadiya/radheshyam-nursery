import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { ProjectCards } from "@/components/shared/ProjectCards";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { architects } from "@/lib/content";
import { messages, waLink } from "@/lib/whatsapp";

/** Government projects and the landscape architects supplied, with a bulk-quote button. */
export function ProjectsShowcase() {
  return (
    <Section tone="dark" id="projects" containerClassName="py-26 max-md:py-16">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionTitle className="max-w-[10em]">Government parks and architect-led gardens.</SectionTitle>
          <p className="mt-5 max-w-[32em] text-lg leading-[1.55] text-mist">
            We supply plants for Gujarat government projects and for landscape architects in India and abroad.
          </p>
        </div>
        <ButtonLink href={waLink(messages.bulk)} external variant="lime" size="lg">
          <WhatsAppIcon />
          Ask for a bulk quote
        </ButtonLink>
      </div>
      <ProjectCards />
      <div className="mt-14 border-t border-white/20 pt-6">
        <h3 className="text-[15px] font-semibold text-lime">Landscape architects we have supplied</h3>
        <ul className="mt-3.5 flex flex-wrap gap-y-2.5 text-[19px] font-medium">
          {architects.map((a) => (
            <li key={a.name} className="border-l border-white/30 px-4.5 first:border-l-0 first:pl-0">
              {a.name}
            </li>
          ))}
        </ul>
        <ArrowLink href="/projects" className="mt-8 text-white">
          More about our project work
        </ArrowLink>
      </div>
    </Section>
  );
}

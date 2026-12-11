import { Landmark } from "lucide-react";
import { ProjectCards } from "@/components/shared/ProjectCards";
import { Section } from "@/components/ui/Section";

/** The page title on dark, running straight into the government project cards. */
export function ProjectsHead() {
  return (
    <Section tone="dark" className="pt-28" containerClassName="pb-26 pt-12 max-md:pb-16">
      <h1 className="max-w-[10em] text-[clamp(56px,9vw,128px)] font-extrabold leading-[0.86] font-stretch-66% tracking-[-0.01em]">
        Projects and bulk orders
      </h1>
      <p className="mt-4 max-w-[36em] text-[19px] leading-normal text-mist-2">
        We supply plants for Gujarat government projects and for landscape architects in India and abroad.
      </p>
      <h2 className="mb-6 mt-16 flex items-center gap-2 border-t border-white/20 pt-6 text-[15px] font-semibold text-lime">
        <Landmark size={17} strokeWidth={2} aria-hidden="true" />
        Gujarat government projects
      </h2>
      <ProjectCards />
    </Section>
  );
}

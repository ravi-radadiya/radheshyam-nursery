import { ArrowRight, House } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Section tone="dark" className="pt-28" containerClassName="pb-26 pt-12">
      <p className="text-[15px] font-semibold text-lime">Page not found</p>
      <h1 className="mt-3 max-w-[10em] text-[clamp(56px,9vw,128px)] font-extrabold leading-[0.86] font-stretch-66% tracking-[-0.01em]">
        This page has not taken root.
      </h1>
      <p className="mt-5 max-w-[34em] text-[19px] leading-normal text-mist-2">
        The link may be old or mistyped. Try the plant list, or go back to the home page.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/plants" variant="lime">
          Browse plants
          <ArrowRight size={19} strokeWidth={2} aria-hidden="true" />
        </ButtonLink>
        <ButtonLink href="/" variant="outlineLight">
          <House size={18} strokeWidth={1.9} aria-hidden="true" />
          Home page
        </ButtonLink>
      </div>
    </Section>
  );
}

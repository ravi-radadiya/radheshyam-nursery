import Image from "next/image";
import { ArrowRight, Clock, Package, Phone, Sprout } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { tones } from "@/components/ui/Section";
import { site } from "@/lib/site";
import { telLink } from "@/lib/whatsapp";

const facts = [
  { big: `Since ${site.since}`, small: "Growing in Kheda district", icon: Sprout },
  { big: "Retail and bulk", small: "One plant or a full project list", icon: Package },
  { big: "Open daily", small: "8 am to 6:30 pm", icon: Clock },
];

/** Full-height opening: greenhouse photo, headline, three quick facts and the two main actions. */
export function Hero() {
  return (
    <section className={`relative flex min-h-208 flex-col overflow-hidden pt-28 max-md:min-h-svh ${tones.dark}`}>
      <Image src="/images/greenhouse.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-[rgba(10,18,7,0.55)]" />
      <Container className="relative mt-auto pt-20">
        <h1 className="max-w-[11em] text-[clamp(56px,9.4vw,140px)] font-extrabold leading-[0.88] font-stretch-66% tracking-[-0.01em]">
          Plants for homes, farms and whole city parks.
        </h1>
        <p className="mt-6.5 max-w-[34em] text-xl leading-[1.55] text-mist-3 max-sm:text-lg">
          Flowering, fruit and ornamental plants, grown and supplied from Uttarsanda, near Nadiad.
        </p>
        <div className="mt-14 grid grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.3fr)] border-t border-white/28 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {facts.map((f, i) => (
            <div
              key={f.big}
              className={`pt-5.5 pb-7.5 pr-5 ${
                i > 0 ? "border-l border-white/28 pl-5" : ""
              } max-lg:nth-3:border-l-0 max-lg:nth-3:pl-0 max-sm:border-l-0 max-sm:py-4 max-sm:pl-0`}
            >
              <f.icon size={22} strokeWidth={1.8} className="mb-2.5 text-lime" aria-hidden="true" />
              <p className="text-4xl font-extrabold font-stretch-66% tracking-[-0.01em]">{f.big}</p>
              <p className="mt-1 text-[15px] text-mist-2">{f.small}</p>
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-3 border-l border-white/28 pt-5.5 pb-7.5 pl-5 max-sm:border-l-0 max-sm:pl-0">
            <ButtonLink href="/plants" variant="lime">
              Browse plants
              <ArrowRight size={19} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={telLink} variant="outlineLight">
              <Phone size={18} strokeWidth={1.9} aria-hidden="true" />
              Call us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

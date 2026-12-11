import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { tones } from "@/components/ui/Section";
import { addressLines, allNav, site } from "@/lib/site";
import { telLink, waLink } from "@/lib/whatsapp";

function ColumnHead({ icon: Icon, children }: { icon?: LucideIcon; children: ReactNode }) {
  return (
    <span className="mb-1 flex items-center gap-2 font-bold text-white">
      {Icon && <Icon size={16} strokeWidth={2} className="text-lime" aria-hidden="true" />}
      {children}
    </span>
  );
}

export function Footer() {
  return (
    <footer className={`overflow-hidden border-t border-white/10 ${tones.dark}`}>
      <Container className="pt-22 max-sm:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-7 border-b border-white/18 pb-12">
          <h2 className="max-w-[11em] text-[clamp(44px,5.4vw,68px)] font-extrabold leading-[0.92] font-stretch-66% tracking-[-0.01em]">
            Need plants for a home or a project?
          </h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={waLink()} external variant="lime" size="lg">
              <WhatsAppIcon />
              Chat on WhatsApp
            </ButtonLink>
            <ButtonLink href={telLink} variant="outlineLight" size="lg">
              <Phone size={19} strokeWidth={1.9} aria-hidden="true" />
              Call {site.phoneShort}
            </ButtonLink>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-12 gap-y-7 pt-9 text-[15px] leading-[1.65] text-mist">
          <div>
            <ColumnHead icon={MapPin}>Visit</ColumnHead>
            {addressLines[0]}
            <br />
            {addressLines[1]}
            <br />
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 underline underline-offset-4 hover:text-white"
            >
              Get directions
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
          <div>
            <ColumnHead icon={Clock}>Open</ColumnHead>
            {site.hours.label}
          </div>
          <div>
            <ColumnHead icon={Phone}>Talk to us</ColumnHead>
            <a href={telLink} className="hover:text-white">
              {site.phoneDisplay}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className="break-all hover:text-white">
              {site.email}
            </a>
          </div>
          <div>
            <ColumnHead>Follow us</ColumnHead>
            <SocialLinks className="mt-2" />
          </div>
          <nav aria-label="Footer" className="flex flex-col">
            <ColumnHead>Pages</ColumnHead>
            {allNav.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="mt-14 whitespace-nowrap text-[clamp(56px,18.5vw,262px)] font-extrabold leading-[0.78] font-stretch-66% tracking-[-0.01em] text-lime"
        >
          Radheshyam
        </p>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 pb-7 pt-5.5 text-[13px] text-faint">
          <span>
            © {site.name}. Growing since {site.since}.
          </span>
          <span lang="gu">{site.gujaratiName}</span>
        </div>
      </Container>
    </footer>
  );
}

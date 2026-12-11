import type { ReactNode } from "react";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { addressLines, site } from "@/lib/site";
import { telLink, waLink } from "@/lib/whatsapp";

const linkClass = "underline decoration-line underline-offset-4 hover:decoration-forest";
const line = { size: 20, strokeWidth: 1.9, "aria-hidden": true } as const;

/** One contact method: an icon tile, a small label and the value. */
function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[44px_minmax(0,1fr)] items-start gap-4 border-b border-line py-5">
      <span className="flex size-11 items-center justify-center rounded-md bg-lime text-forest">{icon}</span>
      <div>
        <p className="text-sm font-semibold text-muted">{label}</p>
        <div className="mt-0.5 text-lg font-semibold leading-snug">{children}</div>
      </div>
    </li>
  );
}

/** Every way to reach the nursery, then the social profiles. */
export function ContactDetails() {
  return (
    <div>
      <h2 className="text-[clamp(40px,4.6vw,60px)] font-extrabold leading-[0.95] font-stretch-66% tracking-[-0.01em]">
        Talk to us
      </h2>
      <ul className="mt-6 border-t-2 border-forest">
        <Row icon={<Phone {...line} />} label="Phone">
          <a href={telLink} className={linkClass}>
            {site.phoneDisplay}
          </a>
        </Row>
        <Row icon={<WhatsAppIcon />} label="WhatsApp">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {site.phoneDisplay}
          </a>
        </Row>
        <Row icon={<Mail {...line} />} label="Email">
          <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
            {site.email}
          </a>
        </Row>
        <Row icon={<InstagramIcon />} label="Instagram">
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
            @{site.instagram.handle}
          </a>
        </Row>
        <Row icon={<MapPin {...line} />} label="Address">
          <address className="not-italic">
            {addressLines[0]}
            <br />
            {addressLines[1]}
          </address>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} mt-2 inline-flex items-center gap-1.5 text-base`}
          >
            <Navigation size={16} strokeWidth={2} aria-hidden="true" />
            Get directions
          </a>
        </Row>
        <Row icon={<Clock {...line} />} label="Opening hours">
          {site.hours.label}
        </Row>
      </ul>
      <p className="mt-8 text-sm font-semibold text-muted">Follow us</p>
      <SocialLinks tone="light" className="mt-3" />
    </div>
  );
}

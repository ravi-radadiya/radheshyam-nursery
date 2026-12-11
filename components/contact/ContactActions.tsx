import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { telLink, waLink } from "@/lib/whatsapp";

/** WhatsApp and call buttons, shown under the contact page title. */
export function ContactActions() {
  return (
    <div className="mt-10 flex flex-wrap gap-3 border-t border-white/20 pt-6">
      <ButtonLink href={waLink()} external variant="lime">
        <WhatsAppIcon />
        Chat on WhatsApp
      </ButtonLink>
      <ButtonLink href={telLink} variant="outlineLight">
        <Phone size={20} strokeWidth={1.9} aria-hidden="true" />
        Call {site.phoneShort}
      </ButtonLink>
    </div>
  );
}

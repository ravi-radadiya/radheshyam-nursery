import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { waLink } from "@/lib/whatsapp";

/** The round WhatsApp button that stays in the bottom-right corner. */
export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-20 inline-flex size-15 items-center justify-center rounded-full bg-whatsapp text-whatsapp-ink shadow-[0_6px_20px_rgba(11,46,23,0.3)] transition-[translate,background-color] duration-150 ease-[ease] hover:-translate-y-px max-sm:bottom-4 max-sm:right-4"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}

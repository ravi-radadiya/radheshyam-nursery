import type { Metadata } from "next";
import { ContactActions } from "@/components/contact/ContactActions";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { PageHead } from "@/components/layout/PageHead";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call ${site.phoneDisplay}, message on WhatsApp or visit Shree Radheshyam Farm & Nursery at Nr. Chokdi, Uttarsanda, Ta. Nadiad, Dist. Kheda, Gujarat.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHead title="Contact" intro={`Call, send a message or visit the nursery. We are open ${site.hours.label.toLowerCase()}.`}>
        <ContactActions />
      </PageHead>
      <Container
        as="section"
        className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-12 py-26 max-lg:grid-cols-1 max-md:py-16"
      >
        <ContactDetails />
        <MapEmbed />
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import { Buyers } from "@/components/about/Buyers";
import { PhotoBand } from "@/components/about/PhotoBand";
import { Story } from "@/components/about/Story";
import { Units } from "@/components/about/Units";
import { PageHead } from "@/components/layout/PageHead";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Shree Radheshyam Farm & Nursery has grown and supplied plants from Uttarsanda, Kheda district, Gujarat, since 1972, with in-house production, quality testing, warehousing and dispatch.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHead title="About us" intro={`Growing and supplying plants from Uttarsanda, in Kheda district, since ${site.since}.`} />
      <Story />
      <PhotoBand />
      <Units />
      <Buyers />
    </>
  );
}

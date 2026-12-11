import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogFallback } from "@/components/plants/CatalogFallback";
import { PlantCatalog } from "@/components/plants/PlantCatalog";

export const metadata: Metadata = {
  title: "Plants",
  description:
    "Trees, fruit, flowering, seasonal, indoor and ornamental plants from Shree Radheshyam Farm & Nursery, Uttarsanda, near Nadiad, Gujarat.",
  alternates: { canonical: "/plants" },
};

export default function PlantsPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <PlantCatalog />
    </Suspense>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogFallback } from "@/components/plants/CatalogFallback";
import { PlantCatalog } from "@/components/plants/PlantCatalog";
import { categories, getCategory } from "@/lib/plants";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/plants/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();
  return {
    title: c.name,
    description: `${c.intro} From Shree Radheshyam Farm & Nursery, Uttarsanda, near Nadiad, Gujarat.`,
    alternates: { canonical: `/plants/${c.slug}` },
  };
}

/** Sends unknown categories to the 404 page. */
async function CategoryCheck({ params }: Pick<PageProps<"/plants/[category]">, "params">) {
  const { category } = await params;
  if (!getCategory(category)) notFound();
  return null;
}

export default function CategoryPage({ params }: PageProps<"/plants/[category]">) {
  return (
    <>
      <Suspense>
        <CategoryCheck params={params} />
      </Suspense>
      <Suspense fallback={<CatalogFallback />}>
        <PlantCatalog />
      </Suspense>
    </>
  );
}

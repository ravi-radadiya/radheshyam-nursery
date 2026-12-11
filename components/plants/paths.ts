import { getCategory } from "@/lib/plants";

export const categoryName = (slug: string) => getCategory(slug)?.name ?? "";

/** The catalogue URL for a category, or for all plants when slug is null. */
export const hrefFor = (slug: string | null) => (slug ? `/plants/${slug}` : "/plants");

/** The category named in a /plants/<slug> path, or null on /plants and unknown slugs. */
export function categoryFromPath(pathname: string | null) {
  const slug = pathname?.match(/^\/plants\/([^/]+)/)?.[1];
  return slug ? (getCategory(slug) ?? null) : null;
}

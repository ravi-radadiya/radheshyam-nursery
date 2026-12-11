import { PageHead } from "@/components/layout/PageHead";
import { Container } from "@/components/ui/Container";

/** Shown while the plant list waits for the URL. Matches the catalogue's layout so nothing jumps. */
export function CatalogFallback() {
  return (
    <>
      <PageHead as="p" title="Our plants">
        {/* The height of the intro and the filter bar. */}
        <div className="mt-36.5" />
      </PageHead>
      <Container className="pb-24 pt-14" aria-hidden="true">
        <div className="grid grid-cols-4 gap-x-5 gap-y-7 max-lg:grid-cols-3 max-md:grid-cols-2">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="aspect-4/5 animate-pulse rounded-md bg-paper" />
          ))}
        </div>
      </Container>
    </>
  );
}

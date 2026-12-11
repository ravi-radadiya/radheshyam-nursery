import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

/** The founding year beside a short history of the nursery. */
export function Story() {
  return (
    <Container
      as="section"
      className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-16 py-26 max-lg:grid-cols-1 max-lg:gap-10 max-md:py-16"
    >
      <div>
        <p className="text-[clamp(96px,14vw,200px)] font-extrabold leading-[0.8] font-stretch-66% tracking-[-0.01em]">
          {site.since}
        </p>
        <p className="mt-4 text-lg font-semibold text-muted">The year the nursery started</p>
      </div>
      <div className="text-lg leading-[1.65] text-muted">
        <h2 className="text-[clamp(40px,4.6vw,60px)] font-extrabold leading-[0.95] font-stretch-66% tracking-[-0.01em] text-ink">
          Trees and plants are the lifeline of the earth.
        </h2>
        <p className="mt-6">
          That belief has guided {site.name} since {site.since}. We are based in Uttarsanda, near Nadiad, and grow and
          supply trees, seasonal plants, indoor plants, shrubs, flowering plants and fruit trees.
        </p>
        <p className="mt-4">
          Our plants go into home gardens, farms, roadsides, campuses and indoor spaces. We supply single plants to home
          buyers and full plant lists to landscape architects and Gujarat government projects.
        </p>
        <p className="mt-4">
          Timely delivery, fair business policies, a wide distribution network and reasonable prices are what our
          customers come back for.
        </p>
      </div>
    </Container>
  );
}

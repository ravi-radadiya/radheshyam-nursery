import { site } from "@/lib/site";

/** The Google map of the nursery. Tall beside the details on wide screens, 4:3 below them. */
export function MapEmbed() {
  return (
    <div className="min-h-105 overflow-hidden rounded-md bg-sage max-lg:aspect-4/3 max-lg:min-h-0">
      <iframe
        title="Map showing Shree Radheshyam Farm & Nursery, Uttarsanda"
        src={site.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block size-full min-h-105 max-lg:min-h-0"
      />
    </div>
  );
}

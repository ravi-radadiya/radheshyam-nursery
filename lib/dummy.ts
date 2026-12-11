// Dummy photos from Wikimedia Commons, standing in until the owner sends real ones.
// Development only: none of them shows this nursery or its projects, so the live site never uses them.
// Once real photos are in lib/content.ts, delete this file and public/images/dummy/.

export const showDummies = process.env.NODE_ENV === "development";

/** `credit` is the author, licence and source the licences ask for; it shows as a tooltip. */
export type DummyPhoto = { src: string; alt: string; credit: string };

/** For the home page gallery, in its slot order: large, wide, small, small. */
export const dummyGallery: DummyPhoto[] = [
  {
    src: "/images/dummy/nursery-wide.jpg",
    alt: "Shade-net nursery beds on both sides of a driveway",
    credit: "George M, CC BY-SA 4.0, via Wikimedia Commons",
  },
  {
    src: "/images/dummy/nursery-pots.jpg",
    alt: "Rows of potted plants in a nursery",
    credit: "liz west, CC BY 2.0, via Wikimedia Commons",
  },
  {
    src: "/images/dummy/nursery-saplings.jpg",
    alt: "Saplings in grow bags, ready to dispatch",
    credit: "Nellickal nursery, CC BY-SA 4.0, via Wikimedia Commons",
  },
  {
    src: "/images/dummy/nursery-sowing.jpg",
    alt: "Seeds being sown in nursery trays",
    credit: "Joshua Tree National Park, public domain, via Wikimedia Commons",
  },
];

/** For the government project cards, in the order of govtProjects. */
export const dummyProjectPhotos: DummyPhoto[] = [
  {
    src: "/images/dummy/park-garden.jpg",
    alt: "Public garden with lawns and flower beds",
    credit: "Bernard Gagnon, CC BY-SA 4.0, via Wikimedia Commons",
  },
  {
    src: "/images/dummy/park-forest.jpg",
    alt: "Young urban forest",
    credit: "Ranjithsiji, CC BY-SA 4.0, via Wikimedia Commons",
  },
  {
    src: "/images/dummy/park-walkway.jpg",
    alt: "Garden walkway lined with flowering plants",
    credit: "Bernard Gagnon, CC BY-SA 4.0, via Wikimedia Commons",
  },
];

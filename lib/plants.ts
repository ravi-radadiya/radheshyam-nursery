// Plant catalogue: the single source for the plants pages, the sitemap and the home page categories.
//
// TODO(owner): the plants below are SAMPLES so the catalogue can be built and reviewed. Replace them
// with the nursery's own plant list and photos before launch. The sample photos come from Wikimedia
// Commons; their licences (mostly CC BY-SA) require the credit that the plant popup shows.

export type CategorySlug =
  | "trees"
  | "fruit-plants"
  | "flowering-plants"
  | "shrubs"
  | "seasonal-plants"
  | "indoor-plants"
  | "ornamental-plants";

export type Category = {
  slug: CategorySlug;
  name: string;
  /** One line for the category lists. */
  line: string;
  /** A short paragraph for the category page and its meta description. */
  intro: string;
};

export type Plant = {
  slug: string;
  name: string;
  botanical: string;
  category: CategorySlug;
  tags: string[];
  image: { src: string; alt: string };
  /** Photo credit, shown in the popup. Leave out for the nursery's own photos. */
  credit?: { author: string; license: string; source: string };
};

export const categories: Category[] = [
  {
    slug: "trees",
    name: "Trees",
    line: "Shade, avenue and flowering trees for roads, campuses and farms.",
    intro: "Shade, avenue and flowering trees for roadsides, campuses, farms and public parks.",
  },
  {
    slug: "fruit-plants",
    name: "Fruit plants",
    line: "For orchards, farms and home gardens.",
    intro: "Fruit plants for orchards, farms and home gardens.",
  },
  {
    slug: "flowering-plants",
    name: "Flowering plants",
    line: "Colour for gardens, balconies and entrances.",
    intro: "Flowering plants that bring colour to gardens, balconies and entrances.",
  },
  {
    slug: "shrubs",
    name: "Shrubs",
    line: "Hedges, borders and fillers for landscapes.",
    intro: "Shrubs for hedges, borders and landscape fillers.",
  },
  {
    slug: "seasonal-plants",
    name: "Seasonal plants",
    line: "Winter and summer flowers, ready to plant.",
    intro: "Seasonal flowers for winter and summer beds, pots and borders.",
  },
  {
    slug: "indoor-plants",
    name: "Indoor plants",
    line: "Easy-care plants for homes and offices.",
    intro: "Easy-care indoor plants for homes, offices and shaded balconies.",
  },
  {
    slug: "ornamental-plants",
    name: "Ornamental plants",
    line: "Foliage, palms and feature plants for landscape work.",
    intro: "Foliage plants, palms and feature plants for gardens and landscape work.",
  },
];

const commons = (file: string) => `https://commons.wikimedia.org/wiki/${encodeURIComponent(file).replace(/%20/g, "_")}`;
const photo = (slug: string, name: string) => ({ src: `/images/plants/${slug}.jpg`, alt: `Photo of ${name}` });

export const plants: Plant[] = [
  {
    slug: "neem",
    name: "Neem",
    botanical: "Azadirachta indica",
    category: "trees",
    tags: ["Full sun", "Hardy", "Shade tree"],
    image: photo("neem", "a young neem plant"),
    credit: { author: "Mokkie", license: "CC BY-SA 3.0", source: commons("File:Neem Tree (Azadirachta indica) 2.jpg") },
  },
  {
    slug: "gulmohar",
    name: "Gulmohar",
    botanical: "Delonix regia",
    category: "trees",
    tags: ["Full sun", "Summer flowers", "Avenue tree"],
    image: photo("gulmohar", "a gulmohar tree in flower"),
    credit: {
      author: "Salil Kumar Mukherjee",
      license: "CC BY-SA 4.0",
      source: commons("File:Flowering branches of flame tree (Delonix regia).jpg"),
    },
  },
  {
    slug: "mango",
    name: "Mango",
    botanical: "Mangifera indica",
    category: "fruit-plants",
    tags: ["Full sun", "Fruiting", "Farms and gardens"],
    image: photo("mango", "a ripe mango"),
    credit: { author: "Ivar Leidus", license: "CC BY-SA 4.0", source: commons("File:Mangos - single and halved.jpg") },
  },
  {
    slug: "chikoo",
    name: "Chikoo",
    botanical: "Manilkara zapota",
    category: "fruit-plants",
    tags: ["Full sun", "Fruiting", "Low care"],
    image: photo("chikoo", "chikoo fruits on the tree"),
    credit: { author: "HK Arun", license: "CC BY-SA 3.0", source: commons("File:Manilkara Zapota in HK.JPG") },
  },
  {
    slug: "lemon",
    name: "Lemon",
    botanical: "Citrus limon",
    category: "fruit-plants",
    tags: ["Full sun", "Fruiting", "Grows in pots"],
    image: photo("lemon", "a lemon plant with young fruit"),
    credit: { author: "Commonists", license: "CC BY-SA 4.0", source: commons("File:Unripe fruits of Citrus limon.jpg") },
  },
  {
    slug: "hibiscus",
    name: "Hibiscus",
    botanical: "Hibiscus rosa-sinensis",
    category: "flowering-plants",
    tags: ["Full sun", "Long flowering"],
    image: photo("hibiscus", "orange hibiscus flowers"),
    credit: { author: "Derek Ramsey", license: "GFDL 1.2", source: commons("File:Unidentified Hibiscus Flower 3008px.jpg") },
  },
  {
    slug: "bougainvillea",
    name: "Bougainvillea",
    botanical: "Bougainvillea glabra",
    category: "flowering-plants",
    tags: ["Full sun", "Low water", "Climber"],
    image: photo("bougainvillea", "pink bougainvillea in flower"),
    credit: {
      author: "Billjones94",
      license: "CC BY-SA 4.0",
      source: commons("File:Flowers of Bougainvillea glabra in West Bengal, India.jpg"),
    },
  },
  {
    slug: "adenium",
    name: "Adenium",
    botanical: "Adenium obesum",
    category: "flowering-plants",
    tags: ["Full sun", "Low water", "Grows in pots"],
    image: photo("adenium", "a red adenium flower"),
    credit: {
      author: "Timothy A. Gonsalves",
      license: "CC BY-SA 4.0",
      source: commons("File:Adenium Obesum Flower Bud Macro Mar22 D72 23061-67 ZS P.jpg"),
    },
  },
  {
    slug: "ixora",
    name: "Ixora",
    botanical: "Ixora coccinea",
    category: "shrubs",
    tags: ["Full sun", "Flowering", "Hedges"],
    image: photo("ixora", "an ixora shrub with pink flower clusters"),
    credit: { author: "Wilfredo Rodríguez", license: "CC0", source: commons("File:Ixora coccinea (Rubiaceae).jpg") },
  },
  {
    slug: "golden-duranta",
    name: "Golden duranta",
    botanical: "Duranta erecta",
    category: "shrubs",
    tags: ["Full sun", "Hedges", "Fast growing"],
    image: { src: "/images/plants/duranta.jpg", alt: "Photo of a golden duranta hedge" },
    credit: {
      author: "Ajitokewu Zakhiyat Omotola",
      license: "CC BY 4.0",
      source: commons("File:Golden Duranta Shrub, Abeokuta, Nigeria- May 2026.jpg"),
    },
  },
  {
    slug: "marigold",
    name: "Marigold",
    botanical: "Tagetes erecta",
    category: "seasonal-plants",
    tags: ["Full sun", "Winter season"],
    image: photo("marigold", "an orange marigold flower"),
    credit: { author: "Joydeep", license: "CC BY-SA 3.0", source: commons("File:Tagetes erecta 26122014 (3).jpg") },
  },
  {
    slug: "petunia",
    name: "Petunia",
    botanical: "Petunia × atkinsiana",
    category: "seasonal-plants",
    tags: ["Full sun", "Winter season", "Pots and beds"],
    image: photo("petunia", "pink petunias in pots"),
    credit: { author: "Krishnav25", license: "CC0", source: commons("File:Petunia flowers ( wave petunia ).jpg") },
  },
  {
    slug: "snake-plant",
    name: "Snake plant",
    botanical: "Dracaena trifasciata",
    category: "indoor-plants",
    tags: ["Low light", "Low water", "Easy care"],
    image: { src: "/images/plants/snakeplant.jpg", alt: "Photo of snake plants in pots" },
    credit: {
      author: "Mokkie",
      license: "CC BY-SA 4.0",
      source: commons("File:White Sansevieria (Sansevieria trifasciata 'Bantel's Sensation') 4.jpg"),
    },
  },
  {
    slug: "money-plant",
    name: "Money plant",
    botanical: "Epipremnum aureum",
    category: "indoor-plants",
    tags: ["Low light", "Climber", "Easy care"],
    image: { src: "/images/plants/moneyplant.jpg", alt: "Photo of a money plant in a pot" },
    credit: {
      author: "Spnq",
      license: "CC BY-SA 4.0",
      source: commons("File:Epipremnum aureum (Marble Queen) houseplant.png"),
    },
  },
  {
    slug: "areca-palm",
    name: "Areca palm",
    botanical: "Dypsis lutescens",
    category: "ornamental-plants",
    tags: ["Partial shade", "Indoor or outdoor"],
    image: { src: "/images/plants/areca.jpg", alt: "Photo of areca palms in pots" },
    credit: { author: "KENPEI", license: "CC BY-SA 3.0", source: commons("File:Dypsis lutescens1.jpg") },
  },
  {
    slug: "croton",
    name: "Croton",
    botanical: "Codiaeum variegatum",
    category: "ornamental-plants",
    tags: ["Partial sun", "Colourful leaves"],
    image: photo("croton", "croton leaves in yellow, red and green"),
    credit: { author: "SAplants", license: "CC BY-SA 4.0", source: commons("File:Codiaeum variegatum 1DS-II 4-5301.jpg") },
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function plantsIn(slug: CategorySlug) {
  return plants.filter((p) => p.category === slug);
}

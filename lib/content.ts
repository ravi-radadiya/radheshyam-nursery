// Copy shared by several pages. Facts come from the nursery's brochure.

export const reasons = [
  { title: "Affordable prices", line: "Reasonable rates for single plants and bulk orders." },
  { title: "Transparent dealings", line: "Clear quotes and honest advice on what will grow well." },
  { title: "Our own infrastructure", line: "Production, quality checks, storage and dispatch, all in-house." },
  { title: "Quality plants", line: "Checked by our quality team before they leave the nursery." },
  { title: "Fair business policies", line: "Straightforward terms for home and trade buyers." },
  { title: "Prompt delivery", line: "Timely dispatch for home orders and project sites." },
];

/** Gujarat government projects. Add `image` (a path under /public) once the owner sends a photo. */
export type Project = { name: string; place: string; image?: string };
export const govtProjects: Project[] = [
  { name: "Nature Park", place: "Science City, Ahmedabad" },
  { name: "Jadeshwar Van", place: "Odhav, Ahmedabad" },
  { name: "Arogya Van", place: "Kevadiya" },
];

// TODO(owner): confirm that every name below may be shown on the website.
export const architects = [
  { name: "Prabhakar B Bhagwat", firm: "PBB" },
  { name: "Bill Bensley", firm: "Bangkok and Bali" },
  { name: "Tom Stuart-Smith", firm: "St Albans, England" },
  { name: "Shivansh Singh", firm: "Studio 2+2" },
  { name: "Omkar Shete", firm: "Topio Design Studio" },
  { name: "Anjali Jain", firm: "Share Ground" },
  { name: "A. Y. Retiwalla", firm: "Professional Landscape Designs" },
];

/** Real customer reviews only, sent by the owner and used with the customer's permission. Never invent one. */
export type Review = { quote: string; name: string; detail: string };
export const reviews: Review[] = [];

/** Real photos of the nursery for the home page gallery. Empty until the owner sends them. */
export type GalleryPhoto = { src: string; alt: string };
export const gallery: GalleryPhoto[] = [];

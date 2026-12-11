// Business details used across the site. Values marked TODO(owner) still need the owner's confirmation.

export const site = {
  name: "Shree Radheshyam Farm & Nursery",
  gujaratiName: "શ્રી રાધેશ્યામ ફાર્મ એન્ડ નર્સરી",
  url: "https://www.shreeradheshyamnursery.com",
  description:
    "Plant nursery in Uttarsanda, near Nadiad, Gujarat, since 1972. Trees, fruit, flowering, seasonal, indoor and ornamental plants for homes, farms, landscape architects and government projects.",
  since: 1972,
  phone: "+919725945767",
  phoneDisplay: "+91 97259 45767",
  phoneShort: "97259 45767",
  whatsapp: "919725945767",
  email: "shreeradheshyamnursery@gmail.com",
  instagram: {
    handle: "radheshyam_farm_and_nursery",
    url: "https://www.instagram.com/radheshyam_farm_and_nursery/",
  },
  // TODO(owner): send the Facebook, LinkedIn and X page links. An empty link is left off the live site.
  facebook: "",
  linkedin: "",
  x: "",
  address: {
    street: "Nr. Chokdi, Uttarsanda",
    locality: "Uttarsanda",
    taluka: "Nadiad",
    district: "Kheda",
    region: "Gujarat",
    postalCode: "387370",
    country: "IN",
  },
  // TODO(owner): confirm the opening hours.
  hours: { label: "Every day, 8 am to 6:30 pm", opens: "08:00", closes: "18:30" },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Shree+Radheshyam+Farm+%26+Nursery+Uttarsanda+Nadiad",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Shree+Radheshyam+Farm+%26+Nursery,+Uttarsanda,+Nadiad,+Gujarat&output=embed",
} as const;

export type SocialId = "instagram" | "facebook" | "linkedin" | "x";

/** Social profiles in display order. `url` is empty until the owner sends the link. */
export const socialProfiles: { id: SocialId; label: string; url: string }[] = [
  { id: "instagram", label: "Instagram", url: site.instagram.url },
  { id: "facebook", label: "Facebook", url: site.facebook },
  { id: "linkedin", label: "LinkedIn", url: site.linkedin },
  { id: "x", label: "X", url: site.x },
];

export const addressLines = [
  `${site.address.street} ${site.address.postalCode.slice(0, 3)} ${site.address.postalCode.slice(3)}`,
  `Ta. ${site.address.taluka}, Dist. ${site.address.district}, ${site.address.region}`,
];

export const nav = {
  left: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/plants", label: "Plants" },
  ],
  right: [
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export const allNav = [...nav.left, ...nav.right];

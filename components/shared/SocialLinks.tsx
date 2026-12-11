import type { ReactNode } from "react";
import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from "@/components/icons/BrandIcons";
import { socialProfiles, type SocialId } from "@/lib/site";

// Sizes are balanced by eye: the square LinkedIn mark and the X letterform read larger than the others.
const icons: Record<SocialId, ReactNode> = {
  instagram: <InstagramIcon size={19} />,
  facebook: <FacebookIcon size={19} />,
  linkedin: <LinkedInIcon size={17} />,
  x: <XIcon size={16} />,
};

const looks = {
  dark: {
    linked: "border-white/25 text-white hover:border-lime hover:bg-lime hover:text-forest",
    pending: "border-dashed border-white/35 text-white",
  },
  light: {
    linked: "border-line text-forest hover:border-lime hover:bg-lime",
    pending: "border-dashed border-line text-forest",
  },
} as const;

// A profile with no link yet is left off the live site. In development it shows unlinked,
// with a dashed ring, so the row can be reviewed before the owner sends the link.
const isDev = process.env.NODE_ENV === "development";
const shown = socialProfiles.filter((p) => p.url || isDev);

/** Round icon links to the nursery's social profiles. */
export function SocialLinks({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const circle = "flex size-11 items-center justify-center rounded-full border-[1.5px]";
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {shown.map((p) => (
        <li key={p.id}>
          {p.url ? (
            <a
              href={p.url}
              title={p.label}
              target="_blank"
              rel="noopener noreferrer"
              className={`${circle} transition-colors ${looks[tone].linked}`}
            >
              {icons[p.id]}
              <span className="sr-only">{p.label} (opens in a new tab)</span>
            </a>
          ) : (
            <span title={`${p.label}: link still to come`} className={`${circle} ${looks[tone].pending}`}>
              {icons[p.id]}
              <span className="sr-only">{p.label}, link still to come</span>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

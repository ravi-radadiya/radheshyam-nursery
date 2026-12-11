// Small drawings for the site's garden details: a tree, a sprout and a leaf, in the logo's greens.

type IconProps = { size?: number; className?: string };

/** A small brand tree: a broad olive canopy on a short trunk, in the spirit of the logo's tree. */
export function TreeMark({ size = 24, className }: IconProps) {
  return (
    <svg width={(size * 36) / 30} height={size} viewBox="0 0 36 30" className={className} aria-hidden="true">
      <path d="M18.3 29.6c-.4-3.6-.6-7.4.2-11.4" fill="none" stroke="#3e4a1f" strokeWidth="3" strokeLinecap="round" />
      <g fill="#566b2c">
        <circle cx="18" cy="10" r="9" />
        <circle cx="9.6" cy="13" r="6.5" />
        <circle cx="26.4" cy="13" r="6.5" />
        <circle cx="12.2" cy="7" r="5.6" />
        <circle cx="23.8" cy="7" r="5.6" />
      </g>
      <g fill="#8fae3a">
        <circle cx="13.6" cy="6.4" r="3" />
        <circle cx="22.4" cy="11" r="2.5" />
        <circle cx="9" cy="13" r="2" />
        <circle cx="27.4" cy="15" r="1.6" />
        <circle cx="19" cy="4.2" r="1.4" />
      </g>
    </svg>
  );
}

/** A little sprout with three leaves, leaning right. Mirror it for the left side. */
export function SproutMark({ size = 16, className }: IconProps) {
  return (
    <svg width={(size * 14) / 18} height={size} viewBox="0 0 14 18" className={className} aria-hidden="true">
      <path d="M5 17.6c0-3.2.6-6.2 2-9" fill="none" stroke="#3e4a1f" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M5.2 14.2C2.6 14 .8 12.2.6 9.8c2.4.1 4.3 1.8 4.6 4.4z" fill="#8fae3a" />
      <path d="M6 11.6c3.6 0 6.6-2.4 7.4-6.4-3.8 0-6.8 2.6-7.4 6.4z" fill="#566b2c" />
      <path d="M7 8.6C6.2 6 7 3.2 9.4 1.2c1 2.6 0 5.4-2.4 7.4z" fill="#8fae3a" />
    </svg>
  );
}

/** A single small leaf, pointing up and right. */
export function LeafMark({ size = 8, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" className={className} aria-hidden="true">
      <path d="M1 9c0-4.5 3.5-8 8-8 0 4.5-3.5 8-8 8z" fill="#8fae3a" />
      <path d="M1.6 8.4 6.8 3.2" stroke="#566b2c" strokeWidth=".7" strokeLinecap="round" />
    </svg>
  );
}

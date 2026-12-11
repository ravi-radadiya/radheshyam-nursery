import Image from "next/image";
import Link from "next/link";

/**
 * The logo on a white tab that hangs below the header pill.
 *
 * The tab starts just inside the pill's top border. The pill is 78px tall, so its bottom edge sits
 * 77px down the tab. There, two curved joins (14px, or 10px on small screens) turn the pill's bottom
 * edge into the tab's sides, and a thin outline traces the tab below the pill, in the pill's border colour.
 * The negative bottom margin keeps the tab from stretching the pill: its height stays set by min-h.
 *
 * Wide screens centre the tab. Small screens put it on the left, 30px in from the nav's padding, so the
 * left join lands on the pill's straight bottom edge and not on its rounded end (a 39px radius).
 */
export function HeaderLogo() {
  const join = "pointer-events-none absolute top-19.25 size-3.5 max-nav:size-2.5";
  return (
    <Link
      href="/"
      aria-label="Shree Radheshyam Farm and Nursery, home"
      className="relative z-20 -mb-15 block self-start justify-self-center rounded-b-3xl bg-white px-5 py-3.5 max-nav:ml-7.5 max-nav:justify-self-start max-nav:rounded-b-[14px] max-nav:px-3 max-nav:py-4"
    >
      <span
        aria-hidden="true"
        className={`${join} right-full bg-[radial-gradient(circle_at_0_100%,transparent_12.5px,var(--color-line-soft)_13px,var(--color-line-soft)_14px,#fff_14.5px)] max-nav:bg-[radial-gradient(circle_at_0_100%,transparent_8.5px,var(--color-line-soft)_9px,var(--color-line-soft)_10px,#fff_10.5px)]`}
      />
      <span
        aria-hidden="true"
        className={`${join} left-full bg-[radial-gradient(circle_at_100%_100%,transparent_12.5px,var(--color-line-soft)_13px,var(--color-line-soft)_14px,#fff_14.5px)] max-nav:bg-[radial-gradient(circle_at_100%_100%,transparent_8.5px,var(--color-line-soft)_9px,var(--color-line-soft)_10px,#fff_10.5px)]`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-px top-22.75 -bottom-px rounded-b-[25px] border-x border-b border-line-soft max-nav:top-21.75 max-nav:rounded-b-[15px]"
      />
      <Image
        src="/images/logo.png"
        alt=""
        width={240}
        height={92}
        // The same sizes as the splash logo (components/layout/Intro.tsx), so the browser picks the
        // same file for both and downloads the logo once.
        sizes="(max-width: 580px) 76vw, 440px"
        loading="eager"
        data-header-logo=""
        className="relative block h-22 w-auto splash:invisible max-nav:h-17.5"
      />
    </Link>
  );
}

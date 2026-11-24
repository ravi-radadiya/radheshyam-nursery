import Image from "next/image";
import logo from "@/public/images/logo.png";
import greenhouse from "@/public/images/greenhouse.jpg";

const STAGES = ["Seeded", "Sprouting", "In bloom"] as const;
const CURRENT_STAGE = 1;
const SEAL_CHARS = Array.from("COMING SOON • NEW WEBSITE • ");

export default function Home() {
  return (
    <main className="grain relative flex flex-1 flex-col bg-[radial-gradient(ellipse_at_top_left,#fbf9f2_0%,transparent_55%)] lg:grid lg:min-h-svh lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr_auto]">
      {/* Logo */}
      <header className="relative px-6 pt-6 sm:px-10 lg:col-start-1 lg:row-start-1 lg:px-16 lg:pt-12 xl:px-24 motion-safe:animate-fade-up">
        <Image
          src={logo}
          alt="Shree Radheshyam Farm & Nursery"
          preload
          sizes="(min-width: 1024px) 288px, (min-width: 640px) 224px, 192px"
          className="h-auto w-48 sm:w-56 lg:w-72"
        />
      </header>

      {/* Photo panel */}
      <section className="relative px-3 pt-5 sm:px-5 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:p-4">
        <div className="relative h-[48svh] min-h-80 overflow-hidden rounded-[1.75rem] bg-forest lg:h-full lg:rounded-[2.25rem]">
          <Image
            src={greenhouse}
            alt="Lush tropical plants growing in a greenhouse"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover brightness-75 saturate-110 motion-safe:animate-ken-burns"
          />
          {/* Overall tint + deep gradient behind the caption for legibility */}
          <div className="absolute inset-0 bg-forest/25" />
          <div className="absolute inset-0 bg-linear-to-t from-forest/75 from-0% via-forest/45 via-30% to-transparent to-65%" />
          <div className="absolute inset-x-0 bottom-0 p-6 pr-36 text-background [text-shadow:0_2px_18px_rgba(10,14,6,0.6)] sm:p-8 sm:pr-44 lg:p-12">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.35em] text-background/85">
              Farm &amp; Nursery
            </p>
            <p className="mt-3 max-w-sm font-display text-2xl leading-snug italic sm:text-3xl lg:text-4xl">
              Nurturing nature, one plant at a time.
            </p>
          </div>
        </div>

        <ComingSoonSeal className="absolute bottom-0 right-7 translate-y-1/2 sm:right-10 lg:bottom-auto lg:left-4 lg:right-auto lg:top-[14%] lg:-translate-x-1/2 lg:translate-y-0" />
      </section>

      {/* Message */}
      <section className="relative px-6 pb-14 pt-12 sm:px-10 lg:col-start-1 lg:row-start-2 lg:flex lg:flex-col lg:justify-center lg:px-16 lg:py-12 xl:px-24">
        <div className="max-w-xl">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-brand-dark motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]">
            <span className="h-px w-10 bg-brand-gold" />
            Coming Soon
          </p>

          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] tracking-tight text-balance text-foreground sm:text-6xl xl:text-7xl motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
            Something beautiful is{" "}
            <em className="text-brand">taking root.</em>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-pretty text-muted sm:text-lg motion-safe:animate-fade-up motion-safe:[animation-delay:360ms]">
            We&rsquo;re preparing a brand-new online home for Shree Radheshyam
            Farm &amp; Nursery, where you&rsquo;ll soon be able to explore our
            plants, saplings and garden essentials. Good things take time to
            grow.
          </p>

          <GrowthTracker className="mt-12 max-w-md motion-safe:animate-fade-up motion-safe:[animation-delay:480ms]" />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative flex flex-col gap-1 px-6 pb-8 text-xs text-muted sm:flex-row sm:justify-between sm:px-10 lg:col-start-1 lg:row-start-3 lg:px-16 lg:pb-12 xl:px-24">
        <p>&copy; Shree Radheshyam Farm &amp; Nursery</p>
        <p className="uppercase tracking-[0.25em]">Rooted in nature</p>
      </footer>
    </main>
  );
}

function GrowthTracker({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted">
          Launch progress
        </p>
        <p className="font-display text-lg italic text-brand">
          Stage {CURRENT_STAGE + 1} of {STAGES.length}
        </p>
      </div>

      <div aria-hidden="true" className="relative mt-5 h-0.75 rounded-full bg-brand-dark/15">
        <div className="absolute inset-y-0 left-0 w-1/2 origin-left rounded-full bg-linear-to-r from-brand-gold to-brand motion-safe:animate-grow motion-safe:[animation-delay:900ms]" />
        {STAGES.map((stage, i) => (
          <span
            key={stage}
            style={{ left: `${(i / (STAGES.length - 1)) * 100}%` }}
            className={`absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${
              i < CURRENT_STAGE
                ? "border-brand bg-brand"
                : i === CURRENT_STAGE
                  ? "border-brand bg-background"
                  : "border-brand-dark/25 bg-background"
            }`}
          >
            {i === CURRENT_STAGE && (
              <span className="absolute -inset-1 rounded-full bg-brand/30 motion-safe:animate-ping" />
            )}
          </span>
        ))}
      </div>

      <ol aria-label="Launch progress" className="mt-4 grid grid-cols-3 text-sm">
        {STAGES.map((stage, i) => (
          <li
            key={stage}
            aria-current={i === CURRENT_STAGE ? "step" : undefined}
            className={`${i === 0 ? "text-left" : i === STAGES.length - 1 ? "text-right" : "text-center"} ${
              i === CURRENT_STAGE
                ? "font-medium text-foreground"
                : i < CURRENT_STAGE
                  ? "text-foreground/80"
                  : "text-muted/70"
            }`}
          >
            {stage}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ComingSoonSeal({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid size-32 place-items-center rounded-full bg-background shadow-[0_20px_45px_-15px_rgba(20,28,12,0.55)] ring-1 ring-brand-dark/10 sm:size-36 ${className ?? ""}`}
    >
      {/* Each letter is rotated into place so the text always fills the full ring,
          evenly spaced (wider ring + smaller glyphs = more letter spacing) */}
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full motion-safe:animate-spin-slow">
        <g className="fill-brand-dark text-[10px] font-semibold">
          {SEAL_CHARS.map((ch, i) => (
            <text
              key={i}
              x="60"
              y="17"
              textAnchor="middle"
              transform={`rotate(${(i * 360) / SEAL_CHARS.length} 60 60)`}
            >
              {ch}
            </text>
          ))}
        </g>
      </svg>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-9 text-brand"
      >
        <path d="M16 28V15" />
        <path d="M16 17c0-5.5 3.5-9 10-9 0 6.5-3.5 9.5-10 9Z" fill="currentColor" fillOpacity={0.18} />
        <path d="M16 20c0-4.5-3-7.5-9-7.5 0 5.5 3 8 9 7.5Z" fill="currentColor" fillOpacity={0.18} />
        <path d="M10 28h12" />
      </svg>
    </div>
  );
}

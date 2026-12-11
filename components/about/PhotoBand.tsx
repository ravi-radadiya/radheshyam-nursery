import Image from "next/image";

/** A full-width photo between sections. TODO(owner): swap in a wide photo of the nursery itself. */
export function PhotoBand() {
  return (
    <section className="relative overflow-hidden bg-forest">
      <Image
        src="/images/greenhouse.jpg"
        alt=""
        width={2400}
        height={1600}
        sizes="100vw"
        className="h-[clamp(260px,38vw,520px)] w-full object-cover opacity-90"
      />
    </section>
  );
}

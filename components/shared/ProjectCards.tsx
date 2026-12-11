import { MapPin } from "lucide-react";
import Image from "next/image";
import { govtProjects } from "@/lib/content";
import { dummyProjectPhotos, showDummies } from "@/lib/dummy";
import { twoDigits } from "@/lib/format";

/**
 * Government project cards. A project without a photo gets a numbered panel instead,
 * or, in development, a dummy photo.
 */
export function ProjectCards() {
  return (
    <ul className="grid grid-cols-3 gap-6 max-lg:grid-cols-1">
      {govtProjects.map((p, i) => {
        const dummy = !p.image && showDummies ? dummyProjectPhotos[i] : undefined;
        const src = p.image ?? dummy?.src;
        return (
          <li key={p.name}>
            <article>
              {src ? (
                <Image
                  src={src}
                  alt={dummy ? dummy.alt : `${p.name}, ${p.place}`}
                  title={dummy?.credit}
                  width={800}
                  height={600}
                  sizes="(max-width: 1000px) 100vw, 420px"
                  className="aspect-4/3 w-full rounded-md bg-forest-3 object-cover max-lg:aspect-video"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex aspect-4/3 w-full items-end rounded-md bg-forest-3 p-6 max-lg:aspect-16/7"
                >
                  <span className="text-[clamp(72px,9vw,120px)] font-extrabold leading-[0.8] font-stretch-66% tracking-[-0.01em] text-lime">
                    {twoDigits(i + 1)}
                  </span>
                </div>
              )}
              <h3 className="mt-4 text-[34px] font-extrabold leading-none font-stretch-66% tracking-[-0.01em]">{p.name}</h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-[15px] text-mist">
                <MapPin size={15} strokeWidth={2} className="text-lime" aria-hidden="true" />
                {p.place}
              </p>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

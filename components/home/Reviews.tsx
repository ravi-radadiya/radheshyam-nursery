import { Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { reviews } from "@/lib/content";

const isDev = process.env.NODE_ENV === "development";

const placeholders = [1, 2, 3].map((n) => ({
  quote: "A short review in the customer's own words, used with their permission. (dev placeholder)",
  name: `Customer ${n}`,
  detail: "Home garden, Nadiad",
}));

/** Real reviews only. Hidden on the live site until the owner sends some. */
export function Reviews() {
  if (reviews.length === 0 && !isDev) return null;
  const items = reviews.length > 0 ? reviews : placeholders;
  return (
    <Section containerClassName="pb-27.5 pt-4 max-md:pb-16">
      <SectionTitle className="mb-8">What customers say</SectionTitle>
      <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-1">
        {items.map((r) => (
          <figure key={r.name} className="flex flex-col gap-5.5 rounded-md border-t-[5px] border-lime bg-paper p-7">
            <Quote size={28} strokeWidth={1.8} className="text-lime-deep" aria-hidden="true" />
            <blockquote className="-mt-2 text-[19px] leading-normal text-muted">{r.quote}</blockquote>
            <figcaption className="mt-auto text-[15px]">
              <span className="block font-bold">{r.name}</span>
              <span className="text-muted">{r.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

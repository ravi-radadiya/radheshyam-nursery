import type { LucideIcon } from "lucide-react";
import { twoDigits } from "@/lib/format";
import { IconCircle } from "./IconBadge";

/** One numbered point on a lime band: big number and icon on a rule, then a title and a line. */
export function NumberedItem({ n, icon, title, line }: { n: number; icon: LucideIcon; title: string; line: string }) {
  return (
    <li className="border-t-2 border-forest pt-4.5">
      <div className="flex items-start justify-between gap-4">
        <p aria-hidden="true" className="text-[52px] font-extrabold leading-none font-stretch-66% tracking-[-0.01em]">
          {twoDigits(n)}
        </p>
        <IconCircle icon={icon} />
      </div>
      <h3 className="mt-3.5 text-[22px] font-bold">{title}</h3>
      <p className="mt-1.5 text-base leading-normal text-on-lime">{line}</p>
    </li>
  );
}

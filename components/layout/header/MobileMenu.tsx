import Link from "next/link";
import { SproutMark, TreeMark } from "@/components/icons/NatureMarks";
import { Grass } from "@/components/ui/Grass";
import { allNav } from "@/lib/site";
import { isActive } from "./isActive";

/** The menu that drops below the header on small screens. The current page gets grass and a little tree. */
export function MobileMenu({ pathname, onNavigate }: { pathname: string | null; onNavigate: () => void }) {
  return (
    <div
      id="mobile-menu"
      className="pointer-events-auto mt-8.5 flex flex-col gap-0.5 rounded-3xl border border-line-soft bg-white p-2 nav:hidden"
    >
      {allNav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`relative flex min-h-12 items-center rounded-[14px] px-4 text-[17px] text-forest ${
              active ? "font-bold" : "font-medium"
            }`}
          >
            {item.label}
            {active && (
              <>
                <Grass className="absolute inset-x-4 bottom-1 h-1.5" />
                <span aria-hidden="true" className="ml-auto flex items-end gap-0.5 pb-1">
                  <SproutMark size={13} className="block -scale-x-100" />
                  <TreeMark size={22} className="block" />
                  <SproutMark size={13} className="block" />
                </span>
              </>
            )}
          </Link>
        );
      })}
    </div>
  );
}

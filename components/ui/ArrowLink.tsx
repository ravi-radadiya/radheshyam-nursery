import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** A bold underlined text link with an arrow that nudges right on hover. */
export function ArrowLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[17px] font-bold underline decoration-2 underline-offset-6 hover:decoration-lime-deep ${className}`}
    >
      {children}
      <ArrowRight size={18} strokeWidth={2.2} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

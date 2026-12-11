"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { allNav, nav } from "@/lib/site";
import { HeaderLogo } from "./HeaderLogo";
import { isActive } from "./isActive";
import { MobileMenu } from "./MobileMenu";
import { NavGarden } from "./NavGarden";

type NavItem = { href: string; label: string };

/** The header, reading the current path to mark the active link. */
export function SiteHeader() {
  return <Header pathname={usePathname()} />;
}

/**
 * Floating white pill. Wide screens: links on the left and right, the logo tab in the middle.
 * Small screens: the logo tab on the left and the menu button on the right.
 */
export function Header({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const linkEls = useRef(new Map<string, HTMLAnchorElement>());
  const activeHref = allNav.find((item) => isActive(pathname, item.href))?.href ?? null;

  // Close the small-screen menu on Escape, or once the screen is wide enough for the full nav.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 860) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const links = (items: readonly NavItem[]) =>
    items.map((item) => (
      <NavLink key={item.href} item={item} active={item.href === activeHref} registry={linkEls} />
    ));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 pt-5.5">
      <Container>
        <nav
          ref={navRef}
          aria-label="Main"
          className="pointer-events-auto relative grid min-h-19.5 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 rounded-full border border-line-soft bg-white px-2.5 max-nav:grid-cols-[auto_minmax(0,1fr)] max-nav:gap-2"
        >
          <div className="flex gap-1 text-base max-nav:hidden">{links(nav.left)}</div>

          <HeaderLogo />

          <div className="flex items-center justify-end">
            <div className="flex gap-1 text-base max-nav:hidden">{links(nav.right)}</div>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="hidden size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-line-soft bg-white text-forest max-nav:inline-flex"
            >
              {open ? <X size={20} strokeWidth={1.9} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.9} aria-hidden="true" />}
            </button>
          </div>

          <NavGarden activeHref={activeHref} navRef={navRef} links={linkEls} />
        </nav>

        {open && <MobileMenu pathname={pathname} onNavigate={() => setOpen(false)} />}
      </Container>
    </header>
  );
}

/** A desktop nav link. It registers its element so the garden can find and measure it. */
function NavLink({
  item,
  active,
  registry,
}: {
  item: NavItem;
  active: boolean;
  registry: RefObject<Map<string, HTMLAnchorElement>>;
}) {
  return (
    <Link
      href={item.href}
      ref={(el) => {
        if (!el) return;
        registry.current.set(item.href, el);
        return () => {
          registry.current.delete(item.href);
        };
      }}
      aria-current={active ? "page" : undefined}
      className={`inline-flex min-h-10 items-center rounded-full px-3.5 transition-colors ${
        active ? "font-bold text-forest" : "font-medium text-muted hover:text-forest"
      }`}
    >
      {item.label}
    </Link>
  );
}

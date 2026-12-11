/** Whether a nav item is the current page: an exact match, or a page inside it (/plants/trees). */
export function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export const siteRoutes = [
  { href: "/", label: "Index" },
  { href: "/work", label: "Work" },
  { href: "/lab", label: "Lab" },
  { href: "/notes", label: "Notes" },
  { href: "/about", label: "About" },
] as const;

export const sectionLinks = [
  { href: "/#map", label: "Curiosity map" },
  { href: "/#now", label: "Now" },
] as const;

export function isCurrentRoute(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

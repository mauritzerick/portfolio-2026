"use client";

import { usePathname } from "next/navigation";

const fullBleed = new Set(["/", "/work", "/about"]);

export function SiteBlueprint() {
  const pathname = usePathname();
  if (fullBleed.has(pathname)) return null;

  return (
    <div
      aria-hidden="true"
      className="blueprint-grid site-blueprint pointer-events-none fixed inset-0 z-0"
    />
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef } from "react";
import { MelbourneClock } from "@/components/melbourne-clock";
import { useShell } from "@/components/shell";
import { isCurrentRoute, siteRoutes } from "@/components/site-routes";

type MobileMenuProps = {
  onClose: (restoreFocus: boolean) => void;
};

export function MobileMenu({ onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const { menuOpen } = useShell();

  useEffect(() => {
    if (!menuOpen) return;
    const root = menuRef.current;
    if (!root) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusable = () =>
      [...root.querySelectorAll<HTMLElement>("a[href], button")];

    focusable()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose(true);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, onClose]);

  if (!menuOpen) return null;

  return (
    <div
      ref={menuRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="mobile-menu fixed inset-x-0 top-[68px] bottom-0 z-30 flex flex-col min-[860px]:hidden"
    >
      <p id={titleId} className="sr-only">
        Menu
      </p>
      <nav aria-label="Mobile" className="px-5 pt-8">
        <ul className="flex flex-col">
          {siteRoutes.map((route) => {
            const current = isCurrentRoute(pathname, route.href);
            return (
              <li key={route.href}>
                <Link
                  href={route.href}
                  aria-current={current ? "page" : undefined}
                  className={`inline-flex min-h-16 items-center font-display text-5xl leading-none tracking-tight ${
                    current ? "text-blue" : "text-foreground"
                  }`}
                  onClick={() => onClose(false)}
                >
                  {route.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-auto border-t border-line px-5 py-6">
        <MelbourneClock withDay />
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { Icon } from "@/components/icon";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { MobileMenu } from "@/components/mobile-menu";
import { useShell } from "@/components/shell";
import { isCurrentRoute, siteRoutes } from "@/components/site-routes";
import { ThemeToggle } from "@/components/theme-toggle";

function subscribe() {
  return () => {};
}

function useIsMac() {
  return useSyncExternalStore(
    subscribe,
    () => {
      const nav = navigator as Navigator & {
        userAgentData?: { platform?: string };
      };
      const platform = nav.userAgentData?.platform ?? navigator.platform ?? "";
      return /mac/i.test(platform);
    },
    () => false,
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      {open ? (
        <path
          d="M6 6l12 12M18 6L6 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      )}
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isMac = useIsMac();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { menuOpen, setMenuOpen, setPaletteOpen } = useShell();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 0;
      setScrolled((current) => (current === next ? current : next));
    };
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 860px)");
    const onChange = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [setMenuOpen]);

  const closeMenu = useCallback(
    (restoreFocus: boolean) => {
      setMenuOpen(false);
      if (restoreFocus) menuButtonRef.current?.focus();
    },
    [setMenuOpen],
  );

  return (
    <header
      className="site-header sticky top-0 z-40"
      data-scrolled={scrolled || menuOpen ? "true" : "false"}
    >
      <div className="site-wrap nav-in">
        <Link href="/" className="wordmark" aria-label="mauritz. home">
          mauritz<span>.</span>
        </Link>
        <nav aria-label="Primary" className="nav-links">
          <ul className="flex items-center">
            {siteRoutes.map((route) => {
              const current = isCurrentRoute(pathname, route.href);
              return (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    aria-current={current ? "page" : undefined}
                    className="nav-link"
                  >
                    {route.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="nav-tools">
          <button
            type="button"
            className="search-btn"
            aria-keyshortcuts="Meta+K Control+K"
            onClick={() => setPaletteOpen(true)}
          >
            <Icon name="search" size={15} />
            <span className="search-label">Search</span>
            <kbd>{isMac ? "⌘" : "Ctrl"} K</kbd>
          </button>
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center min-[860px]:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => {
              if (menuOpen) closeMenu(false);
              else setMenuOpen(true);
            }}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>
      <MobileMenu onClose={closeMenu} />
    </header>
  );
}

import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { MelbourneClock } from "@/components/melbourne-clock";
import { links } from "@/content/links";
import { siteRoutes } from "@/components/site-routes";

const year = new Intl.DateTimeFormat("en-AU", {
  timeZone: "Australia/Melbourne",
  year: "numeric",
}).format(new Date());

const socials = [
  { name: "GitHub", href: links.github.trim() },
  { name: "LinkedIn", href: links.linkedin.trim() },
] as const;

function SocialItem({ name, href }: { name: string; href: string }) {
  if (!href) {
    return (
      <span className="inline-flex min-h-11 items-center gap-2">
        <span>{name}</span>
        <span className="soon-chip">soon</span>
      </span>
    );
  }

  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center"
      rel="noreferrer"
    >
      {name}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <p className="font-display text-[clamp(2.5rem,9vw,6.75rem)] leading-[0.92] tracking-tight text-balance">
          Always building.
          <br />
          <span className="text-blue">Always becoming.</span>
        </p>
        <div className="mt-12 flex flex-col items-start gap-6 border-t border-line pt-6 min-[860px]:flex-row min-[860px]:flex-wrap min-[860px]:items-center min-[860px]:gap-x-8">
          <BrandMark />
          <p className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1">
            <span>Mauritz Erick</span>
            <span aria-hidden="true">·</span>
            <span>Melbourne, Australia</span>
            <span aria-hidden="true">·</span>
            <MelbourneClock />
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center">
              {siteRoutes.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="inline-flex min-h-11 items-center px-2"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap items-center gap-x-4">
            {socials.map((social) => (
              <li key={social.name}>
                <SocialItem name={social.name} href={social.href} />
              </li>
            ))}
          </ul>
          <p className="meta min-[860px]:ml-auto">© {year} Mauritz Erick.</p>
        </div>
      </div>
    </footer>
  );
}

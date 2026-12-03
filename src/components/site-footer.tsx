import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { Icon } from "@/components/icon";
import { MelbourneClock } from "@/components/melbourne-clock";
import { siteRoutes } from "@/components/site-routes";
import { links } from "@/content/links";

const year = new Intl.DateTimeFormat("en-AU", {
  timeZone: "Australia/Melbourne",
  year: "numeric",
}).format(new Date());

const socials = [
  { name: "GitHub", icon: "github", href: links.github.trim() },
  { name: "LinkedIn", icon: "linkedin", href: links.linkedin.trim() },
] as const;

function SocialItem({
  name,
  icon,
  href,
}: {
  name: string;
  icon: "github" | "linkedin";
  href: string;
}) {
  if (!href) {
    return (
      <span className="social social-off" aria-label={`${name} profile link coming soon`}>
        <Icon name={icon} size={16} />
        {name} <em>soon</em>
      </span>
    );
  }

  return (
    <a className="social" href={href} target="_blank" rel="noreferrer">
      <Icon name={icon} size={16} />
      {name}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="blueprint-grid footer-grid" aria-hidden="true" />
      <div className="site-wrap">
        <p className="closing">
          Always building.
          <br />
          <span>Always becoming.</span>
        </p>
        <div className="foot-row">
          <div className="foot-id">
            <BrandMark />
            <div>
              <strong>Mauritz Erick</strong>
              <span>
                Melbourne, Australia · <MelbourneClock />
              </span>
            </div>
          </div>
          <nav aria-label="Footer" className="foot-nav">
            {siteRoutes.map((route) => (
              <Link key={route.href} href={route.href}>
                {route.label}
              </Link>
            ))}
          </nav>
          <div className="foot-social">
            {socials.map((social) => (
              <SocialItem key={social.name} name={social.name} icon={social.icon} href={social.href} />
            ))}
          </div>
        </div>
        <p className="fine">© {year} Mauritz Erick. Built with curiosity in Melbourne.</p>
      </div>
    </footer>
  );
}

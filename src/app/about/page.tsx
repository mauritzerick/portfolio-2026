import Link from "next/link";
import { Icon } from "@/components/icon";
import { NowSection } from "@/components/home/now-section";
import { SectionHead } from "@/components/home/section-head";
import { MelbourneClock } from "@/components/melbourne-clock";
import { AboutArt } from "@/components/page-art";
import { returningInterests } from "@/content/interests";
import { pageMetadata } from "@/lib/page-meta";

const profile = [
  { label: "Name", value: "Mauritz Erick" },
  { label: "Base", value: "Melbourne, Australia" },
  { label: "Local time", value: "clock" },
  { label: "Disposition", value: "Analytical, independent, curious, strategic, ambitious" },
  { label: "Day job", value: "Integration, fintech and global payments" },
  { label: "Mode", value: "Always learning" },
] as const;

export const metadata = pageMetadata({
  title: "About",
  description:
    "Mauritz Erick is a technologist and builder in Melbourne, and a perpetual student.",
  path: "/about",
  profile: true,
});

export default function AboutPage() {
  return (
    <div className="sheet">
      <section className="pagehead">
        <div className="blueprint-grid pagehead-grid" aria-hidden="true" />
        <div className="site-wrap about-grid">
          <div className="about-text">
            <p className="meta">About</p>
            <h1 className="page-title">A perpetual student.</h1>
            <p className="about-lede">
              I’m Mauritz, a technologist and builder based in Melbourne, Australia.
            </p>
            <p>
              I’m naturally drawn to understanding how things work, whether it’s technology,
              financial systems, businesses or human behaviour.
            </p>
            <p>
              My professional journey has taken me from software engineering to global payment
              infrastructure. Outside of work, I explore cybersecurity, artificial intelligence,
              entrepreneurship and the philosophy of continuous improvement.
            </p>
            <blockquote className="pull">
              I enjoy building things, questioning assumptions and finding simpler solutions to
              complex problems.
            </blockquote>
            <p>This website is a collection of my work, experiments, thoughts and lessons along the way.</p>
            <p className="sign">I consider myself a perpetual student.</p>
          </div>
          <aside className="profile" aria-label="Field profile">
            <div className="profile-art">
              <AboutArt />
            </div>
            <dl>
              {profile.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value === "clock" ? <MelbourneClock withDay /> : row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
      <section className="home-band home-ice" aria-labelledby="returning-title">
        <div className="site-wrap">
          <SectionHead
            id="returning-title"
            label="Recurring interests"
            title="Things I keep returning to."
          />
          <ul className="interests">
            {returningInterests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
          <div className="home-actions">
            <Link href="/lab" className="home-btn">
              See what I’m building <Icon name="arrow" size={16} />
            </Link>
            <Link href="/#map" className="home-btn home-btn-ghost">
              Explore the curiosity map
            </Link>
          </div>
        </div>
      </section>
      <NowSection />
    </div>
  );
}

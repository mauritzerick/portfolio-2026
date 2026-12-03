import Link from "next/link";
import { SectionHead } from "@/components/home/section-head";
import { WorkArt } from "@/components/page-art";
import { pageMetadata } from "@/lib/page-meta";

const capabilities = [
  [
    "APIs & integrations",
    "Designing and delivering the connections between platforms, partners and providers.",
  ],
  [
    "Payment infrastructure",
    "Multi-currency flows, settlement and the plumbing that has to work every single time.",
  ],
  [
    "Systems integration",
    "Making different systems, data models and teams fit together without losing the details.",
  ],
  [
    "Cross-functional leadership",
    "Aligning product, engineering, operations and partners around a shared outcome.",
  ],
] as const;

export const metadata = pageMetadata({
  title: "Work",
  description:
    "The day job, in context. Integrating payment systems, APIs and the people who depend on them.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="sheet">
      <header className="pagehead">
        <div className="blueprint-grid pagehead-grid" aria-hidden="true" />
        <div className="site-wrap ph-grid">
          <div>
            <p className="meta">Work</p>
            <h1 className="page-title">The day job, in context.</h1>
            <p className="page-lede">
              I work where technology meets money: integrating payment systems, APIs and the people
              who depend on them. It matters to me, and it’s one chapter rather than the whole
              story.
            </p>
          </div>
          <div className="ph-art">
            <WorkArt />
          </div>
        </div>
      </header>
      <section className="home-band" aria-labelledby="chapters-title">
        <div className="site-wrap">
          <SectionHead
            id="chapters-title"
            label="Chapters"
            title="From code to infrastructure."
          />
          <ol className="chapters">
            <li>
              <span className="meta">Now</span>
              <h3>Integration Manager</h3>
              <p>
                Fintech and global payments. Connecting payment infrastructure, partners and
                internal teams so that money can move reliably across systems and borders.
              </p>
            </li>
            <li>
              <span className="meta">Before</span>
              <h3>Software developer</h3>
              <p>
                Where it started. Writing software taught me to think in systems, and to respect
                the small details that make big things work.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section className="home-band home-ice" aria-labelledby="work-involves">
        <div className="site-wrap">
          <SectionHead
            id="work-involves"
            label="What the work involves"
            title="Precision, at the seams."
          />
          <div className="caps">
            {capabilities.map(([name, detail]) => (
              <div key={name}>
                <h3>{name}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </div>
          <p className="aside">
            The full professional history lives on LinkedIn. Here, the more interesting question is
            what the work teaches, which is why{" "}
            <Link
              href="/notes#what-working-in-payments-taught-me-about-trust"
              className="textlink-inline"
            >
              “What Working in Payments Taught Me About Trust”
            </Link>{" "}
            is on my writing list.
          </p>
        </div>
      </section>
    </div>
  );
}

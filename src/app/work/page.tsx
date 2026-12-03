import Link from "next/link";
import { PageHeader } from "@/components/page-header";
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
    <>
      <PageHeader
        label="Work"
        title="The day job, in context."
        intro="I work where technology meets money: integrating payment systems, APIs and the people who depend on them. It matters to me, and it’s one chapter rather than the whole story."
        art={<WorkArt />}
      />
      <div className="mt-16 grid border-t border-line md:grid-cols-2">
        <article className="border-b border-line py-8 md:border-r md:border-b-0 md:pr-10 md:pb-12">
          <p className="meta">Now</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight">Integration Manager</h2>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">
            Fintech and global payments. Connecting payment infrastructure, partners
            and internal teams so that money can move reliably across systems and
            borders.
          </p>
        </article>
        <article className="py-8 md:py-16 md:pl-10">
          <p className="meta">Before</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight">Software developer</h2>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">
            Where it started. Writing software taught me to think in systems, and to
            respect the small details that make big things work.
          </p>
        </article>
      </div>
      <section className="mt-20" aria-labelledby="capabilities-title">
        <h2 id="capabilities-title" className="meta">
          Capabilities
        </h2>
        <ul className="mt-6 grid grid-cols-2 border-t border-l border-line lg:grid-cols-4">
          {capabilities.map(([name, detail], index) => (
            <li key={name} className="border-r border-b border-line px-4 py-6">
              <p className="meta">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-4 font-display text-xl leading-snug tracking-tight">{name}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{detail}</p>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-16 max-w-2xl text-lg leading-relaxed">
        The full professional history lives on LinkedIn. Here, the more interesting
        question is what the work teaches, which is why{" "}
        <Link
          href="/notes#what-working-in-payments-taught-me-about-trust"
          className="border-b border-blue"
        >
          What Working in Payments Taught Me About Trust
        </Link>{" "}
        is on my writing list.
      </p>
    </>
  );
}

import { NowSection } from "@/components/home/now-section";
import { MelbourneClock } from "@/components/melbourne-clock";
import { PageHeader } from "@/components/page-header";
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
    <>
      <PageHeader
        label="About"
        title="A perpetual student."
        intro="I’m Mauritz, a technologist and builder based in Melbourne, Australia."
        art={<AboutArt />}
      />
      <div className="mt-16 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
        <article className="max-w-2xl text-base leading-relaxed">
          <p>
            I&apos;m naturally drawn to understanding how things work, whether it&apos;s
            technology, financial systems, businesses or human behaviour.
          </p>
          <p className="mt-6">
            My professional journey has taken me from software engineering to global
            payment infrastructure. Outside of work, I explore cybersecurity, artificial
            intelligence, entrepreneurship and the philosophy of continuous improvement.
          </p>
          <blockquote className="my-8 border-l-2 border-blue py-1 pl-5 font-display text-2xl leading-snug tracking-tight">
            I enjoy building things, questioning assumptions and finding simpler
            solutions to complex problems.
          </blockquote>
          <p>
            This website is a collection of my work, experiments, thoughts and lessons
            along the way.
          </p>
          <p className="mt-8 font-display text-2xl leading-snug tracking-tight text-blue">
            I consider myself a perpetual student.
          </p>
        </article>
        <aside className="border border-line p-5 lg:sticky lg:top-24">
          <h2 className="meta">Field profile</h2>
          <dl className="mt-4">
            {profile.map((row) => (
              <div key={row.label} className="border-b border-line py-3 last:border-b-0">
                <dt className="meta">{row.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed">
                  {row.value === "clock" ? <MelbourneClock withDay /> : row.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <section className="mt-20" aria-labelledby="returning-title">
        <h2
          id="returning-title"
          className="font-display text-3xl leading-none tracking-tight sm:text-4xl"
        >
          Things I keep returning to.
        </h2>
        <ul className="mt-8 grid border-t border-line sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4">
          {returningInterests.map((interest) => (
            <li
              key={interest}
              className="flex min-h-14 items-center gap-3 border-b border-line py-3 sm:pr-8"
            >
              <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" className="shrink-0">
                <polygon
                  points="6,1 11,6 6,11 1,6"
                  fill="none"
                  stroke="var(--blue)"
                  strokeWidth="1"
                />
              </svg>
              <span>{interest}</span>
            </li>
          ))}
        </ul>
      </section>
      <NowSection />
    </>
  );
}

import { LabRows } from "@/components/lab-rows";
import { PageHeader } from "@/components/page-header";
import { LabArt } from "@/components/page-art";
import { StatusDot } from "@/components/status-dot";
import type { ProjectStatus } from "@/content/projects";
import { pageMetadata } from "@/lib/page-meta";

const statuses: readonly { status: ProjectStatus; detail: string }[] = [
  { status: "Active exploration", detail: "being worked on regularly" },
  { status: "Exploration", detail: "researching and experimenting" },
  { status: "Concept", detail: "an idea, sketched, not built" },
];

const rules = [
  [
    "Build small, finish often",
    "A small thing that works teaches more than a big thing that doesn’t exist.",
  ],
  [
    "Ethics first",
    "Security work stays legal and scoped: only systems I own or have permission to test.",
  ],
  [
    "Label things honestly",
    "A concept is a concept. Nothing here is presented as more finished than it is.",
  ],
  [
    "Write it down",
    "Every experiment should leave behind a note, even when it fails.",
  ],
] as const;

export const metadata = pageMetadata({
  title: "Lab",
  description:
    "Experiments in progress. Personal projects labelled with their real status, not released products.",
  path: "/lab",
});

export default function LabPage() {
  return (
    <div className="site-wrap py-16">
      <PageHeader
        label="The lab"
        title="Experiments, research and concepts."
        intro="A space for things that aren’t finished, and might never be. The point is to learn in the open, carefully and honestly."
        art={<LabArt />}
      />
      <section className="mt-16" aria-labelledby="status-legend-title">
        <h2 id="status-legend-title" className="meta">
          Status
        </h2>
        <ul className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-8">
          {statuses.map(({ status, detail }) => (
            <li key={status} className="flex min-h-11 items-center gap-2 text-sm">
              <StatusDot status={status} />
              <span>
                {status}: {detail}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <LabRows />
      <section className="mt-20" aria-labelledby="lab-rules-title">
        <h2
          id="lab-rules-title"
          className="font-display text-3xl leading-none tracking-tight sm:text-4xl"
        >
          Lab rules.
        </h2>
        <ol className="mt-8 grid border-t border-l border-line sm:grid-cols-2">
          {rules.map(([rule, detail], index) => (
            <li key={rule} className="border-r border-b border-line px-4 py-6">
              <p className="meta">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-4 font-display text-2xl tracking-tight">{rule}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{detail}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

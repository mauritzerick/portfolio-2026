import type { ProjectStatus } from "@/content/projects";

const kind: Record<ProjectStatus, string> = {
  "Active exploration": "active",
  Exploration: "exploration",
  Concept: "concept",
};

export function StatusDot({ status }: { status: ProjectStatus }) {
  return <span className={`status-dot status-dot-${kind[status]}`} aria-hidden="true" />;
}

"use client";

import { projects } from "@/content/projects";
import { ProjectCanvas } from "@/components/project-art";
import { useShell } from "@/components/shell";
import { StatusDot } from "@/components/status-dot";

export function LabRows() {
  const { openProject } = useShell();

  return (
    <div className="mt-8 flex flex-col gap-4">
      {projects.map((project) => (
        <button
          key={project.id}
          type="button"
          className="lab-row"
          aria-haspopup="dialog"
          onClick={() => openProject(project.id)}
        >
          <div className="lab-art">
            <ProjectCanvas project={project} />
          </div>
          <div className="flex flex-col items-start gap-3 px-5 py-5 text-left sm:px-6 sm:py-6">
            <p className="meta flex items-center gap-2">
              <StatusDot status={project.status} />
              <span>{project.status}</span>
            </p>
            <span className="font-display text-3xl tracking-tight">{project.title}</span>
            <span className="max-w-xl leading-relaxed text-muted">{project.summary}</span>
            <span className="meta">{project.id}</span>
            <span className="meta">{project.releaseNote}</span>
          </div>
        </button>
      ))}
    </div>
  );
}

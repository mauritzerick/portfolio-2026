"use client";

import { projects } from "@/content/projects";
import { ProjectCanvas } from "@/components/project-art";
import { useShell } from "@/components/shell";
import { StatusDot } from "@/components/status-dot";

export function LabSection() {
  const { openProject } = useShell();

  return (
    <section id="lab-projects" className="mt-24 scroll-mt-20" aria-labelledby="lab-title">
      <h2
        id="lab-title"
        className="font-display text-4xl leading-none tracking-tight sm:text-5xl"
      >
        Experiments in progress.
      </h2>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            className="lab-panel"
            aria-haspopup="dialog"
            onClick={() => openProject(project.id)}
          >
            <div className="lab-art">
              <ProjectCanvas project={project} />
            </div>
            <div className="flex flex-col gap-3 px-4 py-4 text-left">
              <p className="meta flex items-center gap-2">
                <StatusDot status={project.status} />
                <span>{project.status}</span>
              </p>
              <span className="font-display text-2xl tracking-tight">{project.title}</span>
              <span className="meta">{project.id}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

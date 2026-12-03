"use client";

import Link from "next/link";
import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/home/section-head";
import { ProjectCanvas } from "@/components/project-art";
import { useShell } from "@/components/shell";
import { StatusDot } from "@/components/status-dot";
import { projects } from "@/content/projects";

export function LabSection() {
  const { openProject } = useShell();

  return (
    <section id="lab-projects" className="home-band home-ice" aria-labelledby="lab-title">
      <div className="site-wrap">
        <SectionHead
          id="lab-title"
          label="The lab"
          title="Experiments in progress."
          intro="Personal experiments, independent research and product concepts. Labelled honestly: nothing here is finished."
          action={
            <Link href="/lab" className="home-textlink">
              All lab notes <Icon name="arrow" size={15} />
            </Link>
          }
        />
        <div className="home-projs">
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
                <span className="proj-code">{project.id}</span>
              </div>
              <div className="proj-body">
                <span className="status-line">
                  <StatusDot status={project.status} />
                  {project.status}
                </span>
                <span className="proj-name">{project.title}</span>
                <p>{project.summary}</p>
                <span className="proj-more">
                  Open file <Icon name="up" size={15} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

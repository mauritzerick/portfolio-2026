"use client";

import { useEffect, useId, useRef } from "react";
import { PomodoroSketch } from "@/components/pomodoro-sketch";
import { useShell } from "@/components/shell";
import { StatusDot } from "@/components/status-dot";
import { projects } from "@/content/projects";

export function ProjectDialog() {
  const { projectId, closeProject, returnFocusRef } = useShell();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const project = projects.find((item) => item.id === projectId) ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!project) {
      if (dialog.open) dialog.close();
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      if (!dialog.open) dialog.showModal();
      titleRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={titleId}
      onClose={() => {
        closeProject();
        returnFocusRef.current?.focus();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
    >
      {project ? (
        <div className="flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <p className="meta">
              {project.id} · {project.kind}
            </p>
            <button
              type="button"
              className="meta inline-flex min-h-11 items-center px-2"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
          </div>
          <h2
            id={titleId}
            ref={titleRef}
            tabIndex={-1}
            className="font-display text-3xl tracking-tight outline-none"
          >
            {project.title}
          </h2>
          <p className="meta flex items-center gap-2 text-foreground">
            <StatusDot status={project.status} />
            <span>{project.status}</span>
          </p>
          <p className="max-w-prose leading-relaxed">{project.summary}</p>
          <div>
            <h3 className="font-display text-xl tracking-tight">What I&apos;m exploring</h3>
            <div className="mt-3">
              {project.exploring.map((row) => (
                <div key={row.label} className="border-t border-line py-3">
                  <p className="meta">{row.label}</p>
                  <p className="mt-1 leading-relaxed">{row.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display text-xl tracking-tight">Open questions</h3>
            <ul className="mt-3 flex flex-col gap-2">
              {project.openQuestions.map((question) => (
                <li key={question} className="border-t border-line py-3 leading-relaxed">
                  {question}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-line p-4">
            <p className="meta">Next small step</p>
            <p className="mt-2 leading-relaxed">{project.nextStep}</p>
          </div>
          {project.id === "PRJ-B" ? <PomodoroSketch /> : null}
          <p className="meta">{project.releaseNote}</p>
        </div>
      ) : null}
    </dialog>
  );
}

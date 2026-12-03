"use client";

import { useState } from "react";
import type { FieldNote } from "@/content/notes";

export function NoteList({
  notes,
  heading = "h3",
}: {
  notes: readonly FieldNote[];
  heading?: "h2" | "h3";
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const Title = heading;

  return (
    <ul className="mt-10 border-t border-line">
      {notes.map((note) => {
        const expanded = open[note.id] === true;
        const panelId = `note-question-${note.id}`;
        return (
          <li key={note.id} id={note.id} className="scroll-mt-24 border-b border-line">
            <div className="flex items-start justify-between gap-4 py-5">
              <div>
                <p className="meta">{note.topic}</p>
                <Title className="mt-2 font-display text-2xl tracking-tight">{note.title}</Title>
                <p className="meta mt-3 inline-flex border border-line px-2 py-1">{note.label}</p>
              </div>
              <button
                type="button"
                className="note-toggle inline-flex size-11 shrink-0 items-center justify-center"
                aria-expanded={expanded}
                aria-controls={panelId}
                aria-label={expanded ? `Collapse ${note.title}` : `Expand ${note.title}`}
                onClick={() =>
                  setOpen((current) => ({ ...current, [note.id]: !current[note.id] }))
                }
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="1.25" />
                </svg>
              </button>
            </div>
            {expanded ? (
              <div id={panelId} className="pb-5">
                <p className="meta">Working question</p>
                <p className="mt-2 max-w-2xl leading-relaxed">{note.workingQuestion}</p>
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

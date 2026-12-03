"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";
import type { FieldNote } from "@/content/notes";

export function NoteList({ notes }: { notes: readonly FieldNote[] }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <ol className="notes">
      {notes.map((note) => {
        const expanded = open === note.id;
        const panelId = `note-question-${note.id}`;
        return (
          <li key={note.id} id={note.id} className={expanded ? "on" : undefined}>
            <button
              type="button"
              className="note"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpen(expanded ? null : note.id)}
            >
              <span className="meta">{note.topic}</span>
              <span className="note-t">{note.title}</span>
              <span className="badge">{note.label}</span>
              <span className="plus" aria-hidden="true">
                <Icon name="plus" size={16} />
              </span>
            </button>
            <div id={panelId} className="note-q" hidden={!expanded}>
              <span className="meta">Working question</span>
              <p>{note.workingQuestion}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

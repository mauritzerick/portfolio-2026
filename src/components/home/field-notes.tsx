import Link from "next/link";
import { notes } from "@/content/notes";
import { NoteList } from "@/components/note-list";

export function FieldNotes() {
  return (
    <section className="mt-24" aria-labelledby="notes-title">
      <h2
        id="notes-title"
        className="font-display text-4xl leading-none tracking-tight sm:text-5xl"
      >
        Writing I intend to do.
      </h2>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
        Working titles for essays I haven&apos;t written yet. Nothing below is
        published; each one is a question I keep coming back to.
      </p>
      <NoteList notes={notes.slice(0, 4)} />
      <Link href="/notes" className="meta mt-6 inline-flex min-h-11 items-center">
        All 7 ideas
      </Link>
    </section>
  );
}

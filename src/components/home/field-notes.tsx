import Link from "next/link";
import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/home/section-head";
import { NoteList } from "@/components/note-list";
import { notes } from "@/content/notes";

export function FieldNotes() {
  return (
    <section className="home-band" aria-labelledby="notes-title">
      <div className="site-wrap">
        <SectionHead
          id="notes-title"
          label="Field notes"
          title="Writing I intend to do."
          intro="Working titles for essays I haven't written yet. Nothing below is published; each one is a question I keep coming back to."
          action={
            <Link href="/notes" className="home-textlink">
              All {notes.length} ideas <Icon name="arrow" size={15} />
            </Link>
          }
        />
        <NoteList notes={notes.slice(0, 4)} />
      </div>
    </section>
  );
}

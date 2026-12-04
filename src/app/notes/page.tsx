import { NoteList } from "@/components/note-list";
import { PageHeader } from "@/components/page-header";
import { NotesArt } from "@/components/page-art";
import { notes } from "@/content/notes";
import { pageMetadata } from "@/lib/page-meta";

export const metadata = pageMetadata({
  title: "Notes",
  description:
    "Field notes Mauritz intends to write. Each one is an unpublished idea.",
  path: "/notes",
});

export default function NotesPage() {
  return (
    <div className="site-wrap py-16">
      <PageHeader
        label="Notes"
        title="Field notes from an unfinished journey."
        intro="Observations, lessons and ideas. These are working titles. When an essay is written, it will appear here, clearly dated."
        art={<NotesArt />}
      />
      <div className="mt-16">
        <NoteList notes={notes} />
      </div>
    </div>
  );
}

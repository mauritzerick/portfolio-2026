export const FIELD_NOTE_LABEL = "Unpublished idea" as const;

export type FieldNote = {
  id: string;
  topic: string;
  title: string;
  label: typeof FIELD_NOTE_LABEL;
  workingQuestion: string;
};

export const notes: readonly FieldNote[] = [
  {
    id: "leadership-without-authority",
    topic: "Leadership",
    title: "Leadership Without Authority",
    label: FIELD_NOTE_LABEL,
    workingQuestion:
      "How do you move people and decisions forward when nobody reports to you?",
  },
  {
    id: "designing-life-like-a-system",
    topic: "Systems",
    title: "Designing Life Like a System",
    label: FIELD_NOTE_LABEL,
    workingQuestion:
      "What happens when you treat habits, goals and energy as a system with inputs, feedback and constraints?",
  },
  {
    id: "what-working-in-payments-taught-me-about-trust",
    topic: "Payments",
    title: "What Working in Payments Taught Me About Trust",
    label: FIELD_NOTE_LABEL,
    workingQuestion:
      "What does moving money reveal about how trust is built, and how it is lost?",
  },
  {
    id: "the-hidden-cost-of-constant-ambition",
    topic: "Self",
    title: "The Hidden Cost of Constant Ambition",
    label: FIELD_NOTE_LABEL,
    workingQuestion: "When does ambition stop serving you, and how would you notice?",
  },
  {
    id: "the-art-of-thinking-independently",
    topic: "Thinking",
    title: "The Art of Thinking Independently",
    label: FIELD_NOTE_LABEL,
    workingQuestion:
      "How do you form your own view in a world optimised for borrowed opinions?",
  },
  {
    id: "building-small-things-that-solve-real-problems",
    topic: "Building",
    title: "Building Small Things That Solve Real Problems",
    label: FIELD_NOTE_LABEL,
    workingQuestion:
      "What makes a small product genuinely useful, rather than merely finished?",
  },
  {
    id: "curiosity-as-a-way-of-life",
    topic: "Curiosity",
    title: "Curiosity as a Way of Life",
    label: FIELD_NOTE_LABEL,
    workingQuestion:
      "What would it mean to treat curiosity as a practice rather than a trait?",
  },
];

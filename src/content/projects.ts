export const PROJECT_RELEASE_NOTE =
  "A personal exploration in progress. Not a released or commercial product." as const;

export type ProjectStatus = "Active exploration" | "Concept" | "Exploration";

export type ExploringRow = {
  label: string;
  detail: string;
};

export type Project = {
  id: "PRJ-A" | "PRJ-B" | "PRJ-C";
  title: string;
  kind: string;
  status: ProjectStatus;
  summary: string;
  exploring: readonly ExploringRow[];
  openQuestions: readonly string[];
  nextStep: string;
  releaseNote: typeof PROJECT_RELEASE_NOTE;
};

export const projects: readonly Project[] = [
  {
    id: "PRJ-A",
    title: "Project Aegis",
    kind: "Learning initiative",
    status: "Active exploration",
    summary:
      "A personal learning initiative exploring cybersecurity, Linux, ethical security research and digital resilience.",
    exploring: [
      {
        label: "Linux from the ground up",
        detail: "Permissions, processes, networking and hardening systems I own.",
      },
      {
        label: "How systems fail",
        detail:
          "Understanding how attacks work so that defences make sense, rather than feel like checklists.",
      },
      {
        label: "Ethical research",
        detail:
          "Scoped, legal and responsible: practice labs and intentionally vulnerable machines only.",
      },
      {
        label: "Digital resilience",
        detail: "Backups, identity, keys and a realistic personal threat model.",
      },
    ],
    openQuestions: [
      "What does a sensible security baseline look like for one person?",
      "How do you build security intuition, not just knowledge?",
    ],
    nextStep: "Set up a small home lab and keep a log of what breaks and why.",
    releaseNote: PROJECT_RELEASE_NOTE,
  },
  {
    id: "PRJ-B",
    title: "Cat Pomodoro",
    kind: "Product concept",
    status: "Concept",
    summary:
      "A playful productivity concept combining focused work sessions with a virtual companion.",
    exploring: [
      {
        label: "Focus, made gentler",
        detail:
          "Classic 25-minute sessions, with a companion that reacts to your focus instead of a harsh alarm.",
      },
      {
        label: "A reason to return",
        detail:
          "Small rituals and moments of delight that make starting a session feel inviting.",
      },
      {
        label: "Honest scope",
        detail:
          "Find the smallest version that is genuinely useful before adding anything else.",
      },
    ],
    openQuestions: [
      "Can a companion make focus feel kinder rather than stricter?",
      "What is the smallest version worth building?",
    ],
    nextStep: "Sketch the core loop and test it on myself for a few weeks.",
    releaseNote: PROJECT_RELEASE_NOTE,
  },
  {
    id: "PRJ-C",
    title: "Personal AI Systems",
    kind: "Independent research",
    status: "Exploration",
    summary:
      "Exploring intelligent agents, automation and personal knowledge systems.",
    exploring: [
      {
        label: "Agents for real workflows",
        detail:
          "Delegating repetitive personal and research tasks to agents, and seeing what actually holds up.",
      },
      {
        label: "Personal knowledge systems",
        detail:
          "Capturing notes and connecting ideas so that learning compounds over time.",
      },
      {
        label: "Automation with boundaries",
        detail:
          "Clear limits, human review and a healthy suspicion of anything that sounds too confident.",
      },
    ],
    openQuestions: [
      "Where should an agent act alone, and where should it ask first?",
      "What does a useful “second brain” look like in practice?",
    ],
    nextStep: "Map my weekly workflows and pick one to automate end-to-end.",
    releaseNote: PROJECT_RELEASE_NOTE,
  },
];

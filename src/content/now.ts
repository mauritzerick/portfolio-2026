export type NowFocus = {
  id: string;
  label: string;
  detail: string;
};

export const now: readonly NowFocus[] = [
  {
    id: "global-payment-infrastructure",
    label: "Global payment infrastructure",
    detail: "How money moves across borders, rails and systems.",
  },
  {
    id: "cybersecurity-fundamentals",
    label: "Cybersecurity fundamentals",
    detail: "Linux, networking and how systems are defended.",
  },
  {
    id: "ai-powered-personal-workflows",
    label: "AI-powered personal workflows",
    detail: "Small automations that give back time and attention.",
  },
  {
    id: "independent-digital-products",
    label: "Independent digital products",
    detail: "Small ideas, taken from sketch towards something real.",
  },
  {
    id: "systems-for-continuous-learning",
    label: "Systems for continuous learning",
    detail: "Capturing, connecting and revisiting what I learn.",
  },
];

export type Interest = {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
};

export const interests: readonly Interest[] = [
  {
    id: "technology",
    name: "Technology",
    shortLabel: "Technology",
    description:
      "The foundation. Software, hardware and Linux: understanding systems by taking them apart and building them back up.",
  },
  {
    id: "artificial-intelligence",
    name: "Artificial intelligence",
    shortLabel: "AI",
    description:
      "Autonomous agents and personal AI systems. Less interested in hype, more in what genuinely changes how one person can work and think.",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    shortLabel: "Security",
    description:
      "Ethical security research and digital resilience. Learning how things break is one of the fastest ways to learn how they work.",
  },
  {
    id: "systems-thinking",
    name: "Systems thinking",
    shortLabel: "Systems",
    description:
      "Feedback loops, constraints and incentives: the lens that connects payment infrastructure to personal habits.",
  },
  {
    id: "finance",
    name: "Finance",
    shortLabel: "Finance",
    description:
      "Investing and long-term wealth creation. Compounding is a systems idea, whether it applies to money, knowledge or trust.",
  },
  {
    id: "entrepreneurship",
    name: "Entrepreneurship",
    shortLabel: "Ventures",
    description:
      "Independent product development. Building small things that solve real problems, and learning what it takes to ship them.",
  },
  {
    id: "psychology",
    name: "Psychology",
    shortLabel: "Psychology",
    description:
      "Human behaviour, motivation and decision-making. Every system eventually meets a person.",
  },
  {
    id: "philosophy",
    name: "Philosophy",
    shortLabel: "Philosophy",
    description:
      "Questions about how to live, think and choose well. The pursuit of clarity over certainty.",
  },
];

export const interestLinks = [
  ["technology", "artificial-intelligence"],
  ["artificial-intelligence", "cybersecurity"],
  ["cybersecurity", "technology"],
  ["technology", "systems-thinking"],
  ["systems-thinking", "finance"],
  ["finance", "entrepreneurship"],
  ["entrepreneurship", "psychology"],
  ["psychology", "philosophy"],
  ["philosophy", "artificial-intelligence"],
  ["systems-thinking", "philosophy"],
  ["entrepreneurship", "technology"],
  ["artificial-intelligence", "psychology"],
  ["cybersecurity", "systems-thinking"],
] as const;

export function connectionsFor(id: string) {
  return interestLinks.flatMap(([left, right]) => {
    if (left === id) return [right];
    if (right === id) return [left];
    return [];
  });
}

export const returningInterests = [
  "Artificial intelligence and autonomous agents",
  "Cybersecurity and ethical security research",
  "Linux, hardware and emerging technologies",
  "Entrepreneurship and independent products",
  "Systems thinking and automation",
  "Philosophy, psychology and human behaviour",
  "Investing and long-term wealth creation",
  "Personal development and continuous learning",
] as const;

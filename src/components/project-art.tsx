import type { Project } from "@/content/projects";

export function ProjectCanvas({ project }: { project: Project }) {
  return (
    <>
      <BlueprintGrid id={project.id} />
      <ProjectArt project={project} />
    </>
  );
}

function BlueprintGrid({ id }: { id: string }) {
  const patternId = `lab-grid-${id}`;
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0 H0 V16" fill="none" stroke="var(--grid)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

function ProjectArt({ project }: { project: Project }) {
  if (project.id === "PRJ-A") return <AegisArt />;
  if (project.id === "PRJ-B") return <CatArt />;
  return <AiArt />;
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}

function hexagon(cx: number, cy: number, radius: number) {
  return Array.from({ length: 6 }, (_, index) => {
    const angle = (Math.PI / 180) * (60 * index - 30);
    return `${round(cx + radius * Math.cos(angle))},${round(cy + radius * Math.sin(angle))}`;
  }).join(" ");
}

function AegisArt() {
  return (
    <svg viewBox="0 0 280 180" className="relative h-full w-full" aria-hidden="true">
      <polygon points={hexagon(140, 78, 58)} fill="none" stroke="currentColor" strokeWidth="1" />
      <polygon points={hexagon(140, 78, 36)} fill="none" stroke="var(--blue)" strokeWidth="1" />
      <circle cx="140" cy="70" r="8" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M132 76 h16 l-3 16 h-10 z" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <line x1="48" y1="154" x2="110" y2="154" stroke="currentColor" strokeWidth="1" />
      <line x1="170" y1="154" x2="232" y2="154" stroke="currentColor" strokeWidth="1" />
      <line x1="48" y1="148" x2="56" y2="160" stroke="currentColor" strokeWidth="1" />
      <line x1="232" y1="148" x2="224" y2="160" stroke="currentColor" strokeWidth="1" />
      <text
        x="140"
        y="158"
        textAnchor="middle"
        fill="currentColor"
        fontSize="9"
        fontFamily="var(--font-mono)"
      >
        PRJ-A
      </text>
    </svg>
  );
}

function CatArt() {
  const ticks = Array.from({ length: 25 }, (_, index) => {
    const angle = (index / 25) * Math.PI * 2 - Math.PI / 2;
    return {
      x1: round(140 + Math.cos(angle) * 46),
      y1: round(96 + Math.sin(angle) * 46),
      x2: round(140 + Math.cos(angle) * 54),
      y2: round(96 + Math.sin(angle) * 54),
    };
  });
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg viewBox="0 0 280 180" className="relative h-full w-full" aria-hidden="true">
      <polygon points="112,62 126,40 140,64" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <polygon points="140,64 154,40 168,62" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="140" cy="96" r={radius} fill="none" stroke="currentColor" strokeWidth="1" />
      <circle
        cx="140"
        cy="96"
        r={radius}
        fill="none"
        stroke="var(--blue)"
        strokeWidth="2"
        strokeDasharray={`${round(circumference * 0.42)} ${round(circumference)}`}
        transform="rotate(-90 140 96)"
      />
      {ticks.map((tick) => (
        <line
          key={`${tick.x1}-${tick.y1}`}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
      <path d="M128 96 h8 M144 96 h8" stroke="currentColor" strokeWidth="1.25" />
      <path d="M132 108 q8 6 16 0" fill="none" stroke="var(--blue)" strokeWidth="1.25" />
    </svg>
  );
}

const aiNodes = [
  { label: "plan", x: 140, y: 28 },
  { label: "act", x: 228, y: 68 },
  { label: "review", x: 198, y: 142 },
  { label: "learn", x: 82, y: 142 },
  { label: "recall", x: 52, y: 68 },
];

function AiArt() {
  return (
    <svg viewBox="0 0 280 180" className="relative h-full w-full" aria-hidden="true">
      {aiNodes.map((node) => (
        <line
          key={node.label}
          className="ai-link"
          x1="140"
          y1="90"
          x2={node.x}
          y2={node.y}
          stroke="var(--blue)"
          strokeWidth="1"
        />
      ))}
      <polygon
        points="140,68 162,90 140,112 118,90"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {aiNodes.map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="3" fill="var(--blue)" />
          <text
            x={node.x}
            y={node.y - 8}
            textAnchor="middle"
            fill="currentColor"
            fontSize="9"
            fontFamily="var(--font-mono)"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

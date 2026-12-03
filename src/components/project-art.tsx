import type { Project } from "@/content/projects";

const artId = {
  "PRJ-A": "aegis",
  "PRJ-B": "cat",
  "PRJ-C": "agents",
} as const;

export function ProjectCanvas({ project }: { project: Project }) {
  const id = artId[project.id];
  const patternId = `lab-grid-${id}`;
  const hex = (radius: number, cx = 160, cy = 110) =>
    Array.from({ length: 6 }, (_, index) => {
      const angle = (Math.PI / 3) * index - Math.PI / 2;
      return `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`;
    }).join(" ");

  return (
    <svg viewBox="0 0 320 220" className="labart" aria-hidden="true">
      <defs>
        <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" className="gridln" />
        </pattern>
      </defs>
      <rect width="320" height="220" fill={`url(#${patternId})`} />
      {id === "aegis" ? (
        <>
          <polygon points={hex(86)} className="ln dash spin-slow" />
          <polygon points={hex(64)} className="ln" />
          <polygon points={hex(42)} className="ln blue" />
          <polygon points={hex(22)} className="fillb" />
          <circle cx="160" cy="105" r="6" className="hole" />
          <path d="M157 108h6l2 12h-10z" className="hole" />
          <path d="M246 110H290M246 104v12" className="ln" />
          <text x="252" y="100" className="lbl">
            r 86
          </text>
          <text x="18" y="24" className="lbl">
            layer 04 · resilience
          </text>
          <text x="18" y="38" className="lbl">
            layer 01 · kernel
          </text>
        </>
      ) : null}
      {id === "cat" ? <CatArt /> : null}
      {id === "agents" ? <AgentsArt /> : null}
    </svg>
  );
}

function CatArt() {
  const ticks = Array.from({ length: 25 }, (_, index) => {
    const angle = (index / 25) * Math.PI * 2 - Math.PI / 2;
    const inner = index % 5 ? 54 : 50;
    const x1 = (160 + 58 * Math.cos(angle)).toFixed(1);
    const y1 = (120 + 58 * Math.sin(angle)).toFixed(1);
    const x2 = (160 + inner * Math.cos(angle)).toFixed(1);
    const y2 = (120 + inner * Math.sin(angle)).toFixed(1);
    return `M${x1} ${y1}L${x2} ${y2}`;
  });

  return (
    <>
      <path d="M118 74L126 30L150 58Z M202 74L194 30L170 58Z" className="ln blue" />
      <circle cx="160" cy="120" r="66" className="ln" />
      {ticks.map((d) => (
        <path key={d} d={d} className="ln" />
      ))}
      <circle cx="160" cy="120" r="66" className="arc" pathLength="100" />
      <path d="M144 116q4 4 8 0M168 116q4 4 8 0" className="ln" />
      <text x="160" y="146" className="lbl mid">
        25:00
      </text>
      <text x="18" y="24" className="lbl">
        focus · 25 min
      </text>
      <text x="18" y="38" className="lbl">
        break · 05 min
      </text>
    </>
  );
}

const agentNodes = [
  [80, 60, "plan"],
  [240, 60, "act"],
  [262, 150, "review"],
  [160, 190, "learn"],
  [58, 150, "recall"],
] as const;

function AgentsArt() {
  return (
    <>
      {agentNodes.map(([x, y, label]) => (
        <g key={label}>
          <path d={`M160 110L${x} ${y}`} className="ln dash flow" />
          <rect x={x - 7} y={y - 7} width="14" height="14" className="node" />
          <text x={x} y={y - 14} className="lbl mid">
            {label}
          </text>
        </g>
      ))}
      <path d="M80 60Q160 20 240 60M262 150Q220 200 160 190M58 150Q40 100 80 60" className="ln" />
      <path d="M160 88L182 110L160 132L138 110Z" className="fillb" />
      <circle cx="160" cy="110" r="34" className="ln blue dash spin-slow" />
      <text x="18" y="24" className="lbl">
        loop · human in review
      </text>
    </>
  );
}

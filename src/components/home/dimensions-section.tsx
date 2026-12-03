import Link from "next/link";

const cells = [
  {
    href: "/work",
    title: "I build.",
    text: "Technology, products and infrastructure that solve meaningful problems.",
    cta: "See the work",
    pad: "px-4 pt-6 pb-8 sm:px-6 sm:pt-10 sm:pb-14",
    art: <Slabs />,
  },
  {
    href: "/lab",
    title: "I explore.",
    text: "Artificial intelligence, cybersecurity and emerging technologies.",
    cta: "Enter the lab",
    pad: "px-4 pt-10 pb-8 sm:px-8 sm:pt-20 sm:pb-12",
    art: <Rings />,
  },
  {
    href: "/about",
    title: "I think.",
    text: "Philosophy, human nature, strategy and the pursuit of clarity.",
    cta: "Read about me",
    pad: "px-4 pt-8 pb-10 sm:px-10 sm:pt-14 sm:pb-16",
    art: <Squares />,
  },
  {
    href: "/notes",
    title: "I write.",
    text: "Observations, lessons and ideas from an unfinished journey.",
    cta: "Browse field notes",
    pad: "px-4 pt-12 pb-8 sm:px-7 sm:pt-24 sm:pb-10",
    art: <Writing />,
  },
] as const;

export function DimensionsSection() {
  return (
    <section aria-labelledby="dimensions-title">
      <h1
        id="dimensions-title"
        className="max-w-3xl font-display text-4xl leading-none tracking-tight text-balance sm:text-6xl"
      >
        More than a job title.
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
        Four ways I spend my attention. Work is one of them; it is not the whole
        picture.
      </p>
      <div className="dim-grid mt-12">
        {cells.map((cell) => (
          <Link key={cell.href} href={cell.href} className={`dim-cell ${cell.pad}`}>
            <div className="mb-8 h-28 w-28">{cell.art}</div>
            <span className="font-display text-3xl tracking-tight">{cell.title}</span>
            <span className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{cell.text}</span>
            <span className="meta mt-4 text-blue">{cell.cta}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Slabs() {
  return (
    <svg viewBox="0 0 120 120" className="dim-slabs h-full w-full" aria-hidden="true">
      <polygon className="slab slab-a" points="60,22 96,40 60,58 24,40" />
      <polygon className="slab slab-b" points="60,42 96,60 60,78 24,60" />
      <polygon className="slab slab-c" points="60,62 96,80 60,98 24,80" />
    </svg>
  );
}

function Rings() {
  return (
    <svg viewBox="0 0 120 120" className="dim-rings h-full w-full" aria-hidden="true">
      <circle cx="60" cy="60" r="16" />
      <circle cx="60" cy="60" r="30" />
      <circle cx="60" cy="60" r="46" />
      <g className="sweep">
        <line x1="60" y1="60" x2="60" y2="14" />
      </g>
      <g className="probe">
        <circle cx="60" cy="14" r="3.5" />
      </g>
    </svg>
  );
}

function Squares() {
  return (
    <svg viewBox="0 0 120 120" className="dim-squares h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => (
        <rect
          key={index}
          className="sq"
          x={28 + index * 5}
          y={28 + index * 5}
          width={64 - index * 10}
          height={64 - index * 10}
          style={{ ["--sq" as string]: `${index * 8}deg` }}
        />
      ))}
    </svg>
  );
}

function Writing() {
  return (
    <svg viewBox="0 0 120 120" className="dim-write h-full w-full" aria-hidden="true">
      <line x1="14" y1="34" x2="106" y2="34" />
      <line x1="14" y1="54" x2="106" y2="54" />
      <line x1="14" y1="74" x2="106" y2="74" />
      <line x1="14" y1="94" x2="106" y2="94" />
      <path
        className="ink"
        pathLength={1}
        d="M16 78 C 28 52, 34 96, 50 70 S 72 42, 86 66 S 102 90, 108 58"
      />
    </svg>
  );
}

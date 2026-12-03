import Link from "next/link";
import { Icon } from "@/components/icon";
import { SectionHead } from "@/components/home/section-head";

const cells = [
  {
    id: "build",
    href: "/work",
    title: "I build.",
    text: "Technology, products and infrastructure that solve meaningful problems.",
    cta: "See the work",
  },
  {
    id: "explore",
    href: "/lab",
    title: "I explore.",
    text: "Artificial intelligence, cybersecurity and emerging technologies.",
    cta: "Enter the lab",
  },
  {
    id: "think",
    href: "/about",
    title: "I think.",
    text: "Philosophy, human nature, strategy and the pursuit of clarity.",
    cta: "Read about me",
  },
  {
    id: "write",
    href: "/notes",
    title: "I write.",
    text: "Observations, lessons and ideas from an unfinished journey.",
    cta: "Browse field notes",
  },
] as const;

export function DimensionsSection() {
  return (
    <section className="home-band" aria-labelledby="dim-title">
      <div className="site-wrap">
        <SectionHead
          id="dim-title"
          label="Dimensions of curiosity"
          title="More than a job title."
          intro="Four ways I spend my attention. Work is one of them; it is not the whole picture."
        />
        <div className="dims">
          {cells.map((cell) => (
            <Link key={cell.id} href={cell.href} className={`dim dim-${cell.id}`}>
              <DimArt id={cell.id} />
              <span className="meta">{cell.id}</span>
              <h3 className="dim-title">{cell.title}</h3>
              <p>{cell.text}</p>
              <span className="dim-more">
                {cell.cta} <Icon name="arrow" size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function slab(y: number) {
  return (
    <>
      <path d={`M40 ${60 + y}L80 ${80 + y}V${92 + y}L40 ${72 + y}Z`} className="f2" />
      <path d={`M80 ${80 + y}L120 ${60 + y}V${72 + y}L80 ${92 + y}Z`} className="f3" />
      <path d={`M80 ${40 + y}L120 ${60 + y}L80 ${80 + y}L40 ${60 + y}Z`} className="f1" />
    </>
  );
}

function DimArt({ id }: { id: (typeof cells)[number]["id"] }) {
  const common = { viewBox: "0 0 160 160", className: "dimart", "aria-hidden": true as const };
  if (id === "build") {
    return (
      <svg {...common}>
        <path d="M40 40V140M120 40V140" className="guide" />
        <g className="s3">{slab(48)}</g>
        <g className="s2">{slab(24)}</g>
        <g className="s1 hot">{slab(0)}</g>
      </svg>
    );
  }
  if (id === "explore") {
    return (
      <svg {...common}>
        <path d="M80 10V150M10 80H150" className="guide" />
        <circle cx="80" cy="80" r="62" className="ln dash spin-slow" />
        <circle cx="80" cy="80" r="42" className="ln" />
        <circle cx="80" cy="80" r="22" className="ln" />
        <path d="M80 80L138 58" className="ln blue sweep" />
        <g className="orbit">
          <circle cx="122" cy="80" r="5" className="dot" />
        </g>
        <circle cx="80" cy="80" r="4" className="dot" />
      </svg>
    );
  }
  if (id === "think") {
    return (
      <svg {...common}>
        {[100, 80, 60, 40, 20].map((size, index) => (
          <rect
            key={size}
            x={80 - size / 2}
            y={80 - size / 2}
            width={size}
            height={size}
            className={`ln sq${index === 2 ? " blue" : ""}`}
            style={{ ["--r" as string]: `${index * 9}deg`, ["--h" as string]: `${index * 22 + 45}deg` }}
          />
        ))}
        <circle cx="80" cy="80" r="3" className="dot" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      {[48, 68, 88, 108, 128].map((y) => (
        <path key={y} d={`M24 ${y}H136`} className="guide" />
      ))}
      <path
        d="M24 66c10-22 20 18 30 0s20-22 30 0 18 18 26 4 14-14 26-6M24 106c14-14 22 8 34-2s18-8 26 0"
        pathLength="1"
        className="ln blue pen"
      />
      <path d="M126 52l10-8 4 4-8 10z" className="f1 hot" />
    </svg>
  );
}

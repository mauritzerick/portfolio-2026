function slab(y: number) {
  return (
    <>
      <path d={`M40 ${60 + y}L80 ${80 + y}V${92 + y}L40 ${72 + y}Z`} className="f2" />
      <path d={`M80 ${80 + y}L120 ${60 + y}V${72 + y}L80 ${92 + y}Z`} className="f3" />
      <path d={`M80 ${40 + y}L120 ${60 + y}L80 ${80 + y}L40 ${60 + y}Z`} className="f1" />
    </>
  );
}

export function WorkArt() {
  return (
    <svg viewBox="0 0 160 160" className="dimart" aria-hidden="true">
      <path d="M40 40V140M120 40V140" className="guide" />
      <g className="s3">{slab(48)}</g>
      <g className="s2">{slab(24)}</g>
      <g className="s1 hot">{slab(0)}</g>
    </svg>
  );
}

export function LabArt() {
  return (
    <svg viewBox="0 0 360 220" className="h-44 w-full" aria-hidden="true">
      <polygon points="78,118 104,73 130,118" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <polygon points="90,118 104,94 118,118" fill="none" stroke="var(--blue)" strokeWidth="1.25" />
      <circle cx="180" cy="100" r="28" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="180" cy="100" r="14" fill="none" stroke="var(--blue)" strokeWidth="1.25" />
      <circle cx="180" cy="72" r="3" fill="var(--blue)" />
      <polygon points="256,78 282,104 256,130 230,104" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <line x1="256" y1="78" x2="308" y2="58" stroke="var(--blue)" strokeWidth="1" strokeDasharray="4 5" />
      <circle cx="308" cy="58" r="3" fill="var(--blue)" />
      <line x1="36" y1="168" x2="324" y2="168" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function NotesArt() {
  return (
    <svg viewBox="0 0 360 220" className="h-44 w-full" aria-hidden="true">
      <line x1="48" y1="58" x2="312" y2="58" stroke="currentColor" strokeWidth="1" />
      <line x1="48" y1="90" x2="312" y2="90" stroke="currentColor" strokeWidth="1" />
      <line x1="48" y1="122" x2="312" y2="122" stroke="currentColor" strokeWidth="1" />
      <line x1="48" y1="154" x2="312" y2="154" stroke="currentColor" strokeWidth="1" />
      <path
        d="M58 138 C 92 78, 112 150, 150 108 S 210 62, 236 112 S 286 168, 314 92"
        fill="none"
        stroke="var(--blue)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AboutArt() {
  return (
    <svg viewBox="0 0 360 220" className="h-44 w-full" aria-hidden="true">
      <circle cx="180" cy="108" r="62" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <ellipse
        cx="180"
        cy="108"
        rx="86"
        ry="28"
        fill="none"
        stroke="var(--blue)"
        strokeWidth="1.25"
        transform="rotate(-24 180 108)"
      />
      <line x1="180" y1="28" x2="180" y2="188" stroke="currentColor" strokeWidth="1" />
      <line x1="100" y1="108" x2="260" y2="108" stroke="currentColor" strokeWidth="1" />
      <circle cx="180" cy="108" r="4" fill="var(--blue)" />
    </svg>
  );
}

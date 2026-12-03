export function WorkArt() {
  return (
    <svg viewBox="0 0 360 220" className="h-44 w-full" aria-hidden="true">
      <rect x="28" y="62" width="92" height="58" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <rect x="240" y="62" width="92" height="58" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M120 91 H168" fill="none" stroke="var(--blue)" strokeWidth="1.25" />
      <path d="M192 91 H240" fill="none" stroke="var(--blue)" strokeWidth="1.25" />
      <circle cx="180" cy="91" r="14" fill="none" stroke="var(--blue)" strokeWidth="1.25" />
      <circle cx="180" cy="91" r="3" fill="var(--blue)" />
      <line x1="28" y1="156" x2="332" y2="156" stroke="currentColor" strokeWidth="1" />
      <line x1="28" y1="148" x2="28" y2="164" stroke="currentColor" strokeWidth="1" />
      <line x1="332" y1="148" x2="332" y2="164" stroke="currentColor" strokeWidth="1" />
      <text x="74" y="48" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="var(--font-mono)">
        BEFORE
      </text>
      <text x="286" y="48" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="var(--font-mono)">
        NOW
      </text>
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

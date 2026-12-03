export function BrandMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 32 32" className="mark" aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <ellipse
        cx="16"
        cy="16"
        rx="13"
        ry="5"
        fill="none"
        stroke="var(--blue)"
        strokeWidth="1.4"
        transform="rotate(-28 16 16)"
      />
      <circle cx="16" cy="16" r="2.6" fill="var(--blue)" />
    </svg>
  );
}

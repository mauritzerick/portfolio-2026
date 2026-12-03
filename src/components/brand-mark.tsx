type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width="40"
      height="40"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="22"
        ry="8"
        fill="none"
        stroke="var(--blue)"
        strokeWidth="1"
        transform="rotate(-28 32 32)"
      />
      <circle cx="32" cy="32" r="3.5" fill="var(--blue)" />
    </svg>
  );
}

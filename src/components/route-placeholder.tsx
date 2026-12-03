type RoutePlaceholderProps = {
  label: string;
  title: string;
};

export function RoutePlaceholder({ label, title }: RoutePlaceholderProps) {
  return (
    <article>
      <p className="meta">{label}</p>
      <h1 className="mt-4 font-display text-4xl leading-none tracking-tight text-balance sm:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
        Placeholder. This route is in place. Sections come later.
      </p>
    </article>
  );
}

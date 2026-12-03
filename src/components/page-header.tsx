import type { ReactNode } from "react";

export function PageHeader({
  label,
  title,
  intro,
  art,
}: {
  label: string;
  title: string;
  intro: string;
  art: ReactNode;
}) {
  return (
    <header className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:gap-16">
      <div className="flex flex-col justify-end">
        <p className="meta">{label}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-none tracking-tight text-balance sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{intro}</p>
      </div>
      <div className="relative min-h-56 overflow-hidden border border-line bg-background">
        <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
        <div className="relative flex h-full min-h-56 items-center justify-center p-6">
          {art}
        </div>
      </div>
    </header>
  );
}

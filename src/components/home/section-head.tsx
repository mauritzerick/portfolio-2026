import type { ReactNode } from "react";

export function SectionHead({
  id,
  label,
  title,
  intro,
  action,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  action?: ReactNode;
}) {
  return (
    <header className="home-sechead">
      <span className="meta">{label}</span>
      <h2 id={id} className="home-h2">
        {title}
      </h2>
      {intro ? <p className="home-intro">{intro}</p> : null}
      {action}
    </header>
  );
}

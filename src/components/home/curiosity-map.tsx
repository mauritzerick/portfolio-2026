"use client";

import { useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { SectionHead } from "@/components/home/section-head";
import { connectionsFor, interestLinks, interests } from "@/content/interests";

const CENTER = {
  id: "me",
  label: "Mauritz",
  description:
    "Where everything connects. Select any discipline to see how it links to the others.",
};

function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia("(max-width: 900px)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function useCompact() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(max-width: 900px)").matches,
    () => false,
  );
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}

export function CuriosityMap() {
  const compact = useCompact();
  const view = compact
    ? { w: 400, h: 460, cx: 200, cy: 230, rx: 136, ry: 170 }
    : { w: 820, h: 500, cx: 410, cy: 250, rx: 270, ry: 185 };
  const positions = new Map<string, { x: number; y: number; c: number; s: number }>([
    ["me", { x: view.cx, y: view.cy, c: 0, s: 0 }],
  ]);
  interests.forEach((interest, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI) / 4;
    positions.set(interest.id, {
      x: round(view.cx + view.rx * Math.cos(angle)),
      y: round(view.cy + view.ry * Math.sin(angle)),
      c: Math.cos(angle),
      s: Math.sin(angle),
    });
  });

  const [hover, setHover] = useState<string | null>(null);
  const [selected, setSelected] = useState("me");
  const active = hover ?? selected;
  const activeInterest = interests.find((item) => item.id === active);
  const node = active === "me" || !activeInterest
    ? CENTER
    : { id: activeInterest.id, label: activeInterest.name, description: activeInterest.description };
  const linked = active === "me" ? interests.map((item) => item.id) : ["me", ...connectionsFor(active)];
  const chips = linked.filter((id) => id !== "me");

  const pointProps = (id: string, label: string) => ({
    tabIndex: 0,
    role: "button" as const,
    "aria-pressed": selected === id,
    "aria-label": label,
    onMouseEnter: () => setHover(id),
    onMouseLeave: () => setHover(null),
    onFocus: () => setHover(id),
    onBlur: () => setHover(null),
    onClick: () => setSelected(id),
    onKeyDown: (event: KeyboardEvent<SVGGElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setSelected(id);
      }
    },
  });

  return (
    <section id="map" className="home-band" aria-labelledby="map-title">
      <div className="site-wrap">
        <SectionHead
          id="map-title"
          label="Curiosity map"
          title="How the disciplines connect."
          intro="Select a node to see what it means to me and where it leads. Dashed lines are the connections I keep finding between fields."
        />
        <div className="mapgrid">
          <div className="mapbox">
            <svg viewBox={`0 0 ${view.w} ${view.h}`} className="map" role="group" aria-label="Constellation of interests">
              <ellipse cx={view.cx} cy={view.cy} rx={view.rx} ry={view.ry} className="orbitln" />
              <ellipse cx={view.cx} cy={view.cy} rx={view.rx * 0.5} ry={view.ry * 0.5} className="orbitln" />
              {interestLinks.map(([a, b]) => {
                const from = positions.get(a);
                const to = positions.get(b);
                if (!from || !to) return null;
                const on = active === a || active === b;
                return (
                  <path
                    key={`${a}-${b}`}
                    d={`M${from.x} ${from.y}L${to.x} ${to.y}`}
                    className={`edge cross${on ? " on" : ""}`}
                  />
                );
              })}
              {interests.map((interest) => {
                const point = positions.get(interest.id);
                if (!point) return null;
                const on = active === "me" || active === interest.id;
                return (
                  <path
                    key={interest.id}
                    d={`M${view.cx} ${view.cy}L${point.x} ${point.y}`}
                    className={`edge${on ? " on" : ""}`}
                  />
                );
              })}
              <g className={`mnode center${active === "me" ? " on" : ""}`} {...pointProps("me", "Mauritz, centre")}>
                <circle cx={view.cx} cy={view.cy} r="34" className="halo" />
                <circle cx={view.cx} cy={view.cy} r="22" className="core" />
                <text x={view.cx} y={view.cy + (compact ? 46 : 40)} className="mlabel strong" textAnchor="middle">
                  Mauritz
                </text>
              </g>
              {interests.map((interest) => {
                const point = positions.get(interest.id);
                if (!point) return null;
                const on = active === interest.id;
                const near = linked.includes(interest.id);
                let anchor: "middle" | "start" | "end" = "middle";
                let x = point.x;
                let y = point.y + 5;
                if (compact) {
                  y = point.y + (point.s < -0.5 ? -18 : 26);
                } else if (point.c > 0.3) {
                  anchor = "start";
                  x = point.x + 18;
                } else if (point.c < -0.3) {
                  anchor = "end";
                  x = point.x - 18;
                } else {
                  y = point.y + (point.s < 0 ? -20 : 30);
                }
                return (
                  <g
                    key={interest.id}
                    className={`mnode${on ? " on" : ""}${near ? " near" : ""}`}
                    {...pointProps(interest.id, interest.name)}
                  >
                    <circle cx={point.x} cy={point.y} r="22" className="hit" />
                    <circle cx={point.x} cy={point.y} r={on ? 9 : 6.5} className="pt" />
                    <circle cx={point.x} cy={point.y} r="14" className="ring" />
                    <text x={x} y={y} textAnchor={anchor} className="mlabel">
                      {interest.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <aside className="mappanel" aria-live="polite">
            <span className="meta">{active === "me" ? "Centre" : "Discipline"}</span>
            <h3 className="map-name">{node.label}</h3>
            <p>{node.description}</p>
            <span className="meta map-connects">Connects to</span>
            <div className="chips">
              {chips.map((id) => {
                const interest = interests.find((item) => item.id === id);
                if (!interest) return null;
                return (
                  <button key={id} type="button" className="chip" onClick={() => setSelected(id)}>
                    {interest.name}
                  </button>
                );
              })}
            </div>
            {active !== "me" ? (
              <button type="button" className="home-textlink map-back" onClick={() => setSelected("me")}>
                Back to centre
              </button>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}

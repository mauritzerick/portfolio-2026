"use client";

import { useSyncExternalStore, useState } from "react";
import {
  connectionsFor,
  interestLinks,
  interests,
  type Interest,
} from "@/content/interests";

function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia("(max-width: 619px)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function useTallMap() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(max-width: 619px)").matches,
    () => false,
  );
}

function layoutFor(tall: boolean) {
  const width = tall ? 340 : 720;
  const height = tall ? 640 : 460;
  const cx = width / 2;
  const cy = height / 2;
  const rx = tall ? 112 : 240;
  const ry = tall ? 220 : 150;
  const nodes = interests.map((interest, index) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / interests.length;
    const round = (value: number) => Math.round(value * 100) / 100;
    return {
      interest,
      x: round(cx + Math.cos(angle) * rx),
      y: round(cy + Math.sin(angle) * ry),
    };
  });
  return { width, height, cx, cy, nodes };
}

export function CuriosityMap() {
  const tall = useTallMap();
  const layout = layoutFor(tall);
  const [selected, setSelected] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const active = hover ?? selected;
  const activeInterest = interests.find((item) => item.id === active) ?? null;
  const byId = new Map(interests.map((item) => [item.id, item]));

  return (
    <section id="map" className="mt-24 scroll-mt-20" aria-labelledby="map-title">
      <h2
        id="map-title"
        className="font-display text-4xl leading-none tracking-tight sm:text-5xl"
      >
        How the disciplines connect.
      </h2>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
        Select a node to see what it means to me and where it leads. Dashed lines
        are the connections I keep finding between fields.
      </p>
      <div className="mt-10 flex flex-col gap-8 min-[620px]:flex-row min-[620px]:items-center">
        <div
          className="relative w-full min-[620px]:flex-1"
          style={{ aspectRatio: `${layout.width} / ${layout.height}` }}
        >
          <svg
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {layout.nodes.map((node) => {
              const hot = active === null || active === node.interest.id;
              return (
                <line
                  key={node.interest.id}
                  x1={layout.cx}
                  y1={layout.cy}
                  x2={node.x}
                  y2={node.y}
                  stroke={hot && active ? "var(--blue)" : "currentColor"}
                  strokeOpacity={hot ? 0.85 : 0.18}
                  strokeWidth="1"
                />
              );
            })}
            {interestLinks.map(([left, right]) => {
              const a = layout.nodes.find((node) => node.interest.id === left);
              const b = layout.nodes.find((node) => node.interest.id === right);
              if (!a || !b) return null;
              const hot = active === left || active === right;
              return (
                <line
                  key={`${left}-${right}`}
                  className="map-link"
                  data-state={active === null ? "rest" : hot ? "hot" : "dim"}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                />
              );
            })}
          </svg>
          <p
            className="pointer-events-none absolute bg-background px-1.5 font-display text-sm tracking-tight"
            style={{
              left: `${(layout.cx / layout.width) * 100}%`,
              top: `${(layout.cy / layout.height) * 100}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            Mauritz
          </p>
          {layout.nodes.map((node) => (
            <button
              key={node.interest.id}
              type="button"
              className="map-node"
              style={{
                left: `${(node.x / layout.width) * 100}%`,
                top: `${(node.y / layout.height) * 100}%`,
              }}
              aria-pressed={selected === node.interest.id}
              onMouseEnter={() => setHover(node.interest.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(node.interest.id)}
              onBlur={() => setHover(null)}
              onClick={() => setSelected(node.interest.id)}
            >
              <span className="map-node-dot" data-on={active === node.interest.id ? "true" : "false"} />
              <span>{tall ? node.interest.shortLabel : node.interest.name}</span>
            </button>
          ))}
        </div>
        <MapPanel
          interest={activeInterest}
          byId={byId}
          onSelect={(id) => {
            setHover(null);
            setSelected(id);
          }}
        />
      </div>
    </section>
  );
}

function MapPanel({
  interest,
  byId,
  onSelect,
}: {
  interest: Interest | null;
  byId: Map<string, Interest>;
  onSelect: (id: string) => void;
}) {
  return (
    <aside className="w-full border border-line p-5 min-[620px]:w-72 min-[620px]:shrink-0">
      {interest ? (
        <>
          <h3 className="font-display text-2xl tracking-tight">{interest.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{interest.description}</p>
          <p className="meta mt-6">Connects to</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {connectionsFor(interest.id).map((id) => {
              const linked = byId.get(id);
              if (!linked) return null;
              return (
                <li key={id}>
                  <button
                    type="button"
                    className="inline-flex min-h-11 items-center border border-line px-3 text-sm"
                    onClick={() => onSelect(id)}
                  >
                    {linked.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <p className="text-sm leading-relaxed text-muted">
          Select a field on the map.
        </p>
      )}
    </aside>
  );
}

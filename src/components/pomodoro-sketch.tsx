"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_MS = 25 * 60 * 1000;

type Mood = "asleep" | "waiting" | "focused" | "proud";

function formatTime(ms: number) {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function CatFace({ mood }: { mood: Mood }) {
  return (
    <g aria-hidden="true">
      {mood === "asleep" ? (
        <>
          <path d="M68 78 q6 5 12 0" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M100 78 q6 5 12 0" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M118 62 h8 l-3 4 h6" fill="none" stroke="var(--blue)" strokeWidth="1.25" />
        </>
      ) : null}
      {mood === "waiting" ? (
        <>
          <circle cx="74" cy="76" r="2.2" fill="currentColor" />
          <circle cx="106" cy="76" r="2.2" fill="currentColor" />
          <path d="M82 92 h16" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </>
      ) : null}
      {mood === "focused" ? (
        <>
          <path d="M66 76 h14" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M100 76 h14" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M84 92 h12" fill="none" stroke="var(--blue)" strokeWidth="1.25" />
        </>
      ) : null}
      {mood === "proud" ? (
        <>
          <path d="M66 78 q6 -6 12 0" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M102 78 q6 -6 12 0" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M78 90 q12 10 24 0" fill="none" stroke="var(--blue)" strokeWidth="1.25" />
        </>
      ) : null}
    </g>
  );
}

export function PomodoroSketch() {
  const [remaining, setRemaining] = useState(TOTAL_MS);
  const [running, setRunning] = useState(false);
  const [fast, setFast] = useState(false);
  const remainingRef = useRef(TOTAL_MS);

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      const next = Math.max(0, remainingRef.current - delta * (fast ? 60 : 1));
      remainingRef.current = next;
      setRemaining(next);
      if (next === 0) setRunning(false);
    }, 100);
    return () => window.clearInterval(id);
  }, [running, fast]);

  const mood: Mood =
    remaining <= 0 ? "proud" : running ? "focused" : remaining < TOTAL_MS ? "waiting" : "asleep";
  const elapsed = 1 - remaining / TOTAL_MS;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const ticks = Array.from({ length: 25 }, (_, index) => {
    const angle = (index / 25) * Math.PI * 2 - Math.PI / 2;
    const round = (value: number) => Math.round(value * 100) / 100;
    return {
      x1: round(90 + Math.cos(angle) * 62),
      y1: round(96 + Math.sin(angle) * 62),
      x2: round(90 + Math.cos(angle) * 70),
      y2: round(96 + Math.sin(angle) * 70),
      done: index / 25 < elapsed,
    };
  });

  return (
    <div className="border border-line p-4">
      <p className="meta">Timer sketch</p>
      <div className="mt-4 flex flex-col items-center gap-4">
        <svg viewBox="0 0 180 180" className="h-44 w-44" role="img" aria-label={`Cat is ${mood}`}>
          <polygon points="62,58 76,36 90,60" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <polygon points="90,60 104,36 118,58" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="90" cy="96" r={radius} fill="none" stroke="currentColor" strokeWidth="1" />
          <circle
            cx="90"
            cy="96"
            r={radius}
            fill="none"
            stroke="var(--blue)"
            strokeWidth="2"
            strokeDasharray={`${Math.round(circumference * elapsed * 100) / 100} ${Math.round(circumference * 100) / 100}`}
            transform="rotate(-90 90 96)"
          />
          {ticks.map((tick) => (
            <line
              key={`${tick.x1}-${tick.y1}`}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={tick.done ? "var(--blue)" : "currentColor"}
              strokeWidth="1.25"
            />
          ))}
          <CatFace mood={mood} />
        </svg>
        <p className="font-mono text-2xl tabular-nums">{formatTime(remaining)}</p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            className="meta inline-flex min-h-11 items-center border border-line px-3"
            disabled={running}
            onClick={() => {
              if (remainingRef.current <= 0) {
                remainingRef.current = TOTAL_MS;
                setRemaining(TOTAL_MS);
              }
              setRunning(true);
            }}
          >
            Start
          </button>
          <button
            type="button"
            className="meta inline-flex min-h-11 items-center border border-line px-3"
            disabled={!running}
            onClick={() => setRunning(false)}
          >
            Pause
          </button>
          <button
            type="button"
            className="meta inline-flex min-h-11 items-center border border-line px-3"
            onClick={() => {
              remainingRef.current = TOTAL_MS;
              setRunning(false);
              setRemaining(TOTAL_MS);
            }}
          >
            Reset
          </button>
          <button
            type="button"
            className="meta inline-flex min-h-11 items-center border border-line px-3"
            aria-pressed={fast}
            onClick={() => setFast((value) => !value)}
          >
            Fast preview
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useSyncExternalStore } from "react";

type MelbourneClockProps = {
  withDay?: boolean;
  className?: string;
};

let current = 0;

function subscribe(onStoreChange: () => void) {
  const id = window.setInterval(() => {
    current = Date.now();
    onStoreChange();
  }, 1000);
  return () => window.clearInterval(id);
}

function getSnapshot() {
  if (current === 0) current = Date.now();
  return current;
}

function getServerSnapshot() {
  return 0;
}

function part(
  parts: Intl.DateTimeFormatPart[],
  type: Intl.DateTimeFormatPartTypes,
) {
  return parts.find((item) => item.type === type)?.value ?? "";
}

function melbourneParts(date: Date) {
  return new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Melbourne",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
}

function zoneLabel(date: Date, parts: Intl.DateTimeFormatPart[]) {
  const named = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Melbourne",
    timeZoneName: "short",
  })
    .formatToParts(date)
    .find((item) => item.type === "timeZoneName")?.value;

  if (named === "AEDT" || named === "AEST") return named;

  const asUtc = Date.UTC(
    Number(part(parts, "year")),
    Number(part(parts, "month")) - 1,
    Number(part(parts, "day")),
    Number(part(parts, "hour")),
    Number(part(parts, "minute")),
    Number(part(parts, "second")),
  );
  const offset = Math.round((asUtc - date.getTime()) / 3_600_000);
  return offset === 11 ? "AEDT" : "AEST";
}

function formatMelbourne(timestamp: number, withDay: boolean) {
  const date = new Date(timestamp);
  const parts = melbourneParts(date);
  const hour = Number(part(parts, "hour"));
  const time = [part(parts, "hour"), part(parts, "minute"), part(parts, "second")]
    .map((value) => value.padStart(2, "0"))
    .join(":");
  const zone = zoneLabel(date, parts);
  const day = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Melbourne",
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
  const label = withDay ? `${day} · ${time} ${zone}` : `${time} ${zone}`;

  return {
    label,
    daytime: hour >= 6 && hour < 19,
  };
}

export function MelbourneClock({
  withDay = false,
  className,
}: MelbourneClockProps) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = time !== 0;
  const reading = ready ? formatMelbourne(time, withDay) : null;
  const placeholder = withDay ? "Thu 00 Dec 00:00:00 AEST" : "00:00:00 AEST";

  return (
    <span
      className={`clock${className ? ` ${className}` : ""}`}
      aria-hidden={ready ? undefined : true}
      suppressHydrationWarning
    >
      <span
        className="clock-dot"
        data-day={reading ? String(reading.daytime) : undefined}
        aria-hidden="true"
      />
      <span className={ready ? undefined : "invisible"}>
        {reading?.label ?? placeholder}
      </span>
    </span>
  );
}

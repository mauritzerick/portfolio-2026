"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Icon } from "@/components/icon";
import { MelbourneClock } from "@/components/melbourne-clock";

function subscribeReduced(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function HeroArt({ theme, reduced }: { theme: "light" | "dark"; reduced: boolean }) {
  const wrap = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const rotReadout = useRef<HTMLDivElement>(null);
  const probeReadout = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const c = canvas.current;
    if (!el || !c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(document.documentElement);
    const BLUE = css.getPropertyValue("--blue").trim() || "#245BFF";
    const INK = css.getPropertyValue("--ink").trim() || "#10213E";
    const rgba = (hex: string, alpha: number) => {
      const n = parseInt(hex.replace("#", ""), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
    };

    const count = 240;
    const pts: [number, number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }
    const links: [number, number][] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const d = Math.hypot(
          pts[i][0] - pts[j][0],
          pts[i][1] - pts[j][1],
          pts[i][2] - pts[j][2],
        );
        if (d < 0.27 && (i * 31 + j * 17) % 4 === 0) links.push([i, j]);
      }
    }
    const hub = new Set([7, 58, 119, 171, 213]);

    let width = 1;
    let height = 1;
    let ay = 0.7;
    let ax = -0.32;
    let oy = 0;
    let tx = -0.32;
    let ty = 0;
    let t = 0;
    let frame = 0;
    let mouse: [number, number] | null = null;
    let lastProbe = -1;
    let visible = true;
    let lastRot = 0;

    const size = () => {
      const box = el.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = Math.max(1, box.width);
      height = Math.max(1, box.height);
      c.width = width * dpr;
      c.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (point: [number, number, number], scale = 1) => {
      let x = point[0] * scale;
      let y = point[1] * scale;
      let z = point[2] * scale;
      const yaw = ay + oy;
      const ca = Math.cos(yaw);
      const sa = Math.sin(yaw);
      [x, z] = [x * ca + z * sa, -x * sa + z * ca];
      const cb = Math.cos(ax);
      const sb = Math.sin(ax);
      [y, z] = [y * cb - z * sb, y * sb + z * cb];
      const radius = Math.min(width, height) * 0.3;
      const k = 3.6 / (3.6 - z);
      return [width / 2 + x * radius * k, height / 2 + y * radius * k, z, k] as const;
    };

    const curve = (
      fn: (u: number) => [number, number, number],
      steps: number,
      scale: number,
      color: string,
      back: number,
      front: number,
      dash?: number[],
    ) => {
      let prev = project(fn(0), scale);
      ctx.setLineDash(dash ?? []);
      for (let step = 1; step <= steps; step++) {
        const next = project(fn(step / steps), scale);
        const depth = (next[2] + prev[2]) / 2;
        ctx.strokeStyle = rgba(color, depth > 0 ? front : back);
        ctx.beginPath();
        ctx.moveTo(prev[0], prev[1]);
        ctx.lineTo(next[0], next[1]);
        ctx.stroke();
        prev = next;
      }
      ctx.setLineDash([]);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const origin = project([0, 0, 0]);
      const radius = Math.min(width, height) * 0.3;
      const glow = ctx.createRadialGradient(
        origin[0],
        origin[1],
        radius * 0.2,
        origin[0],
        origin[1],
        radius * 1.6,
      );
      glow.addColorStop(0, rgba(BLUE, theme === "dark" ? 0.16 : 0.09));
      glow.addColorStop(1, rgba(BLUE, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);
      ctx.lineWidth = 1;

      for (let meridian = 0; meridian < 12; meridian++) {
        const phase = (meridian / 12) * Math.PI;
        curve(
          (u) => {
            const theta = u * Math.PI * 2;
            return [
              Math.sin(theta) * Math.cos(phase),
              Math.cos(theta),
              Math.sin(theta) * Math.sin(phase),
            ];
          },
          64,
          1,
          INK,
          0.05,
          0.16,
        );
      }
      for (let band = -3; band <= 3; band++) {
        const y = band * 0.25;
        const ring = Math.sqrt(1 - y * y);
        const equator = band === 0;
        curve(
          (u) => {
            const angle = u * Math.PI * 2;
            return [Math.cos(angle) * ring, y, Math.sin(angle) * ring];
          },
          64,
          1,
          equator ? BLUE : INK,
          equator ? 0.12 : 0.05,
          equator ? 0.5 : 0.16,
        );
      }

      const tilt = 0.42;
      curve(
        (u) => {
          const angle = u * Math.PI * 2;
          return [
            Math.cos(angle) * 1.5,
            Math.sin(angle) * Math.sin(tilt) * 1.5,
            Math.sin(angle) * Math.cos(tilt) * 1.5,
          ];
        },
        96,
        1,
        BLUE,
        0.18,
        0.55,
      );
      curve(
        (u) => {
          const angle = u * Math.PI * 2;
          return [
            Math.sin(angle) * 0.4 * 1.25,
            Math.cos(angle) * 1.25,
            Math.sin(angle) * 0.92 * 1.25,
          ];
        },
        96,
        1,
        INK,
        0.08,
        0.22,
        [3, 5],
      );

      const projected = pts.map((point) => project(point));
      for (const [i, j] of links) {
        const a = projected[i];
        const b = projected[j];
        const depth = (a[2] + b[2]) / 2;
        if (depth < -0.2) continue;
        ctx.strokeStyle = rgba(BLUE, 0.08 + Math.max(0, depth) * 0.3);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }

      let near = -1;
      let nearest = 1e9;
      for (let i = 0; i < count; i++) {
        const point = projected[i];
        const front = point[2] > 0;
        const isHub = hub.has(i);
        ctx.fillStyle = isHub
          ? rgba(BLUE, front ? 1 : 0.35)
          : rgba(INK, front ? 0.25 + point[2] * 0.6 : 0.12);
        ctx.beginPath();
        ctx.arc(point[0], point[1], (isHub ? 2.6 : 1.3) * point[3], 0, Math.PI * 2);
        ctx.fill();
        if (mouse && front) {
          const distance = Math.hypot(point[0] - mouse[0], point[1] - mouse[1]);
          if (distance < nearest) {
            nearest = distance;
            near = i;
          }
        }
      }

      const satelliteAngle = t * 0.35;
      const satellite = project([
        Math.cos(satelliteAngle) * 1.5,
        Math.sin(satelliteAngle) * Math.sin(tilt) * 1.5,
        Math.sin(satelliteAngle) * Math.cos(tilt) * 1.5,
      ]);
      ctx.fillStyle = rgba(BLUE, satellite[2] > 0 ? 1 : 0.4);
      ctx.beginPath();
      ctx.arc(satellite[0], satellite[1], 4 * satellite[3], 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = rgba(BLUE, 0.35);
      ctx.beginPath();
      ctx.arc(satellite[0], satellite[1], 10 * satellite[3], 0, Math.PI * 2);
      ctx.stroke();

      const probe = probeReadout.current;
      if (near >= 0 && nearest < 60 && probe) {
        const point = projected[near];
        ctx.strokeStyle = rgba(BLUE, 0.9);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(point[0], point[1], 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(point[0] - 18, point[1]);
        ctx.lineTo(point[0] - 11, point[1]);
        ctx.moveTo(point[0] + 11, point[1]);
        ctx.lineTo(point[0] + 18, point[1]);
        ctx.moveTo(point[0], point[1] - 18);
        ctx.lineTo(point[0], point[1] - 11);
        ctx.moveTo(point[0], point[1] + 11);
        ctx.lineTo(point[0], point[1] + 18);
        ctx.stroke();
        ctx.setLineDash([2, 4]);
        ctx.strokeStyle = rgba(BLUE, 0.4);
        ctx.beginPath();
        ctx.moveTo(origin[0], origin[1]);
        ctx.lineTo(point[0], point[1]);
        ctx.stroke();
        ctx.setLineDash([]);
        if (near !== lastProbe) {
          lastProbe = near;
          const [, y, z] = pts[near];
          const x = pts[near][0];
          const lat = (Math.asin(y) * 180) / Math.PI;
          const lon = (Math.atan2(z, x) * 180) / Math.PI;
          probe.innerHTML = `node ${String(near).padStart(3, "0")}<br>${lat.toFixed(1)}° · ${lon.toFixed(1)}°`;
        }
      } else if (lastProbe !== -1 && probe) {
        lastProbe = -1;
        probe.innerHTML = "probe idle<br>move to inspect";
      }
    };

    const showRot = () => {
      const node = rotReadout.current?.firstChild;
      if (!node) return;
      const degrees = (((ay + oy) * 180) / Math.PI) % 360;
      const shown = (degrees + 360) % 360;
      node.textContent = `rot ${shown.toFixed(1).padStart(5, "0")}°`;
    };

    const loop = () => {
      if (visible) {
        ay += 0.0022;
        t += 0.016;
        ax += (tx - ax) * 0.045;
        oy += (ty - oy) * 0.045;
        draw();
        if (t - lastRot > 0.25) {
          lastRot = t;
          showRot();
        }
      }
      frame = window.requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      mouse = [event.clientX - box.left, event.clientY - box.top];
      tx = -0.32 + (mouse[1] / height - 0.5) * 0.6;
      ty = (mouse[0] / width - 0.5) * 0.9;
      if (reduced) {
        ax = tx;
        oy = ty;
        draw();
      }
    };
    const onLeave = () => {
      mouse = null;
      tx = -0.32;
      ty = 0;
      if (reduced) {
        ax = tx;
        oy = ty;
        draw();
      }
    };

    const resize = new ResizeObserver(() => {
      size();
      draw();
    });
    resize.observe(el);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibility.observe(el);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    size();
    draw();
    showRot();
    if (!reduced) frame = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [theme, reduced]);

  return (
    <figure
      className="hero-art"
      ref={wrap}
      aria-label="Interactive wireframe sphere: a network of 240 nodes orbited by a satellite. Move your pointer to tilt it and probe individual nodes."
    >
      <canvas ref={canvas} aria-hidden="true" />
      <span className="hero-tick hero-tick-tl" />
      <span className="hero-tick hero-tick-tr" />
      <span className="hero-tick hero-tick-bl" />
      <span className="hero-tick hero-tick-br" />
      <figcaption className="hero-ann hero-ann-1">
        <b>Fig. 1</b> Curiosity engine
        <br />
        240 nodes · 1 observer
      </figcaption>
      <div className="hero-ann hero-ann-2" ref={rotReadout} aria-hidden="true">
        rot 000.0°
        <br />
        r 1.000 · orbit 1.500
      </div>
      <div className="hero-ann hero-ann-3" aria-hidden="true">
        37.8136° S
        <br />
        144.9631° E
      </div>
      <div className="hero-ann hero-ann-4" ref={probeReadout} aria-hidden="true">
        probe idle
        <br />
        move to inspect
      </div>
    </figure>
  );
}

export function Hero() {
  const { resolvedTheme } = useTheme();
  const reduced = useReducedMotion();
  const theme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="blueprint-grid hero-grid-mask" aria-hidden="true" />
      <div className="site-wrap home-hero-grid">
        <div>
          <p className="home-hello">
            <span className="home-pip" aria-hidden="true" />
            Hello, I’m Mauritz Erick.
          </p>
          <h1 id="hero-title" className="home-h1">
            Built on curiosity.
            <br />
            <span>Driven by possibility.</span>
          </h1>
          <p className="home-lede">
            A technologist, builder and perpetual student exploring the systems that shape our
            world.
          </p>
          <p className="home-sub">
            I build technology, explore complex ideas and pursue a deeper understanding of how
            things work.
          </p>
          <div className="home-actions">
            <Link href="/lab" className="home-btn">
              Enter the lab <Icon name="arrow" size={16} />
            </Link>
            <Link href="/about" className="home-btn home-btn-ghost">
              About me
            </Link>
          </div>
        </div>
        <HeroArt theme={theme} reduced={reduced} />
      </div>
      <div className="site-wrap home-spec" role="list" aria-label="At a glance">
        <div role="listitem">
          <span className="meta">Base</span>
          <span>Melbourne, Australia</span>
        </div>
        <div role="listitem">
          <span className="meta">Local time</span>
          <MelbourneClock />
        </div>
        <div role="listitem">
          <span className="meta">Mode</span>
          <span>Perpetual student</span>
        </div>
        <div role="listitem">
          <span className="meta">Status</span>
          <span>Always building</span>
        </div>
      </div>
    </section>
  );
}

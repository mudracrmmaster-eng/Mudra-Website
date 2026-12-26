"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const LOAD_MS = 2300;
const LIFT_MS = 750;

// What Mudra brings together, clockwise from the top.
const tiles = [
  { name: "Leads", tone: "", d: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-1a6 6 0 0 1 12 0v1M19 8v6M16 11h6" },
  { name: "Calls", tone: "teal", d: "M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" },
  { name: "Follow-ups", tone: "gold", d: "M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM4 10h16M8 3v4M16 3v4M9 15.500l2 2 4-4" },
  { name: "Pipeline", tone: "", d: "M3 4h18l-7 9v6l-4 2v-8L3 4Z" },
  { name: "Analytics", tone: "teal", d: "M4 21h16M6 17v-4M12 17V9M18 17V4" },
  { name: "AI assistance", tone: "gold", d: "M11 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM19 3v4M17 5h4" }
];

export default function BrandPreloader() {
  const [mounted, setMounted] = useState(true);
  const loader = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("mudra-loading")) {
      setMounted(false);
      return;
    }

    const loadMs = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 600 : LOAD_MS;
    const started = performance.now();
    let skipped = false;
    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const skip = () => { skipped = true; };
    const skipEvents = ["pointerdown", "keydown", "wheel"] as const;
    skipEvents.forEach((name) => window.addEventListener(name, skip, { once: true, passive: true }));

    const lift = () => {
      root.classList.add("mudra-lift");
      root.classList.remove("mudra-loading");
      window.dispatchEvent(new Event("mudra:open"));
      timer = setTimeout(() => {
        root.classList.remove("mudra-lift");
        setMounted(false);
      }, LIFT_MS);
    };

    const tick = () => {
      const elapsed = performance.now() - started;
      const progress = Math.min(1, elapsed / loadMs);
      const done = skipped || elapsed > 6000 || (progress === 1 && document.readyState === "complete");
      const value = done ? 1 : Math.min(0.96, 1 - (1 - progress) ** 1.7);
      loader.current?.style.setProperty("--v", String(value));
      if (count.current) count.current.textContent = `${Math.round(value * 100)}%`;
      if (done) timer = setTimeout(lift, skipped ? 0 : 220);
      else frame = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      root.classList.remove("mudra-lift");
      skipEvents.forEach((name) => window.removeEventListener(name, skip));
    };
  }, []);

  if (!mounted) return null;

  return (
    <div className="brand-preloader" ref={loader} role="status" aria-label="Loading Mudra">
      <div className="preloader-ring" aria-hidden="true">
        <svg className="preloader-orbit" viewBox="0 0 400 400"><circle cx="200" cy="200" r="150" /><circle className="run" cx="200" cy="200" r="150" pathLength="100" /></svg>
        {tiles.map((tile, i) => (
          <span className={`preloader-tile ${tile.tone}`} key={tile.name} style={{ "--a": `${i * 60 - 90}deg`, "--i": i } as CSSProperties}>
            <svg viewBox="0 0 24 24"><path d={tile.d} /></svg>
          </span>
        ))}
        <Image className="preloader-mark" src="/images/branding/mudra-icon.png" alt="" width={384} height={384} priority />
      </div>
      <div className="preloader-text" aria-hidden="true">
        <b>Mudra CRM</b>
        <p>Bringing your business into focus</p>
        <div className="preloader-track"><i /></div>
        <span className="preloader-count" ref={count}>0%</span>
      </div>
    </div>
  );
}

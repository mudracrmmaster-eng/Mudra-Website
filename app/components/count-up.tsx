"use client";

import { useEffect, useState } from "react";

export default function CountUp({ target }: { target: number }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame = 0;
    let startTime = 0;
    let delayTimer: ReturnType<typeof setTimeout> | undefined;
    const start = () => { delayTimer = setTimeout(() => {
      const tick = (time: number) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / 2200, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        setValue(Math.round(target * eased));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    }, 350); };

    // Wait for the loading screen to lift, so the numbers are seen counting.
    if (document.documentElement.classList.contains("mudra-loading")) window.addEventListener("mudra:open", start, { once: true });
    else start();

    return () => {
      window.removeEventListener("mudra:open", start);
      clearTimeout(delayTimer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [target]);

  return <span>{value}</span>;
}

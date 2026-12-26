"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Phone menu that closes after a link is chosen, on an outside tap, or with Escape.
export default function MobileNav({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => { if (menu.current) menu.current.open = false; };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!menu.current?.contains(target) || target.closest("a")) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.current?.open) return;
      close();
      menu.current.querySelector("summary")?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return <details className="mobile-nav" ref={menu}><summary aria-label="Site menu"><span></span><span></span></summary><nav aria-label="Mobile navigation">{children}</nav></details>;
}

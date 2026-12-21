"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function BrandPreloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const started = Date.now();
    const finish = () => {
      const remaining = Math.max(0, 1050 - (Date.now() - started));
      window.setTimeout(() => setVisible(false), remaining);
    };
    if (document.readyState === "complete") finish();
    else {
      window.addEventListener("load", finish, { once: true });
      const fallback = window.setTimeout(finish, 2200);
      return () => {
        window.removeEventListener("load", finish);
        window.clearTimeout(fallback);
      };
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="brand-preloader" role="status" aria-label="Loading Mudra">
      <div className="preloader-content">
        <Image src="/images/branding/logo1.png" alt="Mudra" width={520} height={174} priority />
        <span className="preloader-track"><i /></span>
      </div>
    </div>
  );
}

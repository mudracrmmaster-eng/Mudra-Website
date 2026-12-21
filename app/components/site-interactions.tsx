"use client";

import { useEffect } from "react";

export default function SiteInteractions() {
  useEffect(() => {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const toggleMenu = () => {
      if (!menuBtn || !mobileMenu) return;
      const willOpen = mobileMenu.hasAttribute("hidden");
      mobileMenu.toggleAttribute("hidden", !willOpen);
      menuBtn.setAttribute("aria-expanded", String(willOpen));
    };
    menuBtn?.addEventListener("click", toggleMenu);

    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>(".capability-tab"));
    const panels = Array.from(document.querySelectorAll<HTMLElement>(".capability-panel"));
    const cleanupTabs = tabs.map((tab) => {
      const handler = () => {
        tabs.forEach((item) => {
          const active = item === tab;
          item.setAttribute("aria-selected", String(active));
          item.setAttribute("tabindex", active ? "0" : "-1");
          item.classList.toggle("bg-light-primary", active);
          item.classList.toggle("text-light-on-primary", active);
          item.classList.toggle("bg-light-surface-container-lowest", !active);
          item.classList.toggle("text-light-on-surface-variant", !active);
          item.classList.toggle("border", !active);
          item.classList.toggle("border-light-outline-variant", !active);
        });
        panels.forEach((panel) =>
          panel.toggleAttribute("hidden", panel.id !== tab.getAttribute("aria-controls"))
        );
      };
      tab.addEventListener("click", handler);
      return () => tab.removeEventListener("click", handler);
    });

    const form = document.getElementById("mudra-demo-form") as HTMLFormElement | null;
    const formStatus = document.getElementById("form-status");
    const handleSubmit = (event: Event) => {
      event.preventDefault();
      formStatus?.removeAttribute("hidden");
    };
    form?.addEventListener("submit", handleSubmit);

    return () => {
      menuBtn?.removeEventListener("click", toggleMenu);
      cleanupTabs.forEach((cleanup) => cleanup());
      form?.removeEventListener("submit", handleSubmit);
    };
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";

// Fades elements marked with data-reveal in as they scroll into view.
// Nothing is hidden until this runs, so the page reads fine without JavaScript.
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => (el.dataset.visible = ""));
      return;
    }

    // Reveal anything already on screen in the same frame we start hiding.
    const inView = (el: HTMLElement) => el.getBoundingClientRect().top < window.innerHeight * 0.92;
    items.filter(inView).forEach((el) => (el.dataset.visible = ""));
    root.dataset.revealReady = "";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "";
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    items.filter((el) => !("visible" in el.dataset)).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";

const GLASS = ".capability, .project, .repo-card";
const CARDS = ".capability, .role, .project";

// Page-wide pointer effects, set up once with event delegation:
// a spotlight that follows the cursor inside glass cards, and tool tracing,
// which lights up a tool everywhere it appears while its chip is hovered.
export function Interactions() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const root = document.documentElement;
    let frame = 0;
    let tracing: string | null = null;

    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element).closest<HTMLElement>(GLASS);
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - box.left}px`);
        card.style.setProperty("--my", `${event.clientY - box.top}px`);
      });
    };

    const clearTrace = () => {
      if (!tracing) return;
      tracing = null;
      delete root.dataset.trace;
      document.querySelectorAll(".is-trace, .is-traced").forEach((el) => el.classList.remove("is-trace", "is-traced"));
    };

    const onOver = (event: PointerEvent) => {
      const chip = (event.target as Element).closest<HTMLElement>(".tools li[data-tool]");
      const tool = chip?.dataset.tool ?? null;
      if (tool === tracing) return;
      clearTrace();
      if (!tool) return;
      tracing = tool;
      root.dataset.trace = "";
      document.querySelectorAll<HTMLElement>(`.tools li[data-tool="${CSS.escape(tool)}"]`).forEach((match) => {
        match.classList.add("is-trace");
        match.closest(CARDS)?.classList.add("is-traced");
      });
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", clearTrace);
    return () => {
      cancelAnimationFrame(frame);
      clearTrace();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", clearTrace);
    };
  }, []);

  return null;
}

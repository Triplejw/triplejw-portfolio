"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin);

const EASE = "power3.out";
const SCRAMBLE_CHARS = "01<>/{}[]_#$";

type Q = (selector: string) => HTMLElement[];

// The page's motion, built with GSAP. Wraps the page in a box-less div so every
// selector is scoped to it. Content is never hidden without JavaScript: CSS only
// hides the reveal targets while JS is starting (with a timed fallback), and
// sets data-motion once this has taken over. Under reduced motion nothing moves.
export function Motion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      const q: Q = (selector) => gsap.utils.toArray<HTMLElement>(selector, root.current);
      const mm = gsap.matchMedia(root);

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          fine: "(hover: hover) and (pointer: fine)",
        },
        (context) => {
          const { motion, fine } = context.conditions as { motion: boolean; fine: boolean };
          if (!motion) return;

          const cleanups = [heroIntro(q), heroParallax(q), sectionHeads(q), cardReveals(q), timeline(q), diagrams(q), calendar(q), scrollProgress(q)];
          if (fine) cleanups.push(magnetic(q), logoTrace(q));
          return () => cleanups.forEach((fn) => fn?.());
        },
      );

      html.dataset.motion = "";
      // Fonts can change line heights after load, which moves every trigger.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        delete html.dataset.motion;
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="motion-root">
      {children}
    </div>
  );
}

// Hero: the greeting decodes, the role rises word by word out of a mask,
// the gradient line wipes in, then the summary, the buttons and the terminal.
function heroIntro(q: Q) {
  const [greeting] = q(".hero-greeting");
  const [role] = q(".hero-role");
  const [domains] = q(".hero-domains");
  if (!greeting || !role || !domains) return;

  const split = SplitText.create(role, { type: "words", mask: "words", tag: "span" });
  const tl = gsap.timeline({ defaults: { ease: EASE, duration: 0.9 } });

  tl.from(q(".logo-line"), { drawSVG: 0, duration: 1.2, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset" }, 0)
    .from(greeting, { autoAlpha: 0, duration: 0.3 }, 0.05)
    .to(
      greeting,
      {
        scrambleText: { text: greeting.textContent ?? "", chars: SCRAMBLE_CHARS, revealDelay: 0.35, speed: 0.5 },
        duration: 1.2,
        ease: "none",
      },
      "<",
    )
    .from(split.words, { yPercent: 115, duration: 1, stagger: 0.09 }, 0.2)
    .fromTo(
      domains,
      { clipPath: "inset(-10% 100% -20% 0%)" },
      { clipPath: "inset(-10% 0% -20% 0%)", duration: 1.1, ease: "power4.inOut", clearProps: "clipPath" },
      0.45,
    )
    .from(q(".hero-summary"), { autoAlpha: 0, y: 18 }, 0.7)
    .from(q(".hero-actions > *"), { autoAlpha: 0, y: 14, stagger: 0.07, duration: 0.7, clearProps: "transform" }, 0.85)
    .from(
      q(".hero-visual"),
      {
        autoAlpha: 0,
        y: 48,
        rotationX: 14,
        scale: 0.96,
        transformPerspective: 1000,
        transformOrigin: "50% 0%",
        duration: 1.3,
        ease: "expo.out",
        clearProps: "transform",
      },
      0.35,
    )
    .from(q(".availability"), { autoAlpha: 0, x: -10, duration: 0.6 }, 1.3)
    // Plain markup again once it has played, so copy and paste and screen readers see normal text.
    .add(() => split.revert());

  return () => split.revert();
}

// As the hero scrolls away, the copy and the terminal drift at different speeds.
function heroParallax(q: Q) {
  const [hero] = q(".hero");
  if (!hero) return;
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.5 },
  });
  tl.to(q(".hero-copy"), { y: 70 }, 0).to(q(".terminal"), { y: -40 }, 0);
}

// Section titles rise word by word; the intro line follows.
function sectionHeads(q: Q) {
  const splits = q(".section-head").map((head) => {
    const title = head.querySelector("h2");
    const rest = Array.from(head.children).filter((child) => child !== title);
    if (!title) return null;
    const split = SplitText.create(title, { type: "words", mask: "words", tag: "span" });
    gsap
      .timeline({ scrollTrigger: { trigger: head, start: "top 88%", once: true }, defaults: { ease: EASE } })
      .from(split.words, { yPercent: 110, duration: 0.85, stagger: 0.07 })
      .from(rest, { autoAlpha: 0, y: 12, duration: 0.7 }, "-=0.55");
    return split;
  });
  return () => splits.forEach((split) => split?.revert());
}

// Cards and panels rise in, in batches, as they enter the viewport.
function cardReveals(q: Q) {
  const items = q("[data-reveal]:not(.section-head)");
  gsap.set(items, { autoAlpha: 0, y: 36 });
  ScrollTrigger.batch(items, {
    start: "top 90%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: EASE,
        stagger: 0.12,
        // Hand transforms back to CSS so hover lifts keep working.
        clearProps: "transform,opacity,visibility",
      }),
  });
}

// Experience: the line between roles draws as you scroll and each dot pops in.
function timeline(q: Q) {
  q(".timeline-item").forEach((item) => {
    gsap.fromTo(
      item,
      { "--dot": 0 },
      { "--dot": 1, duration: 0.6, ease: "back.out(3)", scrollTrigger: { trigger: item, start: "top 80%", once: true } },
    );
    gsap.fromTo(
      item,
      { "--line": 0 },
      { "--line": 1, ease: "none", scrollTrigger: { trigger: item, start: "top 72%", end: "bottom 60%", scrub: 0.6 } },
    );
  });
}

// Project diagrams build themselves: boxes pop in, rails draw, then data flows.
function diagrams(q: Q) {
  q(".diagram").forEach((svg) => {
    const pick = (selector: string) => Array.from(svg.querySelectorAll(selector));
    gsap
      .timeline({ scrollTrigger: { trigger: svg, start: "top 82%", once: true }, delay: 0.2 })
      .from(pick(".dg-lane"), { autoAlpha: 0, x: -8, duration: 0.5, stagger: 0.1 })
      .from(
        pick(".dg-node"),
        { autoAlpha: 0, scale: 0.7, transformOrigin: "50% 50%", duration: 0.55, stagger: 0.09, ease: "back.out(1.8)" },
        0,
      )
      .from(pick(".dg-rail"), { drawSVG: 0, duration: 0.5, stagger: 0.1, ease: "power2.inOut" }, 0.35)
      .from(pick(".dg-flow"), { autoAlpha: 0, duration: 0.4, stagger: 0.1 }, ">-0.2")
      .from(pick(".dg-badge"), { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.1, ease: EASE }, "<");
  });
}

// GitHub: the calendar fills in column by column and the total counts up.
function calendar(q: Q) {
  const [panel] = q(".github-panel");
  if (!panel) return;
  const cells = Array.from(panel.querySelectorAll<HTMLElement>(".contrib-cells i"));
  const total = panel.querySelector<HTMLElement>(".contrib-head strong");
  const finalText = total?.textContent ?? "";
  const target = Number(finalText.replace(/\D/g, ""));
  const counter = { value: 0 };

  const tl = gsap.timeline({ scrollTrigger: { trigger: panel, start: "top 80%", once: true }, delay: 0.25 });
  tl.from(cells, {
    autoAlpha: 0,
    scale: 0.2,
    duration: 0.5,
    ease: "back.out(2)",
    stagger: (_index, cell: HTMLElement) => Number(cell.style.getPropertyValue("--c")) * 0.014,
  });
  if (total && target) {
    total.textContent = "0";
    tl.to(
      counter,
      {
        value: target,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          total.textContent = Math.round(counter.value).toLocaleString("en-GB");
        },
      },
      0,
    );
  }
  return () => {
    if (total) total.textContent = finalText;
  };
}

// A thin bar under the header shows how far down the page you are.
function scrollProgress(q: Q) {
  const [bar] = q(".scroll-progress");
  if (!bar) return;
  gsap.fromTo(
    bar,
    { scaleX: 0 },
    { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
  );
}

// Buttons lean towards the pointer and spring back when it leaves.
function magnetic(q: Q) {
  const buttons = q(".button");
  const offs = buttons.map((button) => {
    button.classList.add("is-magnetic");
    const xTo = gsap.quickTo(button, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(button, "y", { duration: 0.5, ease: "power3" });

    const onMove = (event: PointerEvent) => {
      const box = button.getBoundingClientRect();
      xTo((event.clientX - (box.left + box.width / 2)) * 0.3);
      yTo((event.clientY - (box.top + box.height / 2)) * 0.4);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    button.addEventListener("pointermove", onMove);
    button.addEventListener("pointerleave", onLeave);
    return () => {
      button.classList.remove("is-magnetic");
      button.removeEventListener("pointermove", onMove);
      button.removeEventListener("pointerleave", onLeave);
    };
  });
  return () => offs.forEach((off) => off());
}

// Hovering the name retraces the mark's line, start to finish.
function logoTrace(q: Q) {
  const [wordmark] = q(".wordmark");
  const line = wordmark?.querySelector(".logo-line");
  if (!wordmark || !line) return;
  const trace = gsap.fromTo(
    line,
    { drawSVG: "0% 0%" },
    { drawSVG: "0% 100%", duration: 0.7, ease: "power2.inOut", paused: true, immediateRender: false },
  );
  const onEnter = () => trace.restart();
  wordmark.addEventListener("pointerenter", onEnter);
  return () => wordmark.removeEventListener("pointerenter", onEnter);
}

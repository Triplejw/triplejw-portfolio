"use client";

import { useEffect, useState } from "react";
import type { TerminalLine } from "../content";

const START_DELAY = 700;
const TYPE_SPEED = 42;
const AFTER_COMMAND = 320;
const OUTPUT_GAP = 110;

type Progress = { line: number; char: number };

export function Terminal({ lines, title }: { lines: TerminalLine[]; title: string }) {
  // null = not started: the server and first client render show the finished
  // session (what visitors without JavaScript see). With JavaScript, CSS hides
  // the body until typing starts, so it never flashes.
  const [progress, setProgress] = useState<Progress | null>(null);
  const done = progress === null || progress.line >= lines.length;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setTimeout(() => setProgress({ line: lines.length, char: 0 }), 0);
      return () => clearTimeout(timer);
    }

    let line = 0;
    let char = 0;

    const tick = () => {
      if (line >= lines.length) return;
      const current = lines[line];

      if (current.kind === "cmd" && char < current.text.length) {
        char += 1;
        setProgress({ line, char });
        timer = setTimeout(tick, TYPE_SPEED + Math.random() * 30);
        return;
      }

      const wasCommand = current.kind === "cmd";
      line += 1;
      char = 0;
      setProgress({ line, char });
      timer = setTimeout(tick, wasCommand ? AFTER_COMMAND : OUTPUT_GAP);
    };

    timer = setTimeout(() => {
      setProgress({ line: 0, char: 0 });
      timer = setTimeout(tick, START_DELAY);
    }, 0);
    return () => clearTimeout(timer);
  }, [lines]);

  return (
    <figure
      className={progress ? "terminal is-started" : "terminal"}
      aria-label={`${title}: ${lines.map((l) => l.text).join(". ")}`}
    >
      <div className="terminal-bar" aria-hidden="true">
        <span className="terminal-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="terminal-title">{title}</span>
      </div>
      <pre className="terminal-body" aria-hidden="true">
        {lines.map((line, index) => {
          const pending =
            progress !== null &&
            (index > progress.line || (index === progress.line && line.kind !== "cmd"));
          const typing = progress !== null && index === progress.line && line.kind === "cmd";
          const text = typing ? line.text.slice(0, progress.char) : line.text;

          return (
            <span key={index} className={`term-line term-${line.kind}${pending ? " is-pending" : ""}`}>
              {line.kind === "cmd" && <span className="term-prompt">$ </span>}
              {line.kind === "ok" && <span className="term-check">✓ </span>}
              {text}
              {typing && <span className="term-caret" />}
              {"\n"}
            </span>
          );
        })}
        <span className={`term-line term-cmd${done ? "" : " is-pending"}`}>
          <span className="term-prompt">$ </span>
          <span className="term-caret is-idle" />
        </span>
      </pre>
    </figure>
  );
}

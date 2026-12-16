"use client";

import { useEffect, useId, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { TerminalLine } from "../content";
import { runCommand, completeCommand, type Output } from "./terminal-commands";

const START_DELAY = 700;
const TYPE_SPEED = 42;
const AFTER_COMMAND = 320;
const OUTPUT_GAP = 110;
const MAX_ENTRIES = 40;

type Progress = { line: number; char: number };
type Entry = { id: number; command: string; output: Output[] };

const HINT: Output = { kind: "hint", text: "# it's interactive: try help or projects" };

export function Terminal({ lines, title }: { lines: TerminalLine[]; title: string }) {
  // null = not started: the server and first client render show the finished
  // session (what visitors without JavaScript see). With JavaScript, CSS hides
  // the body until typing starts, so it never flashes.
  const [progress, setProgress] = useState<Progress | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [cleared, setCleared] = useState(false);
  const [input, setInput] = useState("");
  const history = useRef<string[]>([]);
  const historyIndex = useRef(-1);
  const nextId = useRef(0);
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const done = progress === null || progress.line >= lines.length;
  // The prompt only becomes a real input once the scripted session has played.
  const interactive = progress !== null && progress.line >= lines.length;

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

  // Keep the newest output in view, scrolling only inside the terminal.
  useEffect(() => {
    const screen = screenRef.current;
    if (screen && entries.length) screen.scrollTop = screen.scrollHeight;
  }, [entries]);

  // New output slides in line by line (GSAP), unless motion is reduced.
  useGSAP(
    () => {
      if (!entries.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const lines = screenRef.current?.querySelectorAll(".repl-entry:last-child > .term-line");
      if (!lines?.length) return;
      gsap.from(lines, { autoAlpha: 0, x: -8, duration: 0.35, stagger: 0.035, ease: "power2.out", clearProps: "all" });
    },
    { dependencies: [entries], scope: screenRef },
  );

  // Clicking anywhere in the terminal focuses the prompt, unless the visitor
  // is selecting text or clicking a link.
  useEffect(() => {
    const screen = screenRef.current;
    if (!screen || !interactive) return;
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest("a")) return;
      if (window.getSelection()?.toString()) return;
      inputRef.current?.focus({ preventScroll: true });
    };
    screen.addEventListener("click", onClick);
    return () => screen.removeEventListener("click", onClick);
  }, [interactive]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const command = input.trim();
    setInput("");
    historyIndex.current = -1;
    const id = nextId.current++;
    if (!command) {
      setEntries((list) => [...list, { id, command: "", output: [] }].slice(-MAX_ENTRIES));
      return;
    }
    history.current = [...history.current.filter((item) => item !== command), command].slice(-50);

    const result = runCommand(command, history.current);
    if (result === "clear") {
      setEntries([]);
      setCleared(true);
      return;
    }
    setEntries((list) => [...list, { id, command, output: result }].slice(-MAX_ENTRIES));
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    const items = history.current;
    if (event.key === "ArrowUp" && items.length) {
      event.preventDefault();
      historyIndex.current = historyIndex.current < 0 ? items.length - 1 : Math.max(0, historyIndex.current - 1);
      setInput(items[historyIndex.current]);
    } else if (event.key === "ArrowDown" && historyIndex.current >= 0) {
      event.preventDefault();
      historyIndex.current += 1;
      if (historyIndex.current >= items.length) {
        historyIndex.current = -1;
        setInput("");
      } else {
        setInput(items[historyIndex.current]);
      }
    } else if (event.key === "Tab" && input.trim()) {
      const completed = completeCommand(input);
      if (completed && completed !== input) {
        event.preventDefault();
        setInput(completed);
      }
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setEntries([]);
      setCleared(true);
    }
  }

  return (
    <figure
      className={`terminal${progress ? " is-started" : ""}${interactive ? " is-interactive" : ""}`}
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
      <div className="terminal-screen" ref={screenRef}>
        {!cleared && (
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
            {!interactive && (
              <span className={`term-line term-cmd${done ? "" : " is-pending"}`}>
                <span className="term-prompt">$ </span>
                <span className="term-caret is-idle" />
              </span>
            )}
          </pre>
        )}

        {interactive && (
          <div className="terminal-repl">
            <div className="repl-log" aria-live="polite">
              {!cleared && <OutputLine line={HINT} />}
              {entries.map((entry) => (
                <div className="repl-entry" key={entry.id}>
                  <span className="term-line term-cmd">
                    <span className="term-prompt" aria-hidden="true">$ </span>
                    <span className="sr-only">Command: </span>
                    {entry.command}
                  </span>
                  {entry.output.map((line, index) => (
                    <OutputLine key={index} line={line} />
                  ))}
                </div>
              ))}
            </div>
            <form className="repl-form" onSubmit={submit}>
              <label htmlFor={inputId} className="term-prompt">
                <span aria-hidden="true">$</span>
                <span className="sr-only">Terminal command. Type help for a list.</span>
              </label>
              <input
                ref={inputRef}
                id={inputId}
                className="repl-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKeyDown}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="send"
                placeholder="help"
              />
            </form>
          </div>
        )}
      </div>
    </figure>
  );
}

function OutputLine({ line }: { line: Output }) {
  return (
    <span className={`term-line term-${line.kind}`}>
      {line.kind === "ok" && <span className="term-check" aria-hidden="true">✓ </span>}
      {line.href ? (
        <a href={line.href} target="_blank" rel="noreferrer">
          {line.text}
        </a>
      ) : (
        line.text
      )}
    </span>
  );
}

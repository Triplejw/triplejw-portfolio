// The hero terminal's commands. Every answer is built from content.ts, so
// the terminal stays correct whenever the content changes.

import { capabilities, experience, hero, profile, projects } from "../content";
import { copyText } from "./clipboard";
import { setTheme } from "./theme";
import { toast } from "./Toaster";

export type Output = {
  kind: "out" | "list" | "ok" | "err" | "hint" | "head";
  text: string;
  href?: string;
};

const out = (text: string): Output => ({ kind: "out", text });
const head = (text: string): Output => ({ kind: "head", text });
const list = (text: string): Output => ({ kind: "list", text });
const ok = (text: string): Output => ({ kind: "ok", text });
const err = (text: string): Output => ({ kind: "err", text });
const hint = (text: string): Output => ({ kind: "hint", text });
const link = (text: string, href: string): Output => ({ kind: "out", text, href });

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const firstSentence = (text: string) => text.split(/(?<=\.)\s/)[0];
const codeLink = (project: (typeof projects)[number]) => project.links.find((l) => l.label === "Code")?.href;

const FILES = ["about.txt", "contact.txt", "resume.pdf", "skills/", "experience/", "projects/"];

const HELP: [string, string][] = [
  ["whoami", "who I am"],
  ["about", "a short summary"],
  ["skills", "what I work with"],
  ["experience", "where I have worked"],
  ["projects", "things I have built"],
  ["open <project>", "open a project's code"],
  ["resume", "download my resume"],
  ["email", "copy my email address"],
  ["github", "open my GitHub"],
  ["linkedin", "open my LinkedIn"],
  ["theme <light|dark>", "switch the site theme"],
  ["ls, cat <file>", "look around"],
  ["history, clear", "the usual"],
];

const COMMANDS = [
  "help", "whoami", "about", "skills", "stack", "experience", "projects", "open", "resume", "cv",
  "email", "contact", "github", "linkedin", "theme", "ls", "cat", "cd", "pwd", "echo", "date",
  "history", "clear", "sudo", "exit",
];

function about(): Output[] {
  return [out(hero.summary)];
}

function whoami(): Output[] {
  const lines = [head(profile.name), out(`${profile.role}, ${profile.location}`)];
  if (profile.availability) lines.push(ok(profile.availability));
  return lines;
}

function skills(): Output[] {
  return capabilities.flatMap((item) => [head(item.title), list(`  ${item.tools.join(", ")}`)]);
}

function work(): Output[] {
  return experience.flatMap((role) => [head(`${role.title}, ${role.company}`), out(`  ${role.period}. ${role.summary}`)]);
}

function projectList(): Output[] {
  return [
    ...projects.flatMap((project) => [head(project.name), out(`  ${firstSentence(project.description)}`)]),
    hint(`# open one: open ${slug(projects[0].name)}`),
  ];
}

function contact(): Output[] {
  return [
    link(profile.email, `mailto:${profile.email}`),
    link(profile.github.replace("https://", ""), profile.github),
    link(profile.linkedin.replace("https://www.", ""), profile.linkedin),
  ];
}

function openUrl(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function downloadResume() {
  const anchor = document.createElement("a");
  anchor.href = profile.resume;
  anchor.download = "";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

function findProject(query: string) {
  const wanted = slug(query);
  if (!wanted) return undefined;
  return projects.find((project) => slug(project.name) === wanted || slug(project.name).startsWith(wanted));
}

function cat(target: string): Output[] {
  switch (target.replace(/^\.\//, "")) {
    case "":
      return [err("cat: which file? Try ls")];
    case "about.txt":
      return about();
    case "contact.txt":
      return contact();
    case "resume.pdf":
      return [out("That's a PDF. Type resume to download it.")];
    case "skills":
    case "skills/":
    case "experience":
    case "experience/":
    case "projects":
    case "projects/":
      return [err(`cat: ${target}: is a directory. Try ls ${target.replace(/\/?$/, "/")}`)];
    default: {
      const project = findProject(target.replace(/^projects\//, ""));
      if (project) return [head(project.name), out(project.description), list(`  ${project.tools.join(", ")}`)];
      return [err(`cat: ${target}: no such file`)];
    }
  }
}

function ls(target: string): Output[] {
  switch (target.replace(/\/$/, "")) {
    case "":
    case ".":
    case "~":
      return [list(FILES.join("   "))];
    case "skills":
      return skills();
    case "experience":
      return work();
    case "projects":
      return [list(projects.map((p) => slug(p.name)).join("   "))];
    default:
      return [err(`ls: ${target}: no such file or directory`)];
  }
}

export function runCommand(raw: string, history: string[]): Output[] | "clear" {
  const [name, ...rest] = raw.trim().split(/\s+/);
  const command = name.toLowerCase();
  const arg = rest.join(" ");

  switch (command) {
    case "help":
    case "?":
    case "man": {
      const width = Math.max(...HELP.map(([cmd]) => cmd.length)) + 3;
      return [...HELP.map(([cmd, text]) => list(`  ${cmd.padEnd(width)}${text}`)), hint("# Tab completes, arrow keys walk the history")];
    }
    case "whoami":
      return whoami();
    case "about":
      return about();
    case "skills":
    case "stack":
      return skills();
    case "experience":
    case "work":
      return work();
    case "projects":
      return projectList();
    case "open": {
      const project = findProject(arg);
      const href = project && codeLink(project);
      if (!arg) return [err("open: which project? Try projects")];
      if (!project || !href) return [err(`open: no project called ${arg}. Try projects`)];
      openUrl(href);
      return [ok(`opening ${project.name}`), link(href.replace("https://", ""), href)];
    }
    case "resume":
    case "cv":
      downloadResume();
      return [ok("downloading Joshua-JJ-Wonder-Resume.pdf")];
    case "email":
    case "contact":
    case "mail":
      void copyText(profile.email).then((copied) => toast(copied ? "Email copied" : `Couldn't copy. The address is ${profile.email}`));
      return [ok("email copied to your clipboard"), ...contact()];
    case "github":
      openUrl(profile.github);
      return [ok("opening GitHub"), link(profile.github.replace("https://", ""), profile.github)];
    case "linkedin":
      openUrl(profile.linkedin);
      return [ok("opening LinkedIn"), link(profile.linkedin.replace("https://www.", ""), profile.linkedin)];
    case "theme": {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      const wanted = arg.toLowerCase() || (current === "dark" ? "light" : "dark");
      if (wanted !== "light" && wanted !== "dark") return [err("theme: use theme light or theme dark")];
      setTheme(wanted);
      return [ok(`${wanted} theme on`)];
    }
    case "ls":
    case "dir":
      return ls(arg);
    case "cat":
    case "less":
    case "more":
      return cat(arg);
    case "cd":
      return [out(arg && arg !== "~" ? `cd: everything's in ~. Try ls` : "")].filter((line) => line.text);
    case "pwd":
      return [out("/home/joshua")];
    case "echo":
      return [out(arg)];
    case "date":
      return [out(new Date().toString().replace(/ \(.*\)$/, ""))];
    case "history":
      return history.map((item, index) => out(`  ${String(index + 1).padStart(3)}  ${item}`));
    case "clear":
    case "cls":
      return "clear";
    case "sudo":
      return [err("sudo: permission denied."), hint("# root access comes with a job offer: type email")];
    case "rm":
      return [err("rm: this site is read-only. Nice try.")];
    case "exit":
    case "logout":
      return [out("There's no leaving that easily. Scroll down for more, or type help.")];
    case "hello":
    case "hi":
    case "hey":
      return [out("Hi! Type help to see what you can do here.")];
    default:
      return [err(`command not found: ${name}`), hint("# type help to see what you can run")];
  }
}

// Tab completion: command names, then arguments for theme, open, cat and ls.
export function completeCommand(input: string): string | null {
  const [name, ...rest] = input.trimStart().split(/\s+/);
  if (!rest.length) {
    const matches = COMMANDS.filter((command) => command.startsWith(name.toLowerCase()));
    return matches.length === 1 ? `${matches[0]} ` : null;
  }
  const partial = rest.join(" ").toLowerCase();
  const options: Record<string, string[]> = {
    theme: ["light", "dark"],
    open: projects.map((p) => slug(p.name)),
    cat: [...FILES.filter((f) => !f.endsWith("/")), ...projects.map((p) => slug(p.name))],
    ls: FILES.filter((f) => f.endsWith("/")),
  };
  const matches = (options[name.toLowerCase()] ?? []).filter((option) => option.startsWith(partial));
  return matches.length === 1 ? `${name} ${matches[0]}` : null;
}

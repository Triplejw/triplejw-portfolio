// All portfolio copy lives here. Update this file, not the markup.
// Keep it evergreen: describe what Joshua does and the tools he uses,
// not the details of any one employer's product.

export const site = {
  url: "https://www.triplejw.in",
};

export const profile = {
  name: "Joshua JJ Wonder",
  role: "Software engineer",
  location: "Chennai, India",
  email: "wonderjj2017@gmail.com",
  github: "https://github.com/Triplejw",
  // Used for the automatic GitHub activity section.
  githubUser: "Triplejw",
  linkedin: "https://www.linkedin.com/in/joshuajjwonder",
  resume: "/Joshua-JJ-Wonder-Resume.pdf",
  // Set to null to hide the availability line.
  availability: "Open to full-time software engineering roles" as string | null,
};

export const hero = {
  greeting: "Hi, I'm Joshua JJ Wonder",
  // Two-line headline: the role, then the domains (shown with a gradient).
  role: "Software engineer",
  domains: ["Backend", "DevOps", "AI"],
  summary:
    "I build and run backend systems in Python: the APIs, the PostgreSQL databases behind them and the Linux servers they ship to. I also train computer vision models and connect them to the products I work on.",
  // The terminal session typed out in the hero. "cmd" lines are typed,
  // "out" lines appear after them, "ok" lines get a green check.
  terminal: [
    { kind: "cmd", text: "whoami" },
    { kind: "out", text: "Joshua JJ Wonder" },
    { kind: "out", text: "Software engineer, Chennai, India" },
    { kind: "cmd", text: "cat focus.txt" },
    { kind: "out", text: "Backend APIs, databases and deployment" },
    { kind: "out", text: "Computer vision and AI models" },
    { kind: "cmd", text: "ls stack/" },
    { kind: "list", text: "python    fastapi   postgresql" },
    { kind: "list", text: "docker    linux     pytorch" },
    { kind: "cmd", text: "ship --to production" },
    { kind: "ok", text: "tests passed" },
    { kind: "ok", text: "deployed with docker compose" },
    { kind: "ok", text: "live" },
  ] as TerminalLine[],
};

export type TerminalLine = { kind: "cmd" | "out" | "list" | "ok"; text: string };

export const capabilities = [
  {
    title: "APIs and backend features",
    body: "I build REST APIs in Python with FastAPI, from the database tables up to the endpoints, and keep shipping features once they are live.",
    tools: ["Python", "FastAPI", "REST APIs", "Microservices", "SQL"],
  },
  {
    title: "Databases",
    body: "I design PostgreSQL schemas and write the queries that keep pages fast as data grows. I use PostGIS for location data and Redis for caching and rate limits.",
    tools: ["PostgreSQL", "PostGIS", "Redis"],
  },
  {
    title: "Servers and deployment",
    body: "I run each service in its own Docker container on Linux servers, store files in S3, and set up the logs and backups that keep production recoverable.",
    tools: ["Docker", "Docker Compose", "Linux", "AWS S3", "Git"],
  },
  {
    title: "Computer vision and AI",
    body: "I train and run detection models for images and video, on CPU or GPU, and connect them to the backend so they become part of the product.",
    tools: ["PyTorch", "YOLO", "OpenCV", "CUDA"],
  },
];

export type Role = {
  title: string;
  company: string;
  period: string;
  summary: string;
  points: string[];
  tools: string[];
};

export const experience: Role[] = [
  {
    title: "Back End Developer",
    company: "Potters Maps",
    period: "Oct 2026 – Present",
    summary: "Backend for a street-level mapping platform with more than 7 million images.",
    points: [
      "Build and run the Python backend, shipping new features to production every week.",
      "Built an automated privacy pipeline that finds and blurs faces and licence plates in photos, using AI models on GPU workers spread across several machines.",
      "Built the internal admin platform from scratch, covering login, a map view and the data tools the team uses to review imagery.",
      "Look after the production Linux servers, deploy every service with Docker Compose, and run automated database backups.",
    ],
    tools: ["Python", "FastAPI", "PostgreSQL", "PostGIS", "Redis", "Docker", "Linux", "PyTorch", "YOLO", "CUDA"],
  },
  {
    title: "Web Development Intern",
    company: "Innovate Intern",
    period: "Dec 2024",
    summary: "Full-stack work on a conference management platform.",
    points: ["Built frontend and backend features with React, TypeScript and PostgreSQL."],
    tools: ["React", "TypeScript", "PostgreSQL"],
  },
  {
    title: "Artificial Intelligence Intern",
    company: "Innovate Intern",
    period: "May 2024",
    summary: "Computer vision model for licence-plate detection.",
    points: ["Trained a detection model with YOLO and OpenCV, from labelling the data to detecting plates in real time."],
    tools: ["Python", "YOLO", "OpenCV"],
  },
];

// A project's visual: a screenshot in public/projects, or one of the
// diagrams drawn in components/ProjectDiagram.tsx.
export type ProjectVisual =
  | { kind: "image"; src: string; width: number; height: number; alt: string }
  | { kind: "diagram"; diagram: "edusync" | "expense-api"; alt: string };

export const projects: {
  name: string;
  description: string;
  tools: string[];
  links: { label: string; href: string }[];
  visual: ProjectVisual;
}[] = [
  {
    name: "EduSync",
    description:
      "A learning app whose AI runs on a local computer instead of the cloud. It turns uploaded notes into summaries and quizzes with a local language model and measures how engaged students are. Published at IEEE AIMLA 2026.",
    tools: ["Python", "FastAPI", "Llama 3", "React Native"],
    links: [
      { label: "Code", href: "https://github.com/Triplejw/EduSync" },
      { label: "Paper", href: "https://doi.org/10.1109/AIMLA67915.2026.11522309" },
    ],
    visual: {
      kind: "diagram",
      diagram: "edusync",
      alt: "How EduSync works: uploaded notes go through OCR to a Llama 3 model on the local machine, which writes quizzes and summaries. During quizzes, the camera feeds head-pose tracking that gives an attention score on the teacher dashboard.",
    },
  },
  {
    name: "PulseMix",
    description:
      "An audio mixing app that runs in the browser, powered by a C++ audio engine compiled to WebAssembly and packaged with Docker.",
    tools: ["C++", "WebAssembly", "TypeScript", "Docker"],
    links: [{ label: "Code", href: "https://github.com/Triplejw/PulseMix" }],
    visual: {
      kind: "image",
      src: "/projects/pulsemix.jpg",
      width: 1200,
      height: 1237,
      alt: "PulseMix workbench in the browser, showing stereo waveforms, a channel strip, stereo width and a three-band equalizer.",
    },
  },
  {
    name: "Smart Expense API",
    description:
      "A small REST API for tracking expenses, with input validation, automatic documentation and full test coverage.",
    tools: ["Python", "FastAPI", "pytest"],
    links: [{ label: "Code", href: "https://github.com/Triplejw/diligent-expense-tracker-api" }],
    visual: {
      kind: "diagram",
      diagram: "expense-api",
      alt: "How the Smart Expense API works: an HTTP request reaches a FastAPI route, Pydantic validates it, the expense store handles it and a JSON response goes back. Tested with pytest at 100% line coverage, with OpenAPI docs.",
    },
  },
  {
    name: "Image Caption Generator",
    description: "A deep learning model that writes a short description of a photo, with a simple web demo.",
    tools: ["Python", "PyTorch"],
    links: [{ label: "Code", href: "https://github.com/Triplejw/image-caption-generator" }],
    visual: {
      kind: "image",
      src: "/projects/image-caption.jpg",
      width: 1200,
      height: 595,
      alt: "Image Caption Generator web demo: an uploaded photo with the generated caption beside it.",
    },
  },
];

// The "On GitHub" section, refreshed from GitHub once a day.
export const githubActivity = {
  // Repos never shown in the recent list (the profile README repo is always skipped,
  // and so are repos already linked from Projects).
  exclude: [] as string[],
  // Replace a repo's GitHub description on this site, keyed by repo name.
  descriptions: {
    "triplejw-portfolio": "This website: Next.js and TypeScript, with a live terminal and this GitHub feed.",
    ConvoManage: "A conference management platform with separate roles for organisers, speakers and attendees.",
  } as Record<string, string>,
};

export const languages = ["Python", "SQL", "JavaScript", "TypeScript", "HTML and CSS"];

export const education = {
  degree: "B.Tech, Electronics and Communication Engineering",
  school: "Karunya Institute of Technology and Sciences, Coimbatore",
  period: "2022 – 2026",
};

export const credentials = [
  {
    kind: "Publication",
    title: "EduSync: DSP-Based Engagement Modeling and Vision Analytics in an Edge-Deployed LMS",
    detail: "IEEE AIMLA, 2026",
    href: "https://doi.org/10.1109/AIMLA67915.2026.11522309",
  },
  {
    kind: "Course",
    title: "AWS Solutions Architect Associate",
    detail: "Udemy, completed Aug 2026",
    href: null as string | null,
  },
];

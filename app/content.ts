// All portfolio copy lives here so it can be updated without touching markup.

export const profile = {
  name: "Joshua JJ Wonder",
  handle: "TripleJW",
  role: "Backend developer",
  location: "Chennai, India",
  email: "wonderjj2017@gmail.com",
  github: "https://github.com/Triplejw",
  linkedin: "https://www.linkedin.com/in/joshuajjwonder",
  resume: "/Joshua-JJ-Wonder-Resume.pdf",
  availability: "Open to full-time backend roles",
};

export const hero = {
  headline: ["I build backend systems for ", "street-level", " imagery"],
  intro:
    "Part-time backend developer at Potters Tech, working on Bumigram. I write the Python services that find and blur faces and licence plates, put millions of geotagged photos on a map, and give the operations team the tools to review them.",
  stack: "Python, FastAPI, PostgreSQL and PostGIS, Docker, computer vision",
};

export type WorkArea = {
  title: string;
  summary: string;
  points: string[];
};

export const currentRole = {
  company: "Potters Tech",
  product: "Bumigram",
  title: "Backend Developer, part-time",
  period: "Oct 2026 – present",
  place: "Remote",
  context:
    "Bumigram is a street-level imagery platform: 360° and flat photos captured along roads, anonymised, and served on a map for clients to review. I build most of the admin side of its FastAPI backend and work on the privacy pipeline, taking each feature from a ClickUp task to a reviewed pull request deployed with Docker Compose.",
  facts: [
    { value: "40", label: "pull requests merged since October" },
    { value: "22", label: "features and fixes delivered from the roadmap" },
    { value: "~2 s", label: "map tile load for a 2.4M-image group, down from a 30 s timeout" },
  ],
  areas: [
    {
      title: "Privacy pipeline",
      summary: "Detect and blur faces and licence plates before any photo is published.",
      points: [
        "Built distributed detection workers that run on any laptop or GPU server. They claim images from a coordinator API with PostgreSQL SKIP LOCKED and heartbeated leases, so no image is processed twice and a stale result can never overwrite a newer one.",
        "Added CUDA execution with automatic CPU fallback, shipped as a single Docker image.",
        "Created a model registry with ONNX adapters for YuNet face and YOLOv9 plate detection, plus detection presets for flat photos and 360° panoramas, including seam-aware detection and a cubemap preset that runs high-accuracy models on each view.",
        "Built Blur Arena, an internal tool for comparing models and confidence thresholds on real imagery, then the admin workflow that blurs approved images and publishes them.",
      ],
    },
    {
      title: "Imagery map and tracks",
      summary: "Let staff find any photo, see where it was taken, and follow the drive.",
      points: [
        "Admin imagery map served as vector tiles from PostGIS, with coordinate and image-ID search and a 360° panorama viewer.",
        "Track search with a GeoJSON preview of the capture path, and rebuilt tracks so Previous and Next follow the actual route driven.",
        "Group and tag filters that outline coverage on the map. Reworked the tile queries for groups over 100k images so the largest group loads instead of taking the backend down.",
      ],
    },
    {
      title: "Curation tools",
      summary: "Turn raw model output into clean data the operations team can trust.",
      points: [
        "Object-category management, including replacing one category with another across every detection.",
        "Detection curation: edit boxes and labels, add missed objects by hand, and move image to image without losing your place.",
        "Unique objects: link the same real-world object across photos so it is counted once. Rebuilt the page with a progress map, 360° viewers side by side, ranked match suggestions, keyboard shortcuts and multi-step undo.",
      ],
    },
    {
      title: "Platform, security and payments",
      summary: "The groundwork that keeps a small team's production system dependable.",
      points: [
        "Staff login built from scratch: bcrypt password hashes, database-backed sessions, HttpOnly SameSite=Strict cookies and protection against cross-origin writes.",
        "Stripe invoicing: admins create one-off payment links with itemised line items, sync payment status and cancel links.",
        "A public Contact Us API with Redis-backed rate limiting and admin moderation.",
        "Persistent backend logs across redeploys, a dashboard for storage cache and catalogue workload, scheduled database backups with retention, and consistent conventions across the admin API.",
      ],
    },
  ] satisfies WorkArea[],
  stack: [
    "Python",
    "FastAPI",
    "PostgreSQL",
    "PostGIS",
    "Redis",
    "Docker Compose",
    "ONNX Runtime",
    "Ultralytics YOLO",
    "OpenCV",
    "CUDA",
    "S3-compatible storage",
    "Stripe API",
    "MapLibre",
    "JavaScript",
  ],
};

export const earlierRoles = [
  {
    title: "Web Development Intern",
    company: "Innovate Intern",
    period: "Dec 2024 – Jan 2025",
    summary:
      "Built ConvoManage, a conference-management prototype in React, TypeScript and Supabase, with email sign-in, an organiser dashboard and PostgreSQL-backed create and edit flows.",
    href: "https://github.com/Triplejw/ConvoManage",
  },
  {
    title: "AI and Machine Learning Intern",
    company: "Innovate Intern",
    period: "May – Jun 2024",
    summary:
      "Trained and evaluated a YOLOv8 licence-plate detector on a Roboflow dataset: 100-epoch training, weight selection and frame-by-frame inference on video.",
    href: "https://github.com/Triplejw/LicensePlate-Detection-YOLOv8",
  },
];

export const featuredProject = {
  name: "EduSync",
  tagline: "A learning app that runs its AI on a local machine instead of the cloud",
  description:
    "Teachers upload notes and slides. A FastAPI server on local hardware reads them with OCR and uses a 4-bit quantised Llama 3 8B to write summaries, flashcards and quizzes. The React Native app estimates attention from head pose during quizzes and scores engagement from scrolling behaviour with signal processing (FIR filtering, zero-crossing rate, FFT).",
  outcome:
    "My B.Tech final-year project, published at IEEE AIMLA 2026. In a 21-person pilot, the engagement score correlated positively with quiz results.",
  stack: ["Python", "FastAPI", "Llama 3", "EasyOCR", "MediaPipe", "React Native", "SQLite"],
  code: "https://github.com/Triplejw/EduSync",
  paper: "https://doi.org/10.1109/AIMLA67915.2026.11522309",
};

export const projects = [
  {
    name: "PulseMix",
    description:
      "A browser audio workbench. One C++ engine compiles to WebAssembly for real-time playback and runs natively for export, with waveforms, a live spectrum, mid/side width and three-band EQ. Built and tested in multi-stage Docker images with CI.",
    stack: ["C++", "WebAssembly", "TypeScript", "React", "Docker"],
    href: "https://github.com/Triplejw/PulseMix",
  },
  {
    name: "Smart Expense API",
    description:
      "A small REST API done properly: strict Pydantic validation, generated OpenAPI docs, contract tests and 100% line coverage enforced in the test run.",
    stack: ["Python", "FastAPI", "Pydantic", "pytest"],
    href: "https://github.com/Triplejw/diligent-expense-tracker-api",
  },
  {
    name: "Image Caption Generator",
    description:
      "Writes captions for photos. A ResNet-50 encoder feeds an LSTM decoder with Bahdanau attention over a 7×7 feature grid, scored with BLEU on Flickr8k and served through a Gradio interface.",
    stack: ["PyTorch", "ResNet-50", "LSTM", "Gradio"],
    href: "https://github.com/Triplejw/image-caption-generator",
  },
];

export const skills = [
  {
    group: "Backend",
    items: ["Python", "FastAPI", "REST API design", "PostgreSQL", "PostGIS", "SQL", "Redis", "Authentication and sessions", "Stripe"],
  },
  {
    group: "Infrastructure",
    items: ["Docker", "Docker Compose", "Linux", "Caddy", "S3-compatible storage", "CUDA", "Git and GitHub"],
  },
  {
    group: "Computer vision and ML",
    items: ["PyTorch", "Ultralytics YOLO", "ONNX Runtime", "OpenCV", "InsightFace", "Hugging Face", "Local LLM inference"],
  },
  {
    group: "Also comfortable with",
    items: ["TypeScript", "JavaScript", "React", "React Native", "C++", "MapLibre"],
  },
];

export const education = {
  degree: "B.Tech, Electronics and Communication Engineering",
  school: "Karunya Institute of Technology and Sciences, Coimbatore",
  period: "2022 – 2026",
};

export const publication = {
  title: "EduSync: DSP-Based Engagement Modeling and Vision Analytics in an Edge-Deployed LMS",
  venue: "4th International Conference on Artificial Intelligence and Machine Learning Applications (AIMLA), IEEE, 2026",
  href: "https://doi.org/10.1109/AIMLA67915.2026.11522309",
};

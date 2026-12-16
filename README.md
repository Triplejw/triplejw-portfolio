# Joshua JJ Wonder, portfolio

Source for [triplejw.in](https://www.triplejw.in), the portfolio of Joshua JJ Wonder
(TripleJW), a software engineer focused on backend development.

## What's on the page

1. Hero: who Joshua is, a short summary, and a terminal that types out a session
   (`hero.terminal`) and then takes commands (`help`, `projects`, `resume`, `email`, `theme dark`, ...)
2. What I work on: four skill areas in plain language, with the tools for each
3. Experience: one short entry per role
4. Projects, each with a screenshot or a small "how it works" diagram
5. On GitHub: the contribution calendar, refreshed daily
6. Education and credentials, contact (with a copy-email button)

Hovering a tool chip highlights everywhere that tool is used.

Light and dark themes (follows the system, with a toggle). The resume download
is `public/Joshua-JJ-Wonder-Resume.pdf`; replace that file to update it.

## Brand

The TripleJW mark is one unbroken line where the J's stem runs straight into a W,
giving three equal peaks (Triple J W), in a rounded telemetry blue gradient tile.
Its path lives in [`app/brand.ts`](app/brand.ts) and feeds the header logo, the
Apple touch icon and the social card; `app/icon.svg` (the favicon) repeats it, so
change both together. On load the line draws itself, and it retraces on hover.

## Stack

Next.js 16 (App Router, static with a daily refresh for the GitHub section), React 19, TypeScript, hand-written CSS,
Chakra Petch, IBM Plex Sans and IBM Plex Mono via `next/font`, with a telemetry blue
glass theme. Motion is GSAP (ScrollTrigger, SplitText, ScrambleText, DrawSVG) in
[`app/components/Motion.tsx`](app/components/Motion.tsx); it is off under reduced motion. Deployed on Vercel from `main`. Earlier designs are tagged `v1-stable` and `v2-stable`.

## Editing content

All copy lives in [`app/content.ts`](app/content.ts): add a role to
`experience`, a project to `projects`, or set `availability` to `null` to hide it.
Markup is in [`app/page.tsx`](app/page.tsx), the theme toggle in
[`app/components/ThemeToggle.tsx`](app/components/ThemeToggle.tsx), and styles in
[`app/globals.css`](app/globals.css). The social card is drawn by
[`app/og-card.tsx`](app/og-card.tsx) with the fonts in `app/og-fonts`.

- Terminal commands: [`app/components/terminal-commands.ts`](app/components/terminal-commands.ts) (answers come from `content.ts`).
- Project visuals: set `visual` on a project to a screenshot in `public/projects/` or a diagram from
  [`app/components/ProjectDiagram.tsx`](app/components/ProjectDiagram.tsx).
- GitHub section: [`app/components/GitHubActivity.tsx`](app/components/GitHubActivity.tsx) reads the public
  contribution calendar for `profile.githubUser` (private contributions count when that's enabled on GitHub).
  If GitHub can't be reached, the section hides itself.

## Local development

Requires Node.js 22 and pnpm 11.

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm test    # lint + production build
```

## Deployment

Pushing to `main` triggers a production deploy through the Vercel GitHub integration.

The design and content plan is in [`plan.md`](plan.md).

# Portfolio v3 plan

Branch: `v3` (from `v2-stable`). Nothing merges to `main` until Joshua approves the Vercel preview.
Rollback points: `v1-stable` (original blue design) and `v2-stable` (telemetry blue glass, live now).

## Goals

Make the site more memorable to recruiters and engineers without making it harder to skim.
Every addition must be backed by real data or work, keep working without JavaScript where
it matters, respect reduced motion, and need no regular manual updates.

## 1. Quick wins

| # | Change | Where |
|---|--------|-------|
| 1.1 | **Dark glass fix**: lighter panes, rim light on the glass edges (a gradient border that catches light), brighter orbs, faint grain so the blur shows. Light mode gets the same rim, at a lower strength. | `globals.css`, glass block |
| 1.2 | **Cursor spotlight**: a soft glow follows the pointer inside skill and project cards. Pointer devices only, off under reduced motion. | `components/Spotlight.tsx`, CSS |
| 1.3 | **Skill tracing**: hovering a tool chip lights up the same tool everywhere (skills, experience, projects) and outlines each card that uses it. Hover only, so keyboard users get no extra tab stops. | `components/ToolTrace.tsx`, `data-tool` on chips |
| 1.4 | **Branded social card**: Chakra Petch headline and IBM Plex Mono lines in the OG and Twitter images, from bundled font files (OFL). Shared renderer so both images stay in step. | `app/og-card.tsx`, `app/og-fonts/` |
| 1.5 | **Copy email**: a Copy button beside the contact email, and a small toast ("Email copied") that announces itself to screen readers. The terminal reuses the toast. | `components/CopyEmail.tsx`, `components/Toaster.tsx` |

## 2. Interactive terminal

After the scripted session finishes, the prompt becomes a real input.

- Commands: `help`, `whoami`, `about`, `skills`, `experience`, `projects`, `github`, `linkedin`, `resume`, `email`, `theme [light|dark]`, `ls`, `cat <file>`, `echo`, `date`, `history`, `clear`, and a polite `sudo` joke.
- All answers come from `content.ts`, so the terminal never goes out of date.
- Up and down arrows walk through history; Tab completes commands; clicking the terminal focuses the input; it is never focused on page load.
- Accessibility: the input has a label, new output goes to a polite live region, and the scripted part stays `aria-hidden` with the full text on the figure label.
- The body scrolls inside a max height, so long output never pushes the page.
- With JavaScript off, the finished scripted session shows as before (no input).

## 3. GitHub activity

A new "On GitHub" section between Projects and Education, refreshed automatically once a day (ISR, `revalidate = 86400`).

- **Contribution calendar**: the last year, from GitHub's public calendar endpoint (`github.com/users/<login>/contributions`), drawn as a theme-coloured grid with the yearly total. Squares fade in column by column when the section scrolls into view.
- **Recently active repos**: public, non-fork repos from the GitHub REST API, sorted by last push, skipping the profile README repo and the repos already shown in Projects (so it shows other work). Up to 4 cards with name, description, language and last-updated month.
- Optional `GITHUB_TOKEN` env var raises the API rate limit; without it, it works unauthenticated.
- If GitHub can't be reached, each part hides itself, and the section disappears if both fail. A build never fails because of GitHub.
- Only the public GitHub username, which the site already links, is sent, and only to GitHub.

## 4. Project visuals

Each project card gets a 16:9 visual at the top.

| Project | Visual |
|---------|--------|
| EduSync | Diagram: notes → OCR → Llama 3 on device → quizzes and summaries; camera → head pose → attention score → teacher dashboard |
| PulseMix | Real screenshot of the workbench (from the PulseMix repo) |
| Smart Expense API | Diagram: request → FastAPI route → Pydantic validation → store → JSON response, with pytest at 100% line coverage and OpenAPI docs |
| Image Caption Generator | Real screenshot of the Gradio demo (from the repo) |

Diagrams are inline SVG drawn with theme tokens, so they match light and dark, with a slow dash flow along the arrows. Screenshots use `next/image`, are lazy-loaded and have alt text. Every diagram fact comes from that project's README.

## 5. Checks before the preview

- `pnpm test` (lint and build) passes.
- Screenshots in light and dark, desktop and mobile, of the hero, terminal, projects, GitHub section and contact.
- Try the terminal's commands in headless Chrome.
- The ISR page still prerenders, with the GitHub data present in the HTML.

## 6. Later (not in this round)

- Vercel Analytics, a footer link to the source, a Lighthouse pass, and a reduced blur on low-end mobiles.
- An EduSync case-study page.

## 7. Review changes (2026-12-15)

- Removed the "Used in N places" tip on tool chips; the tracing highlight stays.
- Removed the "Recently updated" repos list; the section is now the contribution calendar only.
- The calendar already includes private contributions (Bumigram commits and pull requests), so it needs no change.

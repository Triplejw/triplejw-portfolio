# Portfolio rework plan

Full rebuild of triplejw-portfolio.vercel.app. Scrap the old page, content and
visual system; ship a fresh site whose first screen tells a recruiter what
Joshua does today.

## 1. Why the old site fails

- Leads with research ("Turning AI research into practical products",
  ρ 0.484 correlation in the hero). A recruiter can't tell what job he does.
- Current role (backend developer on Bumigram at Potters Tech) is missing entirely.
- Template tells everywhere: mono ALL-CAPS labels, 01/02/03 numbering on
  non-sequences, `↗` arrows on every link, "PROFILE.SYS" chrome, profile photo.
- Carries dead scaffolding: vinext/Cloudflare build, Drizzle DB, worker,
  ChatGPT auth helper. None of it is used by the Vercel deploy.

## 2. Sources used

| Source | What it gave |
| --- | --- |
| Old site + résumé PDF | Education, internships, publication, project list |
| GitHub profile + public repo READMEs | Bio ("Backend Developer @ Potters Maps"), accurate project facts |
| potterstech/bumigram (git + gh, since 2026-10-01) | 145 commits, 40 merged PRs (Oct 5 – Dec 14), stack, features |
| ClickUp | 22 completed tasks assigned to Joshua, matching the PRs |
| Slack #imageview-tech | Impact detail (2.4M-image group: tile timeout → ~2 s), how work is reviewed and deployed |
| LinkedIn | Blocked to automated access (HTTP 999). Not used |
| anthropics/skills `frontend-design`, heydamir/unslop (30k★) | Design process and anti-template checklist |

## 3. Positioning

**Backend developer** first (Python, FastAPI, PostgreSQL/PostGIS, Docker),
with computer vision as the differentiator, and ECE + an IEEE paper as
supporting proof. Research moves down to a project, not the headline.

Audience: recruiters and engineering managers scanning for ~30 seconds.
Primary job of the page: prove he ships production backend work, with specifics.

## 4. Content outline

1. **Hero**: name, one-line role, a paragraph naming the employer, product and
   stack. Actions: Email (primary), GitHub. Résumé in the nav.
2. **Experience, Potters Tech / Bumigram**: context paragraph, three
   facts (40 PRs merged, 22 tasks shipped, 2.4M-image group in ~2 s), then four
   areas of shipped work:
   - Privacy pipeline (distributed detection workers, SKIP LOCKED leases,
     CUDA fallback, model registry, 360° presets, Blur Arena, blur and publish)
   - Imagery map and tracks (MVT tiles, track search, rebuilt tracks,
     group/tag filters, large-group tile rework)
   - Curation tools (object categories, detections curation, unique objects)
   - Platform, security, payments (admin auth, Stripe invoices, Contact API
     with Redis rate limit, persistent logs, backups, API conventions)
   - Earlier: two Innovate Intern internships.
3. **Projects**: EduSync (featured, with paper), PulseMix, Smart Expense
   API, Image Caption Generator. Link to GitHub for the rest.
4. **Skills**, grouped by what he has used, not a logo wall.
5. **Education and publication**.
6. **Contact**.

Confidentiality: private repo, so no internal URLs, env details, client names
or code. Feature-level descriptions only, as on a résumé.

## 5. Design direction

- **Product**: a portfolio for a backend developer who builds the services
  behind a street-level imagery map.
- **Character**: exact, calm, quietly technical.
- **World**: survey maps: street grids, capture tracks, geotagged photo points.
- **Moment**: the hero map, an SVG street grid with a capture track drawn in
  the accent, photo points along it, and one selected point showing a photo
  with blurred face and plate boxes. It illustrates the actual work.
- **Signature**: the track node (accent dot on a line), reused only on
  the experience timeline.

Tokens:

| Role | Value |
| --- | --- |
| Paper (bg) | `#F6F7F5` |
| Surface | `#FFFFFF` |
| Ink (text) | `#16202E` |
| Secondary text | `#4A5567` |
| Muted text | `#6B7585` |
| Hairline | `rgba(22,32,46,.10)` |
| Accent (track blue) | `#2448C8` |

Type: Schibsted Grotesk only (400/500/600), sentence case, tabular numbers.
No mono labels, no italics for emphasis.

Layout: asymmetric split hero (text left, map right). Long-form content is left-aligned,
max ~68ch. Sections use whitespace and a few hairlines, not card grids.

Motion: a single moment where the track draws in on load. Disabled under `prefers-reduced-motion`.

Avoided on purpose (checked against the skill's list of defaults): cream + terracotta,
black + acid green, broadsheet hairline columns, identical rounded cards,
ALL-CAPS eyebrows, middle-dot meta strings, `→`/`↗` link arrows, numbering on
things that aren't sequences, and the profile photo (per Joshua's request).

## 6. Engineering

- Keep Next.js 16 + React 19 + TypeScript on Vercel (static render).
- Remove: vinext/Cloudflare build, Drizzle, `db/`, `worker/`, `examples/`,
  `build/`, `.openai/`, ChatGPT auth helper, profile photos, stock SVGs, and their deps.
- Static `metadataBase` (no `headers()` → page can be prerendered).
- New generated OG image (`app/opengraph-image.tsx`) and favicon.
- Content lives in `app/content.ts`, separate from markup, for easy updates.
- Accessibility: semantic landmarks, skip link, visible focus, AA contrast,
  responsive to 360 px.

## 7. Steps

- [x] Research sources, write this plan
- [x] Remove old scaffolding and assets
- [x] Write content module
- [x] Build layout, page, styles, OG image, favicon
- [x] `pnpm lint` + `pnpm build`, screenshot desktop and mobile, critique, fix
- [x] Update README
- [x] Commit, push to `main` (Vercel Git integration deploys production)
- [x] Verify the live URL

## 8. Open items for Joshua

- Résumé PDF is outdated (no Potters Tech role) and includes the photo.
  Still linked for now; replace it with an updated PDF.
- Employer name: GitHub bio says "Potters Maps", the org is Potters Tech. Site uses Potters Tech.
- "Open to full-time roles" line: confirm this is still true.
- Confirm you're comfortable naming Bumigram and the feature-level detail shown.

## 9. Revision 2 (2026-12-15, Joshua's feedback)

- Make the site an evergreen skeleton: the hero says who Joshua is, not his current job.
- Remove the map illustration and all domain-specific depth (PR counts, internals).
- Experience: one-line summary plus 1–4 plain bullets per role, taken from the
  new résumé (`Experienced_Resume.pdf`, now the downloadable PDF).
- New "What I work on" section: skill areas in plain terms plus tools.
- Soft load-in of the hero (one staggered fade, off under reduced motion).
- Dark mode: follows the system, toggle in the header, no flash on load.
- Copy written with coreyhaines31/marketingskills `copywriting` (no AI tells,
  only supportable claims, using the résumé's own voice).
- Canonical URL is now https://www.triplejw.in.

## 10. Revision 3 (2026-12-15)

- Hero visual: Joshua chose a live terminal from four options (request flow,
  terminal, giant name, ambient background). It types a short session once on
  load; the text lives in `hero.terminal` in `app/content.ts`. Without
  JavaScript or with reduced motion, the finished session shows straight away.
- Degree corrected to "B.Tech, Electronics and Communication Engineering".

## 11. Revision 4 (2026-12-15)

- Hero copy: greeting, then "Software engineer" over a gradient
  "Backend, DevOps & AI" line (content: `hero.greeting`, `hero.role`, `hero.domains`).
- Logo: `</>` in a blue-to-teal gradient tile (`app/components/Logo.tsx`), also the favicon and social card.
- Motion: sections fade up on scroll (`ScrollReveal`), cards lift on hover,
  the current role's dot pulses, the contact panel's light drifts, and the gradient flows slowly.
  All of it is off under reduced motion, and nothing is hidden without JavaScript.

## 13. Experiment 2: "Pit wall" (branch `experiment-2`, from `v1-stable`)

- Character: precise, fast engineering telemetry; racing green with brass.
- Colour: light paper #F1F3EE, ink #10231C, accent #0F6B4B, gradient green to brass.
  Dark paper #0B1511, ink #EAF1EC, accent mint #4FDC9F, gradient mint to gold #E8C25A.
- Type: Chakra Petch for headings, role and card titles and the wordmark; IBM Plex Sans for body;
  IBM Plex Mono for labels and the terminal.

## 15. Experiment 4: "Telemetry blue" (branch `experiment-4`, from `experiment-2`)

- Keeps experiment 2's type (Chakra Petch, IBM Plex Sans, IBM Plex Mono); replaces the green and brass.
- Colour: cool steel graphite with an electric cyan to cobalt accent, like a race HUD or monitoring dashboard.
  Light paper #F2F4F7, ink #0E1726, accent #0A6EA8, gradient #0A78B4 to #3346D3.
  Dark paper #0A0E15, ink #E8EDF5, accent #4CC9FF, gradient #3FD0FF to #7B8CFF.

## 16. Experiment 5: "Glass" (branch `experiment-5`, from `experiment-4`)

- Same palette and type as experiment 4, plus a glass layer (one CSS block, "Glass (experiment 5)").
- Fixed, slowly drifting cyan, cobalt and periwinkle light orbs behind the page.
- Frosted, translucent panes (backdrop blur, hairline light edge, top highlight) for the header,
  skill and project cards, tool chips, quiet buttons, the terminal (smoked glass) and the contact panel.
- Projects become cards so they share the glass treatment.

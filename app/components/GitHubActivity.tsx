// Server component: fetched at build time and refreshed once a day (ISR).
// If GitHub can't be reached, each part hides itself; the build never fails.

import { githubActivity, profile, projects } from "../content";

const DAY = 60 * 60 * 24;

type Day = { date: string; level: number; count: number };
type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
  url: string;
};

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  "Jupyter Notebook": "#da5b0b",
  "C++": "#f34b7d",
  C: "#555555",
  CSS: "#663399",
  HTML: "#e34c26",
  Dart: "#00b4ab",
  Go: "#00add8",
  Rust: "#dea584",
  Shell: "#89e051",
};

const headers = { "User-Agent": "portfolio-site" };

async function getCalendar(user: string): Promise<Day[] | null> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, { headers, next: { revalidate: DAY } });
    if (!res.ok) return null;
    const html = await res.text();

    const counts = new Map<string, number>();
    for (const match of html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>\s*(No|\d+) contributions?/g)) {
      counts.set(match[1], match[2] === "No" ? 0 : Number(match[2]));
    }

    const days: Day[] = [];
    for (const [cell] of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
      const date = cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
      const level = cell.match(/data-level="(\d)"/)?.[1];
      const id = cell.match(/id="(contribution-day-component-[\d-]+)"/)?.[1];
      if (date && level) days.push({ date, level: Number(level), count: (id && counts.get(id)) || 0 });
    }

    days.sort((a, b) => a.date.localeCompare(b.date));
    return days.length > 300 ? days : null;
  } catch {
    return null;
  }
}

async function getRepos(user: string): Promise<Repo[] | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
      headers: {
        ...headers,
        Accept: "application/vnd.github+json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      next: { revalidate: DAY },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      pushed_at: string;
      html_url: string;
      fork: boolean;
      archived: boolean;
      private: boolean;
    }[];

    const featured = new Set(
      projects.flatMap((p) => p.links.map((l) => l.href.toLowerCase().replace(/\/$/, ""))),
    );
    const skip = new Set([user.toLowerCase(), ...githubActivity.exclude.map((name) => name.toLowerCase())]);

    return data
      .filter((r) => !r.fork && !r.archived && !r.private)
      .filter((r) => !skip.has(r.name.toLowerCase()) && !featured.has(r.html_url.toLowerCase()))
      .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
      .slice(0, 4)
      .map((r) => ({
        name: r.name,
        description: githubActivity.descriptions[r.name] ?? r.description,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
        url: r.html_url,
      }));
  } catch {
    return null;
  }
}

const monthYear = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
const monthShort = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const dayLong = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function Calendar({ days }: { days: Day[] }) {
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);

  // Month labels sit above the first week that starts in a new month.
  const months: { label: string; week: number }[] = [];
  days.forEach((day, index) => {
    const week = Math.floor((index + offset) / 7);
    const date = new Date(`${day.date}T00:00:00Z`);
    if (date.getUTCDate() <= 7 && (index + offset) % 7 === 0 && week < weeks - 1) {
      months.push({ label: monthShort.format(date), week });
    }
  });

  return (
    <div className="contrib">
      <div className="contrib-head">
        <p>
          <strong>{total.toLocaleString("en-GB")}</strong> contributions in the last year
        </p>
        <p className="contrib-legend" aria-hidden="true">
          Less
          {[0, 1, 2, 3, 4].map((level) => (
            <i key={level} data-l={level} />
          ))}
          More
        </p>
      </div>
      <div className="contrib-scroll">
        <div
          className="contrib-grid"
          role="img"
          aria-label={`${total} contributions on GitHub from ${dayLong.format(new Date(days[0].date))} to ${dayLong.format(new Date(days[days.length - 1].date))}`}
          style={{ "--weeks": weeks } as React.CSSProperties}
        >
          <div className="contrib-months" aria-hidden="true">
            {months.map((month) => (
              <span key={`${month.label}-${month.week}`} style={{ gridColumn: month.week + 1 }}>
                {month.label}
              </span>
            ))}
          </div>
          <div className="contrib-cells" aria-hidden="true">
            {Array.from({ length: offset }, (_, index) => (
              <b key={`pad-${index}`} />
            ))}
            {days.map((day, index) => (
              <i
                key={day.date}
                data-l={day.level}
                style={{ "--c": Math.floor((index + offset) / 7) } as React.CSSProperties}
                title={`${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${dayLong.format(new Date(day.date))}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export async function GitHubActivity({ step }: { step: (i: number) => React.CSSProperties }) {
  const [days, repos] = await Promise.all([getCalendar(profile.githubUser), getRepos(profile.githubUser)]);
  if (!days && !repos?.length) return null;

  return (
    <section className="section container" id="github" aria-labelledby="github-title">
      <div className="section-head" data-reveal>
        <h2 id="github-title">On GitHub</h2>
        <p>Pulled from GitHub and refreshed every day.</p>
      </div>

      {days && (
        <div className="github-panel" data-reveal>
          <Calendar days={days} />
        </div>
      )}

      {repos && repos.length > 0 && (
        <>
          <h3 className="repos-title" data-reveal>
            Recently updated
          </h3>
          <ul className="repos">
            {repos.map((repo, index) => (
              <li className="repo-card" key={repo.name} data-reveal style={step(index)}>
                <a href={repo.url} target="_blank" rel="noreferrer">
                  <span className="repo-name">{repo.name}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {repo.description && <p>{repo.description}</p>}
                <p className="repo-meta">
                  {repo.language && (
                    <span>
                      <i style={{ background: LANGUAGE_COLORS[repo.language] ?? "var(--ink-3)" }} aria-hidden="true" />
                      {repo.language}
                    </span>
                  )}
                  {repo.stars > 0 && (
                    <span>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
                      </svg>
                      {repo.stars}
                      <span className="sr-only"> stars</span>
                    </span>
                  )}
                  <span>Updated {monthYear.format(new Date(repo.pushedAt))}</span>
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

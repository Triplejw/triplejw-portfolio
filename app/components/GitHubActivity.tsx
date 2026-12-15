// Server component: fetched at build time and refreshed once a day (ISR).
// If GitHub can't be reached, the section hides itself; the build never fails.

import { profile } from "../content";

const DAY = 60 * 60 * 24;

type Day = { date: string; level: number; count: number };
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

export async function GitHubActivity() {
  const days = await getCalendar(profile.githubUser);
  if (!days) return null;

  return (
    <section className="section container" id="github" aria-labelledby="github-title">
      <div className="section-head" data-reveal>
        <h2 id="github-title">On GitHub</h2>
        <p>Pulled from GitHub and refreshed every day.</p>
      </div>
      <div className="github-panel" data-reveal>
        <Calendar days={days} />
      </div>
    </section>
  );
}

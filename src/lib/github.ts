import type { Lang } from '@/i18n/ui';

export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  weekIndex: number; // 0-based column
  dayOfWeek: number; // 0 (Sun) .. 6 (Sat)
}

export interface HeatmapMonthLabel {
  label: string;
  weekIndex: number;
}

export interface ContributionHeatmapData {
  days: HeatmapDay[];
  months: HeatmapMonthLabel[];
  total: number;
  weeksCount: number;
  source: 'github' | 'fallback';
}

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
};

function toLevel(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (max <= 4) return Math.min(4, count) as 1 | 2 | 3 | 4;
  const ratio = count / max;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

function buildGrid(
  rawEntries: Array<{ date: string; count: number }>,
  lang: Lang,
  source: 'github' | 'fallback',
): ContributionHeatmapData {
  const max = rawEntries.reduce((m, d) => (d.count > m ? d.count : m), 0);
  const total = rawEntries.reduce((sum, d) => sum + d.count, 0);

  const days: HeatmapDay[] = [];
  const months: HeatmapMonthLabel[] = [];

  let weekIndex = 0;
  let lastMonth = -1;

  for (let i = 0; i < rawEntries.length; i++) {
    const entry = rawEntries[i];
    const dateObj = new Date(`${entry.date}T00:00:00Z`);
    const dayOfWeek = dateObj.getUTCDay();

    if (i > 0 && dayOfWeek === 0) {
      weekIndex++;
    }

    const month = dateObj.getUTCMonth();
    if (month !== lastMonth) {
      const prev = months[months.length - 1];
      if (!prev) {
        months.push({ label: MONTHS[lang][month], weekIndex });
      } else if (weekIndex - prev.weekIndex >= 2) {
        months.push({ label: MONTHS[lang][month], weekIndex });
      } else if (months.length === 1 && prev.weekIndex === 0) {
        // First week started near month-end; replace the tiny stub with the full upcoming month
        months[0] = { label: MONTHS[lang][month], weekIndex };
      }
      lastMonth = month;
    }

    days.push({
      date: entry.date,
      count: entry.count,
      level: toLevel(entry.count, max),
      weekIndex,
      dayOfWeek,
    });
  }

  const weeksCount = weekIndex + 1;
  // Avoid clipping a 1-column stub label on the far-right edge
  if (months.length > 1 && weeksCount - months[months.length - 1].weekIndex < 2) {
    months.pop();
  }

  return {
    days,
    months,
    total,
    weeksCount,
    source,
  };
}

/** Deterministic calm fallback for offline/local builds without GITHUB_TOKEN */
function generateCalmFallback(weeks = 26): Array<{ date: string; count: number }> {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const totalDays = weeks * 7 + today.getUTCDay() + 1;
  const start = new Date(today);
  start.setUTCDate(today.getUTCDate() - (totalDays - 1));

  const entries: Array<{ date: string; count: number }> = [];
  for (let i = 0; i < totalDays; i++) {
    const d = new Date(start);
    d.setUTCDate(start.getUTCDate() + i);
    const iso = d.toISOString().slice(0, 10);
    // Deterministic hash from date string so SSR/static output is stable
    let h = 2166136261;
    for (let c = 0; c < iso.length; c++) {
      h ^= iso.charCodeAt(c);
      h = Math.imul(h, 16777619);
    }
    const n = (h >>> 0) % 100;
    const isWeekend = d.getUTCDay() === 0 || d.getUTCDay() === 6;
    const count = isWeekend
      ? n < 55
        ? 0
        : n < 82
          ? 2
          : 5
      : n < 24
        ? 0
        : n < 52
          ? 2
          : n < 78
            ? 5
            : n < 92
              ? 9
              : 14;
    entries.push({ date: iso, count });
  }
  return entries;
}

export async function fetchGithubHeatmap(
  username: string,
  lang: Lang,
  weeks = 26,
): Promise<ContributionHeatmapData> {
  const token = import.meta.env.GITHUB_TOKEN as string | undefined;

  // 1. Official GitHub GraphQL API when GITHUB_TOKEN is provided (recommended in Cloudflare Pages)
  if (token) {
    try {
      const to = new Date();
      const from = new Date(to);
      from.setUTCDate(to.getUTCDate() - weeks * 7);

      const query = `
        query($login: String!, $from: DateTime!, $to: DateTime!) {
          user(login: $login) {
            contributionsCollection(from: $from, to: $to) {
              contributionCalendar {
                weeks {
                  contributionDays {
                    date
                    contributionCount
                  }
                }
              }
            }
          }
        }
      `;

      const res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'User-Agent': 'ingcapadev-personal-website',
        },
        body: JSON.stringify({
          query,
          variables: {
            login: username,
            from: from.toISOString(),
            to: to.toISOString(),
          },
        }),
      });

      if (res.ok) {
        const json = (await res.json()) as {
          data?: {
            user?: {
              contributionsCollection?: {
                contributionCalendar?: {
                  weeks?: Array<{
                    contributionDays: Array<{ date: string; contributionCount: number }>;
                  }>;
                };
              };
            };
          };
        };

        const rawWeeks =
          json.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? [];
        const flat = rawWeeks.flatMap((w) =>
          w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })),
        );
        if (flat.length > 0) {
          return buildGrid(flat, lang, 'github');
        }
      }
    } catch {
      // Fall through to public API / fallback
    }
  }

  // 2. Public contributions endpoint fallback (no token needed, 4s timeout)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { signal: controller.signal },
    );
    clearTimeout(timeout);

    if (res.ok) {
      const data = (await res.json()) as {
        contributions?: Array<{ date: string; count: number }>;
      };
      if (data.contributions && data.contributions.length > 0) {
        const sliceCount = weeks * 7 + 7;
        const recent = data.contributions.slice(-sliceCount);
        return buildGrid(recent, lang, 'github');
      }
    }
  } catch {
    // Fall through to calm deterministic fallback
  }

  return buildGrid(generateCalmFallback(weeks), lang, 'fallback');
}

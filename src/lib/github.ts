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

export interface ActivitySnapshotEntry {
  date: string;
  count: number;
}

export interface ActivitySnapshot {
  updatedAt: string;
  entries: ActivitySnapshotEntry[];
}

export type ActivitySource = 'github' | 'backup';

export interface LoadedActivitySnapshot {
  snapshot: ActivitySnapshot;
  source: ActivitySource;
}

export interface ContributionHeatmapData {
  days: HeatmapDay[];
  months: HeatmapMonthLabel[];
  total: number;
  weeksCount: number;
  source: ActivitySource;
  updatedAt: string;
}

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
};

const BACKUP_SNAPSHOT_URL = 'https://ingcapadev.com/activity-snapshot.json';
const REQUEST_TIMEOUT_MS = 6000;
const BACKUP_TIMEOUT_MS = 3000;
const MAX_SNAPSHOT_ENTRIES = 400;

const snapshotCache = new Map<string, Promise<LoadedActivitySnapshot | null>>();

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function parseEntries(value: unknown): ActivitySnapshotEntry[] | null {
  if (!Array.isArray(value) || value.length === 0) return null;

  const entries: ActivitySnapshotEntry[] = [];
  for (const item of value) {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) return null;
    const { date, count } = item as Record<string, unknown>;
    if (typeof date !== 'string' || !isValidIsoDate(date)) return null;
    if (typeof count !== 'number' || !Number.isSafeInteger(count) || count < 0) return null;
    entries.push({ date, count });
  }

  entries.sort((a, b) => a.date.localeCompare(b.date));
  if (entries.some((entry, index) => index > 0 && entry.date === entries[index - 1].date)) {
    return null;
  }
  return entries;
}

function hasConsecutiveDates(entries: ActivitySnapshotEntry[]): boolean {
  for (let i = 1; i < entries.length; i++) {
    const previous = new Date(`${entries[i - 1].date}T00:00:00Z`).getTime();
    const current = new Date(`${entries[i].date}T00:00:00Z`).getTime();
    if (current - previous !== 86400000) return false;
  }
  return true;
}

function parseSnapshot(value: unknown): ActivitySnapshot | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;

  const { updatedAt, entries } = value as Record<string, unknown>;
  if (
    typeof updatedAt !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(updatedAt)
  ) {
    return null;
  }
  const updatedDate = new Date(updatedAt);
  if (Number.isNaN(updatedDate.getTime()) || updatedDate.toISOString() !== updatedAt) return null;

  const parsedEntries = parseEntries(entries);
  if (!parsedEntries || parsedEntries.length > MAX_SNAPSHOT_ENTRIES) return null;
  if (!hasConsecutiveDates(parsedEntries)) return null;

  return { updatedAt, entries: parsedEntries };
}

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
  source: ActivitySource,
  updatedAt: string,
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
    updatedAt,
  };
}

async function fetchJson(
  url: string,
  init: RequestInit | undefined,
  timeoutMs: number,
): Promise<unknown | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as unknown;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchGithubGraphqlSnapshot(
  username: string,
  weeks: number,
  token: string,
): Promise<ActivitySnapshot | null> {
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

  const json = (await fetchJson(
    'https://api.github.com/graphql',
    {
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
    },
    REQUEST_TIMEOUT_MS,
  )) as {
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            weeks?: Array<{
              contributionDays?: Array<{ date?: unknown; contributionCount?: unknown }>;
            }>;
          };
        };
      };
    };
  } | null;

  const rawWeeks = json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!Array.isArray(rawWeeks)) return null;

  const rawEntries = rawWeeks.flatMap((week) =>
    Array.isArray(week?.contributionDays)
      ? week.contributionDays.map((day) => ({
          date: day?.date,
          count: day?.contributionCount,
        }))
      : [],
  );

  const entries = parseEntries(rawEntries);
  if (!entries) return null;

  return { updatedAt: new Date().toISOString(), entries };
}

async function fetchPublicApiSnapshot(
  username: string,
  weeks: number,
): Promise<ActivitySnapshot | null> {
  const json = (await fetchJson(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    undefined,
    REQUEST_TIMEOUT_MS,
  )) as { contributions?: unknown } | null;

  const entries = parseEntries(json?.contributions);
  if (!entries) return null;

  const sliceCount = weeks * 7 + 7;
  return {
    updatedAt: new Date().toISOString(),
    entries: entries.slice(-sliceCount),
  };
}

async function fetchBackupSnapshot(): Promise<ActivitySnapshot | null> {
  const json = await fetchJson(
    BACKUP_SNAPSHOT_URL,
    { headers: { Accept: 'application/json' } },
    BACKUP_TIMEOUT_MS,
  );
  if (json === null) return null;
  return parseSnapshot(json);
}

async function loadActivitySnapshotUncached(
  username: string,
  weeks: number,
): Promise<LoadedActivitySnapshot | null> {
  const token = import.meta.env.GITHUB_TOKEN as string | undefined;

  if (token) {
    const graphqlSnapshot = await fetchGithubGraphqlSnapshot(username, weeks, token);
    if (graphqlSnapshot) {
      return { snapshot: graphqlSnapshot, source: 'github' };
    }
  }

  const publicApiSnapshot = await fetchPublicApiSnapshot(username, weeks);
  if (publicApiSnapshot) {
    return { snapshot: publicApiSnapshot, source: 'github' };
  }

  const backupSnapshot = await fetchBackupSnapshot();
  if (backupSnapshot) {
    return { snapshot: backupSnapshot, source: 'backup' };
  }

  return null;
}

export function loadActivitySnapshot(
  username = 'ingcapadev',
  weeks = 26,
): Promise<LoadedActivitySnapshot | null> {
  if (import.meta.env.DEV) {
    return loadActivitySnapshotUncached(username, weeks);
  }

  const key = `${username}:${weeks}`;
  const cached = snapshotCache.get(key);
  if (cached) return cached;

  const pending = loadActivitySnapshotUncached(username, weeks);
  snapshotCache.set(key, pending);
  return pending;
}

export async function loadActivityHeatmap(
  username: string,
  lang: Lang,
  weeks = 26,
): Promise<ContributionHeatmapData | null> {
  const loaded = await loadActivitySnapshot(username, weeks);
  if (!loaded) return null;
  return buildGrid(loaded.snapshot.entries, lang, loaded.source, loaded.snapshot.updatedAt);
}

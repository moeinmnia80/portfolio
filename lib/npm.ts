/**
 * Total npm downloads of a package since the day it was first published.
 *
 * npm has no "all time" endpoint, so this does what the website of npm does: it reads the package's `created`
 * date from the registry, then sums the public download counts from that day until today. The downloads API
 * answers at most 18 months per request, so older packages are summed window by window (in parallel).
 *
 * Fetched on the server and cached for an hour (static pages are rebuilt in the background), so visitors never
 * wait for npm. Returns null while a package is unpublished or when npm is unreachable (one failed window
 * counts as unreachable: a partial sum would be a wrong number): the UI then hides the figure.
 */
export type Downloads = {
  /** every download from `since` until today */
  total: number;
  /** day the package was first published, YYYY-MM-DD */
  since: string;
};

const DAY = 86_400_000;
/** the API refuses ranges longer than 18 months; one year per window stays well inside that */
const WINDOW_DAYS = 365;
/** npm's download statistics start on this day */
const STATS_START = Date.UTC(2015, 0, 10);
const REVALIDATE = 3600;

const ymd = (ms: number) => new Date(ms).toISOString().slice(0, 10);

const getJson = async <T>(url: string): Promise<T | null> => {
  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE },
      signal: AbortSignal.timeout(4000),
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
};

/** Day of the first publish (the package's `created` time in the registry). */
async function firstPublished(name: string): Promise<number | null> {
  const doc = await getJson<{ time?: { created?: string } }>(
    `https://registry.npmjs.org/${name.replace("/", "%2F")}`,
  );
  const created = doc?.time?.created ? Date.parse(doc.time.created) : NaN;
  return Number.isNaN(created) ? null : created;
}

/** [start, end] day windows (UTC midnight, inclusive) that cover from..to. */
const windows = (from: number, to: number) => {
  const out: [number, number][] = [];
  for (let start = from; start <= to; start += WINDOW_DAYS * DAY) {
    out.push([start, Math.min(start + (WINDOW_DAYS - 1) * DAY, to)]);
  }
  return out;
};

export async function getDownloads(
  name: string | undefined,
): Promise<Downloads | null> {
  if (!name) return null;

  const created = await firstPublished(name);
  if (created === null) return null;

  const today = Date.parse(ymd(Date.now()));
  const from = Math.max(Date.parse(ymd(created)), STATS_START);
  if (from > today) return null;

  const counts = await Promise.all(
    windows(from, today).map(async ([a, b]) => {
      const json = await getJson<{ downloads?: number }>(
        `https://api.npmjs.org/downloads/point/${ymd(a)}:${ymd(b)}/${name}`,
      );
      return typeof json?.downloads === "number" ? json.downloads : null;
    }),
  );
  if (counts.some((n) => n === null)) return null;

  return {
    total: (counts as number[]).reduce((sum, n) => sum + n, 0),
    since: ymd(created),
  };
}

export const formatCount = (n: number) =>
  n >= 1_000_000
    ? `${(n / 1_000_000).toFixed(1)}M`
    : n >= 10_000
      ? `${Math.round(n / 1000)}k`
      : n.toLocaleString("en-US");

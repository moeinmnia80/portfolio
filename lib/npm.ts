/**
 * Download counts from the public npm API. Fetched on the server and cached for an hour
 * (static pages are rebuilt in the background), so visitors never wait for npm.
 * Returns null while a package is unpublished or the API is unreachable: the UI then hides the number.
 */
export type Downloads = { month: number; week: number };

const get = async (
  name: string,
  period: "last-week" | "last-month",
): Promise<number | null> => {
  try {
    const res = await fetch(
      `https://api.npmjs.org/downloads/point/${period}/${name}`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(1500),
      },
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { downloads?: number };
    return typeof json.downloads === "number" ? json.downloads : null;
  } catch {
    return null;
  }
};

export async function getDownloads(
  name: string | undefined,
): Promise<Downloads | null> {
  if (!name) return null;
  const [month, week] = await Promise.all([
    get(name, "last-month"),
    get(name, "last-week"),
  ]);
  return month === null && week === null
    ? null
    : { month: month ?? 0, week: week ?? 0 };
}

export const formatCount = (n: number) =>
  n >= 1_000_000
    ? `${(n / 1_000_000).toFixed(1)}M`
    : n >= 10_000
      ? `${Math.round(n / 1000)}k`
      : n.toLocaleString("en-US");

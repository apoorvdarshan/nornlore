/** Public visitor count from visits.apoorvdarshan.com, shown in the page footer. */
export const VISITS_URL = "https://visits.apoorvdarshan.com/v1/nornlore";
export const VISIT_DAY_KEY = "nornlore:visit-day";

/** Only the deployed site counts: never local dev, plain http or loopback hosts. */
export function isDeployedSite(loc: { protocol: string; hostname: string }): boolean {
  return loc.protocol === "https:" && !/^(localhost|127\.|\[::1\])/.test(loc.hostname);
}

/**
 * Counts this browser at most once a day (POST) and otherwise only reads the count (GET). When storage is blocked it
 * reads too, so a browser that can't remember the day can't inflate the number. Resolves to null on any failure, so
 * the caller shows nothing.
 */
export async function loadVisits(): Promise<number | null> {
  try {
    if (!isDeployedSite(window.location)) return null;
    const today = new Date().toISOString().slice(0, 10);
    let counted: boolean;
    try {
      counted = window.localStorage.getItem(VISIT_DAY_KEY) === today;
    } catch {
      counted = true;
    }
    const res = await fetch(VISITS_URL, {
      method: counted ? "GET" : "POST",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const data: { visits?: unknown } | null = await res.json();
    const visits = data?.visits;
    if (typeof visits !== "number" || !(visits > 0)) return null;
    try {
      window.localStorage.setItem(VISIT_DAY_KEY, today);
    } catch {
      /* storage blocked: still show the count */
    }
    return visits;
  } catch {
    return null;
  }
}

let pending: Promise<number | null> | null = null;

/** One request per page load, shared by every counter that mounts (the landing and edition views each have one). */
export function getVisits(): Promise<number | null> {
  if (!pending) pending = loadVisits();
  return pending;
}

export function formatVisits(n: number): string {
  return new Intl.NumberFormat("en-US").format(n) + (n === 1 ? " visitor" : " visitors");
}

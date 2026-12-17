// The website someone types into the sales page's hero box. It rides along
// through sign-up, the activation email, the paywall and onboarding, so
// they only ever type it once (the "paste your site" flow, like PushyCMO's
// ?url=). Kept in the browser only: it is a convenience, never trusted.

export const SITE_KEY = "campeos.siteIntent";

// Cleans what was typed into a link we can show and read. Returns "" for
// anything that isn't a plain http(s) web address with a real-looking
// host. Never returns anything with a scheme other than https/http.
export function normalizeSite(input: string | null | undefined): string {
  let s = (input ?? "").trim();
  if (!s || s.length > 300 || /\s/.test(s)) return "";
  if (!/^https?:\/\//i.test(s)) s = `https://${s.replace(/^\/+/, "")}`;
  let u: URL;
  try {
    u = new URL(s);
  } catch {
    return "";
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return "";
  if (u.username || u.password) return "";
  const host = u.hostname.toLowerCase();
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host)) return "";
  if (host === "localhost" || /^\d+(\.\d+){3}$/.test(host)) return "";
  const path = u.pathname === "/" ? "" : u.pathname;
  return `${u.protocol}//${host}${path}${u.search}`;
}

// "https://www.bloomyoga.com/offer" -> "bloomyoga.com"
export function siteLabel(site: string): string {
  try {
    return new URL(site).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function saveSiteIntent(input: string | null | undefined): string {
  const site = normalizeSite(input);
  if (!site) return "";
  try {
    localStorage.setItem(SITE_KEY, site);
  } catch {
    // Private mode etc. Only a convenience.
  }
  return site;
}

export function loadSiteIntent(): string {
  try {
    return normalizeSite(localStorage.getItem(SITE_KEY));
  } catch {
    return "";
  }
}

export function clearSiteIntent() {
  try {
    localStorage.removeItem(SITE_KEY);
  } catch {
    // ignore
  }
}

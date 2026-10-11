// Reads site content out of a published Google Sheet, so the agency can edit
// prices and visa details in a spreadsheet instead of asking for a code change.
// No database, no admin panel, no credentials: the sheet is published read-only
// and fetched over plain HTTP.
//
// Env var (server-side only; it is a public URL, but there is no reason to ship
// it to the browser):
//   CONTENT_SHEET_URL  the sheet's "Publish to web" link
//
// Unset or unreachable is not an error state — every caller falls back to the
// content committed in the repo, so the site keeps rendering. That means local
// development and CI builds need no env vars at all.

import { parseCsv, type CsvRow } from "./csv";

// How long a fetched tab stays cached. The page itself stays prerendered and is
// regenerated in the background, so an edit in the sheet shows up within the
// hour without the site ever waiting on Google. Must be a literal for Next to
// analyse it statically.
const REVALIDATE_SECONDS = 3600;

// Shared tag, so one `revalidateTag("content", "max")` can refresh every tab at
// once if an on-demand refresh is ever added.
export const CONTENT_CACHE_TAG = "content";

// Accepts whatever "Publish to web" hands over — `/pub`, `/pubhtml`, or an
// `/edit` link pasted by mistake — and returns the `/pub` base to build CSV
// requests from. Returning null (rather than fetching something unexpected)
// keeps a mistyped env var from turning into a broken page.
const publishedBase = (raw: string): string | null => {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }

  if (url.hostname !== "docs.google.com") return null;

  const path = url.pathname.replace(/\/(pubhtml|pub|edit|view)\/?$/, "");
  return `${url.origin}${path}/pub`;
};

/**
 * Fetches one tab of the content sheet as rows keyed by column name.
 *
 * Returns null — never throws, and never an empty array — when the content is
 * unavailable for any reason, which callers read as "use the fallback".
 *
 * @param gid the tab's id, from the `gid=` parameter of its published URL
 */
export const fetchSheetRows = async (gid: string): Promise<CsvRow[] | null> => {
  const configured = process.env.CONTENT_SHEET_URL;
  // Expected in development: fall back silently rather than logging on every
  // render.
  if (!configured) return null;

  const base = publishedBase(configured);
  if (!base) {
    console.error(
      "CONTENT_SHEET_URL is not a docs.google.com published link — using built-in content.",
    );
    return null;
  }

  const url = `${base}?gid=${encodeURIComponent(gid)}&single=true&output=csv`;

  try {
    const response = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS, tags: [CONTENT_CACHE_TAG] },
    });

    if (!response.ok) {
      // Most likely the sheet was unpublished, deleted, or the tab's gid
      // changed.
      console.error(
        `Content sheet gid=${gid} returned ${response.status} — using built-in content.`,
      );
      return null;
    }

    const rows = parseCsv(await response.text());
    if (rows.length === 0) {
      console.error(
        `Content sheet gid=${gid} is empty — using built-in content.`,
      );
      return null;
    }

    return rows;
  } catch (error) {
    console.error(`Content sheet gid=${gid} fetch threw:`, error);
    return null;
  }
};

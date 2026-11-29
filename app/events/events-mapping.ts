import type { EventDate, HomeEvent } from "./events-types";

// Converts Cosmic's events response into the types in events-types.ts. Kept separate from
// events-data.ts (which does the fetching) so it can be unit tested without Cosmic credentials.
// The Cosmic object type and fields this expects are listed in app/events/README.md.

// ---------- Expected Cosmic response shape ----------
// Every metafield is optional: editors can leave fields blank, and Cosmic may send
// "" or leave the key out entirely.

export type CosmicEvent = {
  id: string;
  title: string;
  metadata?: { date?: string | null; flyer_url?: string | null } | null;
};

// Dates are calendar dates, so all display formatting happens in UTC on a Date created
// from the Y/M/D numbers. Reading local getters would shift the day for other time zones.
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const weekdayFormat = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "UTC" });
const fullFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

// ---------- Helpers ----------

/** Calendar date in America/New_York as "YYYY-MM-DD". */
export function todayInNewYork(now: Date = new Date()): string {
  // sv-SE formats as YYYY-MM-DD, and the time zone keeps the day aligned with the
  // audience's calendar rather than the server's.
  return now.toLocaleString("sv-SE", { timeZone: "America/New_York" }).slice(0, 10);
}

type DateParts = { iso: string; year: number; month: number; day: number };

/** Strictly parses a Cosmic date as a real calendar date, or returns null. */
function parseDateOnly(value: string | null | undefined): DateParts | null {
  if (value == null) return null;

  // Cosmic sometimes returns a full ISO timestamp; the day is always the first 10 chars.
  const iso = String(value).slice(0, 10);
  const match = DATE_ONLY.exec(iso);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utc = new Date(Date.UTC(year, month - 1, day));

  // Reject impossible dates like 2026-02-31, which Date.UTC would silently roll over.
  if (utc.toISOString().slice(0, 10) !== iso) return null;

  return { iso, year, month, day };
}

/** Trimmed, single-spaced title; null when blank. */
function eventName(title: string | null | undefined): string | null {
  const name = title == null ? "" : String(title).trim().replace(/\s+/g, " ");
  return name ? name : null;
}

/** Trimmed http(s) URL, or null for blank, malformed, or unsafe schemes. */
function flyerUrl(value: string | null | undefined): string | null {
  const trimmed = value == null ? "" : String(value).trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    return url.protocol === "http:" || url.protocol === "https:" ? trimmed : null;
  } catch {
    return null;
  }
}

/** UTC midnight for a valid YYYY-MM-DD date, used for day comparisons without DST. */
function dayNumber(iso: string): number {
  const [year, month, day] = iso.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

function formatDate(parts: DateParts, today: string): EventDate {
  const utc = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));

  return {
    iso: parts.iso,
    month: monthFormat.format(utc).toUpperCase(),
    day: String(parts.day).padStart(2, "0"),
    weekday: weekdayFormat.format(utc).toUpperCase(),
    full: fullFormat.format(utc),
    // The row shows a "Today" pill next to the weekday; keeping the flag here means the
    // component never has to compare dates (or know about time zones).
    isToday: parts.iso === today,
  };
}

// ---------- Mappers ----------

/** Maps one Cosmic object, or null when it has no usable name or date. */
export function mapEvent(object: CosmicEvent, today: string): HomeEvent | null {
  const name = eventName(object.title);
  if (!name) return null;

  const date = parseDateOnly(object.metadata?.date);
  if (!date) return null;

  return {
    id: object.id,
    name,
    date: formatDate(date, today),
    flyerUrl: flyerUrl(object.metadata?.flyer_url),
  };
}

/** Upcoming events only (date >= today), soonest first. No count cap. */
export function selectUpcomingEvents(objects: CosmicEvent[], today: string): HomeEvent[] {
  const todayNumber = dayNumber(today);

  return objects
    .flatMap((object, index) => {
      const event = mapEvent(object, today);
      return event ? [{ event, index }] : [];
    })
    .filter(({ event }) => dayNumber(event.date.iso) >= todayNumber)
    .sort(
      (a, b) =>
        dayNumber(a.event.date.iso) - dayNumber(b.event.date.iso) || a.index - b.index,
    )
    .map(({ event }) => event);
}

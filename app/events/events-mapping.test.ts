import { describe, expect, it } from "vitest";
import {
  mapEvent,
  selectUpcomingEvents,
  todayInNewYork,
  type CosmicEvent,
} from "./events-mapping";

const TODAY = "2026-03-14";

function object(
  id: string,
  title: string,
  date: string | null | undefined,
  flyer_url?: string | null,
): CosmicEvent {
  return { id, title, metadata: { date, flyer_url } };
}

describe("selectUpcomingEvents", () => {
  it("drops past events and keeps today and tomorrow", () => {
    const events = selectUpcomingEvents(
      [
        object("past", "Yesterday", "2026-03-13"),
        object("today", "Today", TODAY),
        object("tomorrow", "Tomorrow", "2026-03-15"),
      ],
      TODAY,
    );

    expect(events.map((event) => event.id)).toEqual(["today", "tomorrow"]);
  });

  it("sorts soonest first regardless of input order and never caps the count", () => {
    const objects = [
      object("ten", "Ten days", "2026-03-24"),
      object("one", "Tomorrow", "2026-03-15"),
      object("five", "Five days", "2026-03-19"),
      object("two", "Two days", "2026-03-16"),
      object("three", "Three days", "2026-03-17"),
      object("four", "Four days", "2026-03-18"),
      object("six", "Six days", "2026-03-20"),
      object("seven", "Seven days", "2026-03-21"),
    ];

    const events = selectUpcomingEvents(objects, TODAY);

    expect(events).toHaveLength(8);
    expect(events.map((event) => event.id)).toEqual([
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "ten",
    ]);
  });

  it("skips objects with a missing or blank title", () => {
    const missingTitle = { id: "a", metadata: { date: TODAY } } as unknown as CosmicEvent;

    expect(mapEvent(missingTitle, TODAY)).toBeNull();
    expect(mapEvent(object("b", "   ", TODAY), TODAY)).toBeNull();
    expect(selectUpcomingEvents([missingTitle, object("b", "", TODAY)], TODAY)).toEqual([]);
  });

  it("skips objects with a missing, malformed, or impossible date", () => {
    const dates = [undefined, null, "", "not a date", "2026-3-14", "2026-02-31", "2026-13-01"];

    for (const date of dates) {
      expect(mapEvent(object("x", "Event", date), TODAY)).toBeNull();
    }
  });

  it("collapses whitespace in the title", () => {
    const event = mapEvent(object("a", "  Pitch   Night:  Fall  ", TODAY), TODAY);

    expect(event?.name).toBe("Pitch Night: Fall");
  });
});

describe("flyer_url", () => {
  it("trims a valid https URL and keeps it", () => {
    const event = mapEvent(
      object("a", "Event", TODAY, " https://example.com/flyer.pdf "),
      TODAY,
    );

    expect(event?.flyerUrl).toBe("https://example.com/flyer.pdf");
  });

  it("accepts http URLs", () => {
    const event = mapEvent(object("a", "Event", TODAY, "http://example.com/flyer"), TODAY);

    expect(event?.flyerUrl).toBe("http://example.com/flyer");
  });

  it("rejects javascript:, ftp:, blank, and malformed URLs", () => {
    for (const url of ["javascript:alert(1)", "ftp://example.com/flyer.pdf", "", "   ", "not a url"]) {
      const event = mapEvent(object("a", "Event", TODAY, url), TODAY);
      expect(event?.flyerUrl).toBeNull();
    }
  });

  it("is null when the field is missing", () => {
    const event = mapEvent(object("a", "Event", TODAY), TODAY);
    expect(event?.flyerUrl).toBeNull();
  });
});

describe("date display parts", () => {
  it("formats an ISO timestamp the same as a date-only value", () => {
    const fromTimestamp = mapEvent(
      object("a", "Event", "2026-03-14T00:00:00.000Z"),
      TODAY,
    );
    const fromDateOnly = mapEvent(object("b", "Event", "2026-03-14"), TODAY);

    expect(fromTimestamp?.date).toEqual({
      iso: "2026-03-14",
      month: "MAR",
      day: "14",
      weekday: "SATURDAY",
      full: "March 14, 2026",
      isToday: true,
    });
    expect(fromDateOnly?.date).toEqual(fromTimestamp?.date);
  });

  it("pads single-digit days", () => {
    const event = mapEvent(object("a", "Event", "2026-04-04"), "2026-03-14");

    expect(event?.date.day).toBe("04");
  });

  it("marks only the event happening today with isToday", () => {
    const events = selectUpcomingEvents(
      [
        object("today", "Today", TODAY),
        object("later", "Later", "2026-03-15"),
        object("next-month", "Next month", "2026-04-12"),
      ],
      TODAY,
    );

    expect(events[0].date.isToday).toBe(true);
    expect(events[0].date.month).toBe("MAR");
    expect(events[1].date.isToday).toBe(false);
    expect(events[1].date.month).toBe("MAR");
    expect(events[2].date.isToday).toBe(false);
    expect(events[2].date.month).toBe("APR");
  });
});

describe("todayInNewYork", () => {
  it("returns a YYYY-MM-DD calendar date", () => {
    expect(todayInNewYork()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import EventsSection from "./EventsSection";
import type { HomeEvent } from "./events-types";

afterEach(cleanup);

function event(index: number, overrides: Partial<HomeEvent> = {}): HomeEvent {
  const day = String(index).padStart(2, "0");

  return {
    id: `event-${index}`,
    name: `Event ${index}`,
    date: {
      iso: `2026-12-${day}`,
      month: "DEC",
      day,
      weekday: "WEDNESDAY",
      full: `December ${index}, 2026`,
      isToday: false,
    },
    flyerUrl: `https://example.com/flyer-${index}.pdf`,
    ...overrides,
  };
}

const manyEvents = [1, 2, 3, 4, 5, 6].map((index) => event(index));

describe("EventsSection", () => {
  it("shows four rows and a closed See more toggle", () => {
    render(<EventsSection events={manyEvents} />);

    expect(screen.getByRole("heading", { level: 2, name: "Upcoming Events" })).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);

    const toggle = screen.getByRole("button", { name: "See more" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(toggle.getAttribute("aria-controls")).toBe("events-list");
  });

  it("expands to every row and collapses again", async () => {
    const user = userEvent.setup();
    render(<EventsSection events={manyEvents} />);

    await user.click(screen.getByRole("button", { name: "See more" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(6);

    const toggle = screen.getByRole("button", { name: "See less" });
    expect(toggle.getAttribute("aria-expanded")).toBe("true");

    await user.click(toggle);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByRole("button", { name: "See more" })).toBeTruthy();
  });

  it("has no toggle when every event already fits", () => {
    render(<EventsSection events={[1, 2, 3, 4].map((index) => event(index))} />);

    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
  });

  it("shows the empty state instead of a list", () => {
    render(<EventsSection events={[]} />);

    expect(screen.getByText("No upcoming events — check back soon.")).toBeTruthy();
    expect(screen.queryByRole("list")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("marks only today's event and keeps every month", () => {
    const today = event(1);
    today.date = { ...today.date, isToday: true };

    render(<EventsSection events={[today, event(2)]} />);

    expect(screen.getAllByText("Today")).toHaveLength(1);
    expect(screen.getAllByText("DEC")).toHaveLength(2);
  });

  it("opens flyers in a new tab and keeps the full date for screen readers", () => {
    const { container } = render(<EventsSection events={[event(1)]} />);

    const link = screen.getByRole("link");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(link.getAttribute("href")).toBe("https://example.com/flyer-1.pdf");

    const time = container.querySelector("time");
    expect(time?.getAttribute("datetime")).toBe("2026-12-01");
    expect(time?.textContent).toContain("December 1, 2026");
  });

  it("renders a plain article when there is no flyer", () => {
    const { container } = render(<EventsSection events={[event(1, { flyerUrl: null })]} />);

    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByText("Flyer coming soon")).toBeTruthy();
    expect(container.querySelector("article")).toBeTruthy();
  });
});

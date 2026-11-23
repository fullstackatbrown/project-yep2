// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import EventList from "./EventList";
import type { HomeEvent } from "./events-types";

afterEach(cleanup);

function event(index: number, flyerUrl: string | null = "https://example.com/flyer.pdf"): HomeEvent {
  return {
    id: `event-${index}`,
    name: `Event ${index}`,
    date: {
      iso: `2026-03-${String(index + 10).padStart(2, "0")}`,
      month: "MAR",
      day: String(index + 10).padStart(2, "0"),
      weekday: "SAT",
      full: `March ${index + 10}, 2026`,
    },
    flyerUrl,
  };
}

const sixEvents = Array.from({ length: 6 }, (_, i) => event(i));

describe("EventList", () => {
  it("shows four cards with a collapsed See more toggle", () => {
    render(<EventList events={sixEvents} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(4);

    const button = screen.getByRole("button", { name: /see more/i });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(button.getAttribute("aria-controls")).toBe("events-list");
  });

  it("expands to all events and collapses again", async () => {
    const user = userEvent.setup();
    render(<EventList events={sixEvents} />);

    await user.click(screen.getByRole("button", { name: /see more/i }));

    expect(screen.getAllByRole("listitem")).toHaveLength(6);
    const expandedButton = screen.getByRole("button", { name: /see less/i });
    expect(expandedButton.getAttribute("aria-expanded")).toBe("true");

    await user.click(expandedButton);

    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByRole("button", { name: /see more/i }).getAttribute("aria-expanded")).toBe(
      "false",
    );
  });

  it("renders no toggle with four or fewer events", () => {
    render(<EventList events={sixEvents.slice(0, 4)} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("opens flyer cards in a new tab and leaves cards without a flyer unlinked", () => {
    render(<EventList events={[event(0), event(1, null)]} />);

    const link = screen.getByRole("link");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    expect(screen.getAllByRole("link")).toHaveLength(1);

    expect(screen.getByText("Flyer coming soon")).toBeTruthy();
  });

  it("gives every card a machine-readable date", () => {
    const { container } = render(<EventList events={sixEvents} />);

    const times = container.querySelectorAll("time");
    expect(times).toHaveLength(4);
    for (const time of times) {
      expect(time.getAttribute("datetime")).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

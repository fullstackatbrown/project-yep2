import { cosmic } from "@/lib/cosmic";
import {
  selectUpcomingEvents,
  todayInNewYork,
  type CosmicEvent,
} from "./events-mapping";
import type { HomeEvent } from "./events-types";

// Fetches the home page's Upcoming Events from Cosmic (same approach as app/team/team-data.ts).
// Object type and fields: see app/events/README.md.

// Cosmic answers "no objects found" with a 404 error rather than an empty list.
function isNotFound(error: unknown): boolean {
  return typeof error === "object" && error !== null && "status" in error && error.status === 404;
}

/**
 * Only upcoming events, soonest first. Past events are filtered out here so the section
 * never has to know about dates, and a Cosmic outage shows the empty state instead of breaking.
 */
export async function getUpcomingEvents(now?: Date): Promise<HomeEvent[]> {
  try {
    const { objects } = await cosmic.objects
      .find<CosmicEvent>({ type: "events" })
      .status("published")
      .props(["id", "title", "metadata"])
      .limit(50);

    return selectUpcomingEvents(objects, todayInNewYork(now));
  } catch (error) {
    if (!isNotFound(error)) console.error("Couldn't load home page events from Cosmic:", error);
    return [];
  }
}

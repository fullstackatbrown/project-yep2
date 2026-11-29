import EventsSection from "./EventsSection";
import { getUpcomingEvents } from "./events-data";

/**
 * Home page "Upcoming Events" section. Fetches on the server so Cosmic credentials never reach
 * the browser, and so the past-event filter runs once per revalidation instead of per visitor.
 * `EventsSection` (client) owns only the "See more" state.
 */
export default async function UpcomingEvents() {
  const events = await getUpcomingEvents();

  return <EventsSection events={events} />;
}

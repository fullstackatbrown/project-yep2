import EventList from "./EventList";
import { getUpcomingEvents } from "./events-data";
import SectionHeading from "../layout/shared/SectionHeading";

// Copy lives here so it is easy to change in one place.
const EYEBROW = "On the calendar";
const HEADING = "Upcoming Events";
const LEDE = "Workshops, pitch nights and showcases from the YEP community.";
const EMPTY = "No upcoming events — check back soon.";

/**
 * Home page "Upcoming Events" notice board. Fetches on the server and hands the
 * dates, already formatted, to the client list. Past events never reach this point.
 */
export default async function UpcomingEvents() {
  const events = await getUpcomingEvents();

  return (
    <section
      aria-labelledby="events-heading"
      className="bg-linear-to-b from-white via-yep-cream to-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-12 md:py-16">
        <SectionHeading eyebrow={EYEBROW} title={HEADING} size="md" id="events-heading" />
        <p className="mt-2 max-w-[34rem] text-base leading-snug text-yep-ink/70">{LEDE}</p>

        {events.length === 0 ? (
          <p className="mt-7 rounded-3xl border border-dashed border-yep-beige bg-white/70 px-6 py-9 text-center text-base text-yep-ink/70">
            {EMPTY}
          </p>
        ) : (
          <EventList events={events} />
        )}
      </div>
    </section>
  );
}

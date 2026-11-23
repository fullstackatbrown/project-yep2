"use client";

import { useState } from "react";
import Reveal from "../layout/shared/Reveal";
import type { EventDate, HomeEvent } from "./events-types";

// Copy lives here so it is easy to change in one place.
const SEE_MORE = "See more";
const SEE_LESS = "See less";
const VIEW_FLYER = "View flyer";
const NO_FLYER = "Flyer coming soon";

const VISIBLE_COUNT = 4;

const shell =
  "group flex min-h-[120px] items-start gap-4 rounded-[20px] border border-yep-beige bg-white p-4 shadow-[0_2px_10px_rgba(11,26,85,0.05)] transition duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] xl:min-h-[196px] xl:flex-col xl:gap-3.5 xl:rounded-3xl xl:p-5";
const interactive =
  "hover:-translate-y-1 hover:border-yep-yellow hover:shadow-[0_14px_30px_rgba(11,26,85,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy";
const body =
  "flex min-w-0 flex-1 flex-col justify-between gap-3 self-stretch border-l border-dashed border-yep-beige pl-4 xl:justify-start xl:border-l-0 xl:pl-0";

/**
 * The event grid and its collapse/expand toggle. Dates arrive already formatted from
 * the server, so this component only owns the expanded state — no date math, no fetching.
 */
export default function EventList({ events }: { events: HomeEvent[] }) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? events : events.slice(0, VISIBLE_COUNT);
  const canExpand = events.length > VISIBLE_COUNT;

  return (
    <>
      <ul
        id="events-list"
        className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:mt-8 xl:grid-cols-4 xl:gap-5"
      >
        {shown.map((event, index) => (
          <li key={event.id}>
            <Reveal delay={Math.min(index * 60, 240)}>
              <EventCard event={event} />
            </Reveal>
          </li>
        ))}
      </ul>

      {canExpand && (
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="events-list"
            onClick={() => setExpanded((open) => !open)}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium uppercase tracking-[0.05em] text-yep-navy transition hover:bg-yep-yellow-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy"
          >
            {expanded ? SEE_LESS : SEE_MORE}
            <ChevronIcon
              className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      )}
    </>
  );
}

/** One card: a whole-card link when a flyer exists, otherwise a plain article. */
function EventCard({ event }: { event: HomeEvent }) {
  const content = (
    <>
      <DateStub date={event.date} />

      <div className={body}>
        <h3 className="line-clamp-2 text-lg font-bold leading-snug tracking-[-0.01em] text-yep-ink">
          {event.name}
        </h3>

        {event.flyerUrl ? (
          <span className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-medium text-yep-navy underline decoration-yep-yellow decoration-2 underline-offset-4">
            {VIEW_FLYER}
            <ArrowIcon className="transition-transform duration-250 group-hover:translate-x-0.75" />
            <span className="sr-only">(opens in a new tab)</span>
          </span>
        ) : (
          <p className="mt-auto text-sm font-medium text-yep-ink/70">{NO_FLYER}</p>
        )}
      </div>
    </>
  );

  if (event.flyerUrl) {
    return (
      <a
        href={event.flyerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${shell} ${interactive}`}
      >
        {content}
      </a>
    );
  }

  // No flyer yet: no link, no hover lift, no dead click target.
  return <article className={shell}>{content}</article>;
}

/** The yellow date block. The visible lines are hidden from screen readers in favour of `full`. */
function DateStub({ date }: { date: EventDate }) {
  return (
    <time
      dateTime={date.iso}
      className="flex w-15 shrink-0 self-start flex-col items-center rounded-2xl bg-yep-yellow px-1 pb-2.5 pt-2 text-center text-yep-navy xl:w-14"
    >
      <span aria-hidden="true">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.12em]">
          {date.month}
        </span>
        <span className="mt-0.5 block text-[26px] font-bold leading-none tracking-[-0.03em] tabular-nums">
          {date.day}
        </span>
        <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.08em] text-yep-navy/70">
          {date.weekday}
        </span>
      </span>
      <span className="sr-only">{date.full}</span>
    </time>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

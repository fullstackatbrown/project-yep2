"use client";

import { useState } from "react";
import Reveal from "../layout/shared/Reveal";
import type { EventDate, HomeEvent } from "./events-types";

// The section is one client component because the "See more" toggle sits in the heading rail on
// desktop but after the list on phones, so the button and the list have to share one state.
// Dates arrive already formatted from the server, so this file only decides how many rows to
// show — no date math, no fetching.

const VISIBLE_COUNT = 4;

// Copy lives here so it is easy to change in one place.
const EYEBROW = "On the calendar";
const HEADING = "Upcoming Events";
const LEDE = "Workshops, pitch nights and showcases from the YEP community.";
const EMPTY = "No upcoming events — check back soon.";
const SEE_MORE = "See more";
const SEE_LESS = "See less";
const VIEW_FLYER = "View flyer";
const NO_FLYER = "Flyer coming soon";
const TODAY = "Today";

// Rows are a two-column grid below sm (date tile + text, flyer link wrapping to its own line)
// and a three-column grid above it, so the title never has to fight the link for width.
const rowShell =
  "grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-x-4 gap-y-2.5 rounded-2xl border border-yep-beige bg-white p-4 shadow-[0_1px_2px_rgba(11,26,85,0.04)] transition duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:grid-cols-[4.75rem_minmax(0,1fr)_auto] sm:px-5";

const rowLink =
  "group hover:border-yep-yellow hover:shadow-[0_10px_26px_rgba(11,26,85,0.10)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yep-navy";

const rowMeta =
  "mt-1.5 flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-yep-ink/60";

const flyerLink =
  "col-start-2 row-start-2 mt-0.5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-yep-navy group-hover:underline group-hover:decoration-yep-yellow group-hover:decoration-2 group-hover:underline-offset-4 sm:col-start-3 sm:row-start-1 sm:ml-6 sm:mt-0 sm:justify-self-end sm:self-center";

const flyerPending =
  "col-start-2 row-start-2 mt-0.5 text-sm font-medium text-yep-ink/55 sm:col-start-3 sm:row-start-1 sm:ml-6 sm:mt-0 sm:justify-self-end sm:self-center";

export default function EventsSection({ events }: { events: HomeEvent[] }) {
  const [expanded, setExpanded] = useState(false);

  const canExpand = events.length > VISIBLE_COUNT;
  const shown = expanded ? events : events.slice(0, VISIBLE_COUNT);

  return (
    <section aria-labelledby="events-heading" className="bg-linear-to-b from-white via-yep-cream to-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-12 md:py-16">
        {/* The list spans both rows so the toggle can sit directly under the lede instead of
            being pushed down by the list's height. */}
        <div className="lg:grid lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-16 xl:gap-x-24">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-yep-navy">
              {EYEBROW}
            </p>
            <h2
              id="events-heading"
              className="mt-3 max-w-[11ch] text-balance text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-yep-navy md:text-5xl"
            >
              {HEADING}
            </h2>
            <p className="mt-4 max-w-[19rem] text-base leading-[1.45] text-yep-ink/70">{LEDE}</p>
          </div>

          <div className="mt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
            {events.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-yep-beige bg-white/70 px-6 py-10 text-center text-base text-yep-ink/70">
                {EMPTY}
              </p>
            ) : (
              <ul id="events-list" className="flex flex-col gap-3">
                {shown.map((event, index) => (
                  <li key={event.id}>
                    <Reveal delay={Math.min(index * 60, 240)}>
                      <EventRow event={event} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {canExpand && (
            <div className="mt-7 lg:col-start-1 lg:row-start-2 lg:mt-8">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="events-list"
                onClick={() => setExpanded((open) => !open)}
                className="group/more inline-flex items-center gap-2 rounded-sm text-[13px] font-semibold uppercase tracking-[0.08em] text-yep-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yep-navy"
              >
                <span className="border-b-[3px] border-yep-yellow pb-[5px] group-hover/more:border-yep-gold">
                  {expanded ? SEE_LESS : SEE_MORE}
                </span>
                <ChevronIcon
                  className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** One row: a whole-row link when a flyer exists, otherwise a plain article. */
function EventRow({ event }: { event: HomeEvent }) {
  if (!event.flyerUrl) {
    // No flyer yet: no link, no hover state, no dead click target.
    return (
      <article className={rowShell}>
        <RowContent event={event} />
      </article>
    );
  }

  return (
    <a
      href={event.flyerUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${rowShell} ${rowLink}`}
    >
      <RowContent event={event} />
    </a>
  );
}

function RowContent({ event }: { event: HomeEvent }) {
  return (
    <>
      <DateTile date={event.date} />

      <div className="min-w-0">
        <h3 className="line-clamp-2 text-xl font-bold leading-[1.25] tracking-[-0.01em] text-yep-ink sm:text-[22px]">
          {event.name}
        </h3>
        <p className={rowMeta}>
          <span>{event.date.weekday}</span>
          {event.date.isToday && (
            <span className="rounded-full bg-yep-navy px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-white">
              {TODAY}
            </span>
          )}
        </p>
      </div>

      {event.flyerUrl ? (
        <span className={flyerLink}>
          {VIEW_FLYER}
          <ArrowIcon className="transition-transform duration-[250ms] group-hover:translate-x-[3px]" />
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      ) : (
        <p className={flyerPending}>{NO_FLYER}</p>
      )}
    </>
  );
}

/** The yellow date block. The visible lines are hidden from screen readers in favour of `full`. */
function DateTile({ date }: { date: EventDate }) {
  return (
    <time
      dateTime={date.iso}
      className="row-span-2 flex h-[70px] w-[76px] shrink-0 flex-col items-center justify-center gap-0.5 self-start rounded-2xl bg-yep-yellow text-yep-navy sm:row-span-1 sm:self-center"
    >
      <span aria-hidden="true" className="text-[11px] font-semibold uppercase tracking-[0.12em]">
        {date.month}
      </span>
      <span
        aria-hidden="true"
        className="text-[30px] font-bold leading-none tracking-[-0.03em] tabular-nums"
      >
        {date.day}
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
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

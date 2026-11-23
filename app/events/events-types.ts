// What the home page section renders. events-mapping.ts converts Cosmic's responses into these.

export type EventDate = {
  iso: string; // "2026-03-14" — for <time dateTime>
  month: string; // "MAR", or "TODAY" when the event is today
  day: string; // "14"
  weekday: string; // "SAT"
  full: string; // "March 14, 2026" — screen-reader text
};

export type HomeEvent = {
  id: string;
  name: string;
  date: EventDate;
  flyerUrl: string | null; // only http(s) URLs; null = no flyer yet
};

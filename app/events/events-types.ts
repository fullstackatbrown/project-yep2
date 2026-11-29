// What the home page section renders. events-mapping.ts converts Cosmic's responses into these.

export type EventDate = {
  iso: string; // "2026-03-14" — for <time dateTime>
  month: string; // "MAR"
  day: string; // "14"
  weekday: string; // "SATURDAY" — the full name, shown on the row's meta line
  full: string; // "March 14, 2026" — screen-reader text
  isToday: boolean; // drives the navy "Today" pill on the meta line
};

export type HomeEvent = {
  id: string;
  name: string;
  date: EventDate;
  flyerUrl: string | null; // only http(s) URLs; null = no flyer yet
};

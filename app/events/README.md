### Upcoming Events Section

The "Upcoming Events" section on the home page comes from Cosmic (general Cosmic setup is in
`lib/README-cosmic.md`).

- `events-data.ts` fetches the published `events` objects and drops past events.
- `events-mapping.ts` converts Cosmic's response into the types in `events-types.ts` (tested in
  `events-mapping.test.ts`).
- `UpcomingEvents.tsx` fetches on the server; `EventsSection.tsx` renders the two-column section
  (heading rail + event list) and owns only the collapse/expand state (tested in
  `EventsSection.test.tsx`).
- Events are calendar dates in `America/New_York`. An event stays visible all day on its date,
  then disappears. The home page re-fetches from Cosmic at most once a minute, so a past event
  is gone within a minute without a deploy.
- Every field is optional. A blank title or missing/unreadable date skips that object instead of
  breaking the section. A blank or non-`http(s)` flyer link shows "Flyer coming soon" and the
  row is not a link.

### Object Type

Field types below use the names of the buttons in Cosmic's "Add Metafield" panel.

The **key** of each field has to match exactly. Cosmic generates it from the title, so double-check
it.

**`events`** (multiple objects, not a singleton): one object per event.

| Key | Type | Notes |
| --- | --- | --- |
| Title (built-in) | — | The event name shown on the row |
| `date` | Date | The day of the event. Date only, no time needed. |
| `flyer_url` | Text Input | Full external `https://` URL to the flyer (Drive PDF, Instagram post…). Optional. |

### Display

- Only upcoming events appear, soonest first. Past events never render.
- The first **4** are visible; **See more** reveals the rest and **See less** collapses them. The
  toggle only appears with 5 or more events, sits under the lede on desktop, and follows the list
  on phones.
- An event happening today keeps its month and adds a navy **Today** pill next to the weekday;
  the row also sorts first.
- If nothing is upcoming, the heading and lede stay and a dashed panel reads
  "No upcoming events — check back soon."

### Adding an Event

1. In Cosmic, create a new **Events** object.
2. Fill in **Title**, **Date**, and (optionally) **Flyer Link**.
3. Click **Publish**. Drafts don't show on the site.

### Seeding Sample Events

`scripts/seed-events.mjs` adds seven realistic samples (one in the past, to prove the filter
works) with dates relative to today. It is safe to re-run: titles that already exist are skipped.

```bash
node --env-file=.env scripts/seed-events.mjs
```

It needs `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in `.env`. The write key is
only for local scripts — never commit it. These samples live in the shared bucket, so unpublish or
delete them when they are no longer needed.

### Troubleshooting

If events don't appear, or a field doesn't show:

- **Slug:** check that the object type slug is exactly `events`.
- **Status:** check that the object is published, not a draft.
- **Keys:** check that the metafield keys are exactly `date` and `flyer_url`.
- **Flyer link:** it must start with `https://` (or `http://`). Other schemes and typos are treated
  as "no flyer".
- **Date:** use the Date field, not text. A missing or unreadable date hides that event.
- **Past date:** the event is filtered out automatically, including after midnight in Eastern time.

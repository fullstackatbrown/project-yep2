// Seeds the sample "events" objects shown on the home page.
//
// Run from the repo root:
//   node --env-file=.env scripts/seed-events.mjs
//
// Safe to re-run: titles that already exist are skipped. Dates are computed
// relative to today so the Upcoming Events section always has something to show.

import { createBucketClient } from "@cosmicjs/sdk";

const { COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY } = process.env;

if (!COSMIC_BUCKET_SLUG || !COSMIC_READ_KEY || !COSMIC_WRITE_KEY) {
  console.error(
    "Missing COSMIC_BUCKET_SLUG, COSMIC_READ_KEY or COSMIC_WRITE_KEY.\n" +
      "Add them to .env, then run: node --env-file=.env scripts/seed-events.mjs",
  );
  process.exit(1);
}

const cosmic = createBucketClient({
  bucketSlug: COSMIC_BUCKET_SLUG,
  readKey: COSMIC_READ_KEY,
  writeKey: COSMIC_WRITE_KEY,
});

// Negative offsets are past events: they prove the home page filter works.
const samples = [
  {
    title: "Pitch Night: Fall Cohort",
    offset: 0,
    flyer_url: "https://example.com/flyers/fall-pitch-night.pdf",
  },
  {
    title: "Demo Day & Community Showcase",
    offset: 9,
    flyer_url: "https://example.com/flyers/demo-day.pdf",
  },
  {
    title: "YEP Alumni Panel",
    offset: 24,
    flyer_url: "https://example.com/flyers/alumni-panel.pdf",
  },
  {
    title: "Family & Mentor Open House",
    offset: 38,
    flyer_url: "https://example.com/flyers/open-house.pdf",
  },
  {
    title: "Spring Cohort Kickoff",
    offset: 52,
    flyer_url: "https://example.com/flyers/spring-kickoff.pdf",
  },
  {
    title: "Volunteer Info Session",
    offset: 66,
    flyer_url: "", // exercises the no-flyer card
  },
  {
    title: "Fall Showcase",
    offset: -30,
    flyer_url: "https://example.com/flyers/fall-showcase.pdf",
  },
];

/** Calendar date in America/New_York as "YYYY-MM-DD". */
function todayInNewYork() {
  return new Date()
    .toLocaleString("sv-SE", { timeZone: "America/New_York" })
    .slice(0, 10);
}

/** Adds whole days in UTC, so DST changes can't shift the date. */
function addDays(iso, offset) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + offset))
    .toISOString()
    .slice(0, 10);
}

// Cosmic answers "no objects found" with a 404 rather than an empty list.
function isNotFound(error) {
  return typeof error === "object" && error !== null && "status" in error && error.status === 404;
}

let existingTitles = new Set();
try {
  const { objects } = await cosmic.objects
    .find({ type: "events" })
    .status("published")
    .props(["title"])
    .limit(100);
  existingTitles = new Set(objects.map((object) => object.title));
} catch (error) {
  if (!isNotFound(error)) {
    console.error("Couldn't read existing events from Cosmic:", error);
    process.exit(1);
  }
}

const today = todayInNewYork();
let inserted = 0;

for (const sample of samples) {
  if (existingTitles.has(sample.title)) {
    console.log(`Skipped (already exists): ${sample.title}`);
    continue;
  }

  try {
    await cosmic.objects.insertOne({
      type: "events",
      title: sample.title,
      metadata: {
        date: addDays(today, sample.offset),
        flyer_url: sample.flyer_url,
      },
    });
    inserted += 1;
    console.log(`Inserted: ${sample.title}`);
  } catch (error) {
    console.error(`Failed to insert "${sample.title}":`, error);
    process.exit(1);
  }
}

console.log(
  `Done. ${inserted} inserted, ${samples.length - inserted} already present (dates based on ${today} ET).`,
);

// Sets up the Applications page in Cosmic: creates the "applications-page" object type, then
// fills it with the current links, deadlines and curriculum from
// app/applications/applications-content.json.
//
// Run from the repo root:
//   node --env-file=.env scripts/seed-applications.mjs
//
// Safe to re-run: if the object type or its object already exists it's left untouched, so this
// never overwrites edits made in the Cosmic dashboard.

import { randomUUID } from "node:crypto";
import { createBucketClient } from "@cosmicjs/sdk";
import content from "../app/applications/applications-content.json" with { type: "json" };

const { COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY } = process.env;

if (!COSMIC_BUCKET_SLUG || !COSMIC_READ_KEY || !COSMIC_WRITE_KEY) {
  console.error(
    "Missing COSMIC_BUCKET_SLUG, COSMIC_READ_KEY or COSMIC_WRITE_KEY.\n" +
      "Add them to .env, then run: node --env-file=.env scripts/seed-applications.mjs",
  );
  process.exit(1);
}

const cosmic = createBucketClient({
  bucketSlug: COSMIC_BUCKET_SLUG,
  readKey: COSMIC_READ_KEY,
  writeKey: COSMIC_WRITE_KEY,
});

const TYPE = "applications-page";

const text = (title, key, helptext, type = "text") => ({
  id: randomUUID(),
  title,
  key,
  type,
  value: "",
  helptext,
  required: false,
});

const metafields = [
  text("YEP 1.0 Link", "yep1_link", "Full application form link for the Apply for YEP! 1.0 button. Leave blank to hide the button."),
  text("YEP 2.0 Link", "yep2_link", "Full application form link for the Apply for YEP! 2.0 button. Leave blank to hide the button."),
  text("High School Deadline", "high_school_deadline", "Shown under the YEP 1.0 / 2.0 buttons. Leave blank to hide it."),
  text("College Link", "college_link", "Full application form link for the college Apply button. Leave blank to hide the button."),
  text("College Deadline", "college_deadline", "Shown under the college Apply button. Leave blank to hide it."),
  {
    id: randomUUID(),
    title: "Curriculum",
    key: "curriculum",
    type: "repeater",
    helptext: "One item per week, in order. Week numbers are added automatically.",
    required: false,
    repeater_fields: [
      text("Title", "title", "e.g. Ideation"),
      text("Description", "description", "", "textarea"),
    ],
  },
];

// Cosmic answers "no objects found" with a 404 rather than an empty list.
function isNotFound(error) {
  return typeof error === "object" && error !== null && "status" in error && error.status === 404;
}

const { object_types: existingTypes = [] } = await cosmic.objectTypes.find();

if (existingTypes.some((type) => type.slug === TYPE)) {
  console.log(`Object type already exists: ${TYPE}`);
} else {
  await cosmic.objectTypes.insertOne({
    title: "Applications Page",
    singular: "Applications Page",
    slug: TYPE,
    emoji: "📝",
    singleton: true,
    options: { slug_field: true, content_editor: false },
    metafields,
  });
  console.log(`Created object type: ${TYPE}`);
}

let exists = false;
try {
  const { objects } = await cosmic.objects.find({ type: TYPE }).status("any").props(["id"]).limit(1);
  exists = objects.length > 0;
} catch (error) {
  if (!isNotFound(error)) throw error;
}

if (exists) {
  console.log("Content already exists, left as is.");
} else {
  await cosmic.objects.insertOne({ type: TYPE, title: content.title, metadata: content.metadata });
  console.log("Added the current links, deadlines and curriculum.");
}

console.log("Done.");
